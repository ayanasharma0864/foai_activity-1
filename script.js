// script.js
// Modular approach for 4 public APIs

document.addEventListener('DOMContentLoaded', () => {
    // API Endpoints
    const DOG_API = 'https://dog.ceo/api/breeds/image/random';
    const JOKE_API = 'https://official-joke-api.appspot.com/random_joke';
    const USER_API = 'https://randomuser.me/api/';
    const JSON_PLACEHOLDER = 'https://jsonplaceholder.typicode.com';

    // State
    let currentDataType = 'posts';

    // Helper: Toggle Loader
    const setLoading = (section, isLoading) => {
        const loader = document.getElementById(`${section}-loader`);
        const displayContainer = document.querySelector(`#${section}-display`) || document.querySelector(`#${section}-content`) || document.querySelector(`.data-container`) || document.querySelector(`.profile-container`);
        const placeholder = displayContainer?.querySelector('.placeholder');
        
        // Find the actual data display element
        let content;
        if (section === 'dog') content = document.getElementById('dog-img');
        else if (section === 'joke') content = document.getElementById('joke-content');
        else if (section === 'user') content = document.getElementById('user-info');
        else if (section === 'data') content = document.getElementById('data-content');

        if (isLoading) {
            loader?.classList.remove('hidden');
            placeholder?.classList.add('hidden');
            content?.classList.add('hidden');
        } else {
            loader?.classList.add('hidden');
            content?.classList.remove('hidden');
            placeholder?.classList.add('hidden');
        }
    };

    // Helper: Handle Error
    const showError = (section, message) => {
        let container;
        if (section === 'dog') container = document.getElementById('dog-display');
        else if (section === 'joke') container = document.getElementById('joke-display');
        else if (section === 'user') container = document.getElementById('user-display');
        else if (section === 'data') container = document.getElementById('data-display');

        if (container) {
            container.innerHTML = `<p class="error-msg" style="color: var(--error); text-align: center; font-size: 0.9rem;">${message}</p>`;
        }
        setLoading(section, false);
    };

    // 1. Dog Finder
    const fetchDog = async () => {
        setLoading('dog', true);
        try {
            const res = await fetch(DOG_API);
            const data = await res.json();
            
            if (data.status !== 'success') throw new Error('Failed to fetch dog');

            const img = document.getElementById('dog-img');
            const breedDisplay = document.getElementById('breed-name');
            
            // Set image source and wait for it to load to show it
            img.src = data.message;
            img.onload = () => {
                setLoading('dog', false);
                img.classList.remove('hidden');
            };

            // Parse breed from URL
            // Example: https://images.dog.ceo/breeds/terrier-border/n02093754_3744.jpg
            const urlParts = data.message.split('/');
            const breedSlug = urlParts[urlParts.indexOf('breeds') + 1];
            // Format: "terrier-border" -> "Border Terrier"
            const breedName = breedSlug.split('-').reverse().map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
            breedDisplay.textContent = breedName;

        } catch (err) {
            console.error(err);
            showError('dog', 'Oops! No dogs found.');
        }
    };

    // 2. Joke Generator
    const fetchJoke = async () => {
        setLoading('joke', true);
        try {
            const res = await fetch(JOKE_API);
            const data = await res.json();
            
            document.getElementById('joke-setup').textContent = data.setup;
            document.getElementById('joke-punchline').textContent = data.punchline;
            
            setLoading('joke', false);
        } catch (err) {
            console.error(err);
            showError('joke', 'Could not find a joke. Maybe the server is serious today?');
        }
    };

    // 3. Random User Profile
    const fetchUser = async () => {
        setLoading('user', true);
        try {
            const res = await fetch(USER_API);
            const data = await res.json();
            const user = data.results[0];

            document.getElementById('user-avatar').src = user.picture.large;
            document.getElementById('user-name').textContent = `${user.name.first} ${user.name.last}`;
            document.getElementById('user-email').textContent = user.email;
            document.getElementById('user-location').textContent = `${user.location.city}, ${user.location.country}`;
            document.getElementById('user-age').textContent = `Age: ${user.dob.age}`;
            document.getElementById('user-phone').textContent = user.phone;

            setLoading('user', false);
        } catch (err) {
            console.error(err);
            showError('user', 'Error loading user profile.');
        }
    };

    // 4. Data Explorer (JSONPlaceholder)
    const fetchData = async () => {
        setLoading('data', true);
        try {
            // Fetch a random resource (1-100 for posts, 1-500 for comments)
            const id = Math.floor(Math.random() * (currentDataType === 'posts' ? 100 : 500)) + 1;
            const res = await fetch(`${JSON_PLACEHOLDER}/${currentDataType}/${id}`);
            const data = await res.json();

            const titleEl = document.getElementById('data-title');
            const bodyEl = document.getElementById('data-body');

            if (currentDataType === 'posts') {
                titleEl.textContent = data.title;
                bodyEl.textContent = data.body;
            } else {
                titleEl.textContent = `Comment by: ${data.name.split(' ')[0]}`;
                bodyEl.textContent = data.body;
            }

            setLoading('data', false);
        } catch (err) {
            console.error(err);
            showError('data', 'Failed to fetch data explorer content.');
        }
    };

    // Event Listeners
    document.getElementById('get-dog-btn').addEventListener('click', fetchDog);
    document.getElementById('get-joke-btn').addEventListener('click', fetchJoke);
    document.getElementById('next-joke-btn').addEventListener('click', fetchJoke);
    document.getElementById('get-user-btn').addEventListener('click', fetchUser);
    document.getElementById('refresh-data-btn').addEventListener('click', fetchData);

    // Copy URL handler
    document.getElementById('copy-dog-url').addEventListener('click', () => {
        const img = document.getElementById('dog-img');
        if (img.src && !img.classList.contains('hidden')) {
            navigator.clipboard.writeText(img.src).then(() => {
                const btn = document.getElementById('copy-dog-url');
                const originalHTML = btn.innerHTML;
                btn.innerHTML = '<i data-lucide="check" style="color: #22c55e"></i>';
                lucide.createIcons();
                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    lucide.createIcons();
                }, 2000);
            });
        }
    });

    // Tab switcher
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentDataType = btn.dataset.type;
            fetchData();
        });
    });

    // Initial tooltips/icons
    lucide.createIcons();
});
