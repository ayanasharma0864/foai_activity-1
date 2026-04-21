# Public API Playground

A modern, responsive, and interactive web application that integrates four public APIs into a premium single-page interface.

## 🚀 Features

- **Dog Finder**: Fetches random dog images and parses the breed name directly from the URL. Includes a one-click "Copy Image URL" feature.
- **Joke Generator**: Delivers a daily dose of humor with random setups and punchlines.
- **Random User Profile**: Generates complete user profiles including avatars, contact details, and locations.
- **Data Explorer**: Let users explore JSONPlaceholder's database of dummy posts and comments.

## 🛠️ Technology Stack

- **HTML5**: Semantic structure.
- **CSS3**: Premium glassmorphism design, custom animations, and responsive grid.
- **JavaScript (ES6)**: Asynchronous data fetching using `fetch()` and `async/await`.
- **Lucide Icons**: Modern, lightweight iconography.
- **Google Fonts (Outfit)**: Premium typography.

## 📦 Deployment Instructions

This is a static website and can be deployed in seconds:

### Deploy to Netlify (Drag & Drop)
1. Go to [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop the following files: `index.html`, `style.css`, and `script.js`.
3. Your site will be live instantly!

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory.
3. Follow the prompts to deploy.

## 📝 Technical Requirements Met

- [x] Calls all 4 APIs correctly.
- [x] Handles loading states (spinners).
- [x] Handles error states gracefully.
- [x] Responsive layout for all devices.
- [x] Zero external dependencies (except for public CDNs for icons/fonts).
