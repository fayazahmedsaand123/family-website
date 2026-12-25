# FamilyHub
A responsive family management website built with HTML5, CSS3 and vanilla JavaScript.

## Features
Dashboard, member profiles, calendar, shared tasks, shopping list, budget, photo albums, notes, announcements, settings, and light/dark themes.

## Folder structure
    familyhub/
    ├── *.html (8 pages)
    ├── css/ (style.css, themes.css)
    ├── js/ (app.js, theme.js, storage.js)
    ├── assets/ (images, icons)
    ├── README.md
    └── .gitignore

## Run locally
Open `index.html` in a browser, or use the VS Code Live Server extension. Photos and fonts need internet.

## Git and GitHub
Create an empty repository named `familyhub` on GitHub, then run:

    git init
    git add .
    git commit -m "Add FamilyHub website"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/familyhub.git
    git push -u origin main

## GitHub Pages
Repository Settings > Pages > Deploy from a branch > `main` and `/ (root)` > Save.

## Limitations
localStorage is for a single-browser demo only. Shared accounts and syncing between devices need a backend (for example Laravel with MySQL) with authentication. Do not store sensitive data here.

## Photos
Demo photos load from Unsplash. Replace them with your own or licensed images.
