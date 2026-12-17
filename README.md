# Jyoti — UX portfolio

This is a one-page portfolio built with plain HTML, CSS and JavaScript. It has no build step and no dependencies. It works when you open `index.html` directly, and it's hosted on Vercel at **https://jyoti-portfolio-bay.vercel.app/**.

```
index.html          page structure + static text (hero, about, contact, footer)
css/styles.css      all styling; colours, fonts and sizes are tokens at the top (:root)
js/main.js          data you edit (email, projects, roles, education, tools) + site logic
assets/favicon.svg  "JK" on a black circle (browser tab icon)
assets/apple-touch-icon.png  180×180 PNG of the same icon (iPhone home screen)
assets/images/      project thumbnails
```
Your resume isn't stored in the project. It's a Google Drive link set in `js/main.js` (see below).

## Editing text
- **Hero intro, About, Contact text, name, footer:** edit `index.html` and look for `<!-- EDIT: ... -->` comments. The blue highlight goes on whatever you wrap in `<mark class="hl">…</mark>`. The Figma-style labels ("Heading / Display", "◇ Intro · Auto layout", cursors and so on) are decoration, hidden from screen readers.
- **Your name and headline** appear in `<title>`, the `og:` / `twitter:` preview tags, the `<h1>` and the footer. If you change them, update them in all of those places.
- **Email:** edit `CONFIG.email` at the top of `js/main.js`.
- **Resume:** edit `CONFIG.resumeUrl` at the top of `js/main.js`. Every "View resume" link on the page uses it.
- **LinkedIn / Behance buttons:** change the two `href` values next to the `<!-- EDIT: your LinkedIn and Behance URLs -->` comment.
- **Colours/fonts:** edit the tokens at the top of `css/styles.css`. `:root` holds the light theme (the default); `:root[data-theme="dark"]` holds the dark theme. The fixed Figma colours (selection blue, toolbar highlight blue, dashed purple, cursors) are in `:root` too.
- **Themes:** visitors switch with the moon/sun button in the floating toolbar. Their choice is saved in their browser; first-time visitors get light. The pink cursor's name tag uses #C81E6A rather than #E0317F, because white text on #E0317F is only 4.3:1 (WCAG AA needs 4.5:1).
- **Toolbar highlight:** each section has `data-nav="…"`, matching a toolbar link's `data-nav-link`. Tools counts as About and Education as Experience.

## Add, remove or reorder a project
In `js/main.js`, edit the `PROJECTS` array. Each card is one object:
```js
{
  title: "Project name",
  description: "One short line.",
  image: "assets/images/my-project.jpg",
  alt: "What the image shows",
  url: "https://www.behance.net/gallery/…",   // leave "" and the card won't be a link
},
```
Cards appear in array order.

## Add a role
In `js/main.js`, add an object to `ROLES`. Use `"YYYY-MM"` dates; set `end: ""` for a current role (it shows "Present"). The roles sort newest first automatically. Durations (e.g. "1 yr 2 mo") and the total in the section label are calculated for you. Both the start and end months count toward the duration. The total adds up all roles, so overlapping roles are counted twice.

`EDUCATION` works the same way, just below `ROLES`. `TOOLS` is a list of groups; each group has a heading and a list of items:
```js
{ group: "AI", items: ["Claude", "ChatGPT"] },
```

## Images and resume
- Put thumbnails in `assets/images/` and set each project's `image` path in `PROJECTS` (currently `gym-agent.jpg`, `bookbuddy.jpg`, `ting.jpg` and `betteralt.jpg`). Cards crop images to 4:3, so a 1600×1200 image fits exactly. For other shapes, add `position: "center top"` (or similar) to a project to choose which part stays visible, or `fit: "contain", bg: "#000"` to show the whole image on a background colour (used for BetterAlt). Compress images first (e.g. squoosh.app); under ~200 KB each keeps the site fast. A tinted placeholder shows until an image exists.
- **Resume (Google Drive):** the "View resume" button in the hero opens `CONFIG.resumeUrl` in a new tab.
  - **To update the resume itself:** in Drive, right-click the file → *File information → Manage versions → Upload new version*. The link stays the same, so the site needs no change.
  - **To point at a different file:** paste its share link into `resumeUrl`. Links ending in `/edit`, `/preview` or `?usp=sharing` are cleaned to the `/view` form automatically.
  - **Sharing:** the file must be shared as *Anyone with the link → Viewer*, or recruiters will see "Request access".
  - **Hiding the button:** set `resumeUrl: ""`.
- For a preview image on LinkedIn etc., add a 1200×630 `assets/images/og-image.jpg`. Then uncomment the three `og:image` lines in `index.html` and change `twitter:card` to `summary_large_image`.

## Deploy
The site is hosted on **Vercel**, connected to the GitHub repo `jyotik777/jyoti-portfolio`. Every push to `main` redeploys it automatically within a minute or so:
```
git add -A
git commit -m "Describe your change"
git push
```
Check deploys in the Vercel dashboard → your project → *Deployments*. The site is plain static files, so it needs no build settings: Framework Preset *Other*, with no build command.

**If the address changes** (for example a custom domain added in Vercel → *Settings → Domains*), search `index.html` for `jyoti-portfolio-bay.vercel.app` and replace it. That updates the `canonical` and `og:url` tags, plus `og:image` once it's on.

**Link previews:** after changing the preview tags, use LinkedIn's Post Inspector (linkedin.com/post-inspector) to refresh LinkedIn's cached preview.

## Hidden for now (bring back later)
- [ ] **Solytics project card:** commented out at the end of `PROJECTS` in `js/main.js`. To bring it back, add `assets/images/solytics.jpg` and a Behance `url`, then remove the `/* … */` markers.
- [ ] **Link preview image:** add a 1200×630 `assets/images/og-image.jpg`, uncomment the three `og:image` lines in `index.html`, and set `twitter:card` to `summary_large_image`. The URL and title tags are already on.
- [ ] Footer "Last updated" date: change it whenever you update the site.
