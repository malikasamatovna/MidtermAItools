# Help Nearby — local mutual aid MVP

 A tiny, offline-capable mutual-aid single-page app. Post "I need help" or "I can help" requests and keep them in your browser.

 ## What this is
 Help Nearby is a minimal MVP demonstrating how neighbors can share needs and offers without any backend or third-party services. Everything runs in the browser and persists to localStorage so it works offline.

 ## Project structure

 help-nearby/
 ├── index.html  — main UI file (open this)
 ├── style.css   — styles
 ├── script.js   — client-side logic, localStorage
 └── README.md

 ## How to run

 Open `index.html` in any modern browser. No server required.

 ## How data is stored

 All posts are saved to the browser's localStorage under the key `helpNearbyPosts_v1`. Data stays on the device and is not sent anywhere.

 ## Core features

 - Create posts: choose type (need / offer), name, category, location, and description.
 - Posts are shown as cards with different styling for needs (🆘) and offers (🤝).
 - Delete individual posts or clear all.
 - Simple filters: by type and by category text.
 - Fake map area placeholder for UI completeness.

 ## Future improvements

 - Add real geolocation and an interactive map (no external APIs currently used).
 - Add edit/update of posts and validation improvements.
 - Add import/export of posts (JSON) to move data between devices.
 - Add timestamps, reply/claim flow, or contact obfuscation for privacy.

 ## Notes

 This repo intentionally uses no frameworks or external APIs — pure HTML, CSS, and JavaScript. It's meant as a starting point for a small local mutual-aid tool.

 Enjoy! 🤝