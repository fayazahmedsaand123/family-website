# FamilyHub

A responsive family website built with HTML5, CSS3 and vanilla JavaScript.

**Live website:** https://fayazahmedsaand123.github.io/family-website/

## Features
- Homepage with a photo slider and family photo gallery
- Full-size photo view
- English and Sindhi language switch
- Light and dark themes
- Photo upload from your device
- Dashboard, member profiles, calendar, tasks, shopping list, budget, notes and announcements
- Responsive design for mobile, tablet and desktop

## Folder structure
    family-website/
    ├── index.html
    ├── dashboard.html
    ├── members.html
    ├── calendar.html
    ├── tasks.html
    ├── expenses.html
    ├── gallery.html
    ├── settings.html
    ├── css/
    │   ├── style.css
    │   └── themes.css
    ├── js/
    │   ├── app.js
    │   ├── lang.js
    │   ├── storage.js
    │   └── theme.js
    ├── assets/
    │   ├── icons/
    │   └── images/
    ├── README.md
    └── .gitignore

## Run locally
    git clone https://github.com/fayazahmedsaand123/family-website.git
    cd family-website

Then open `index.html` in a browser.

## Publish changes
    git add .
    git commit -m "Describe your change"
    git push origin main

GitHub Pages publishes from the `main` branch. Updates can take a few minutes.

## Limitations
Uploaded photos and edited entries are saved in one browser only (localStorage). Sharing them between devices needs a backend with user accounts. Do not store sensitive data here.

## Author
Fayaz Ahmed Saand, Full Stack Web Developer, Hyderabad, Pakistan
