# Family Heritage Website

A simple, warm family history website built with plain HTML, CSS and JavaScript. It has no backend, no build step and no frameworks, so it can be opened straight from a folder or published on GitHub Pages.

## Pages

- `index.html` - Home page with welcome hero, family statistics, featured memory and links to every section.
- `tree.html` - Family tree grouped by generation. Select a member to see details, parents and a short bio. A print button gives a clean tree printout.
- `members.html` - Member cards with search, generation filter, relation filter and sorting by name.
- `gallery.html` - Photo gallery with category filters, a lightbox viewer and a browser-only photo upload panel.
- `timeline.html` - Family milestones in a vertical timeline that reveals as you scroll.
- `stories.html` - Family stories opened in a full reading popup.
- `events.html` - Upcoming and past events with a live countdown for future dates.
- `guestbook.html` - Guestbook form and message wall saved in the visitor's browser.
- `about.html` - About the family, the website and its privacy approach.

## Folder Structure

```
family-website/
  index.html, tree.html, members.html, gallery.html, timeline.html,
  stories.html, events.html, guestbook.html, about.html
  css/style.css
  js/main.js, tree.js, members.js, gallery.js, timeline.js,
  stories.js, events.js, guestbook.js
  data/family-data.js
  assets/images/
```

## How to Edit Family Data

Open `data/family-data.js`. It is one JavaScript file that holds every piece of family data:

- `family` - family name, tagline and site details.
- `stats` - numbers shown on the home page counters.
- `featuredMemory` - the highlighted memory block on the home page.
- `members` - member names, roles, generations, relations and short bios.
- `tree` - members grouped by generation for the tree page.
- `relationships` - parent links used in the member popup.
- `gallery` - photo titles, categories, captions and image paths.
- `timeline` - year, title and text for timeline entries.
- `stories` - story titles, tellers, categories and full text.
- `events` - event title, date, location and description.

Edit the text values between the quotes, save the file and refresh the page. Do not remove commas or brackets. Keep placeholder names such as "Member 1" in the sample data, and never add private details like phone numbers, home addresses, CNIC numbers or bank information.

## How to Add or Replace Photos

1. Put your image files inside `assets/images/`.
2. In `data/family-data.js`, update the matching `image` path, for example `assets/images/gallery-13.jpg`.
3. Update the `title`, `category` and `caption` for that photo.
4. Keep image file names simple, using lowercase letters and hyphens.

The gallery no longer shows placeholder cards; only real photos or visitor uploads saved in the current browser are displayed. Placeholder SVG files (`favicon.svg`, `hero.svg`, `memory.svg`, `avatar.svg`) may still be used for icons/layout in legacy pages. Replace any placeholder with real family photos whenever you are ready. Never upload real private documents or sensitive personal details.

## Browser Storage Notes

Two visitor features are saved only in the visitor's own browser using `localStorage`. Nothing is sent to a server.

- Guestbook messages are stored under `family-guestbook` and only show on that same device and browser.
- Gallery photos added with the "Add Your Photo" panel are resized in the browser and stored under `family-gallery-uploads`, with a limit of 12 photos. Visitors can remove their own uploads from the photo viewer. The site's original gallery photos in `data/family-data.js` stay unchanged.
- The chosen light or dark theme is stored under `family-theme`.

Clearing browser data removes guestbook messages, visitor uploads and saved theme choice.

## How to Publish on GitHub Pages

1. Create a new repository on GitHub and upload the contents of the `family-website` folder (the HTML files, `css`, `js`, `data` and `assets` folders should sit at the top level of the repository, not inside an extra subfolder).
2. In the repository, open **Settings** then **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the root folder `/ (root)`, then save.
5. Wait a few minutes. GitHub will show the live website link at the top of the Pages settings.

All links and image paths are relative, so the site works both from a local folder and from a GitHub Pages address.

## Testing Locally

Just double-click `index.html` to open the home page in your browser. To test with local file access rules that match a website, or if you prefer a small local server, you can run a simple static server from the `family-website` folder and open the address it shows.
