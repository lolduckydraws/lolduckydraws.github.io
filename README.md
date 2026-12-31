# Ducky® — Website files

A responsive portfolio website made with plain HTML, CSS and JavaScript. No framework or build step is needed.

## Upload the website

1. Extract this ZIP.
2. Open your GitHub repository `lolduckydraws.github.io`.
3. Upload the **contents** of the `ducky-portfolio` folder to the repository root (not the outer folder itself).
4. Keep `index.html`, `styles.css`, and `script.js` together at the root. Keep the `assets` folder too.
5. Commit the changes. GitHub Pages should publish the update automatically if it is already enabled.

## Edit your links

Open `script.js` and find `SITE_LINKS` near the top. Replace the example URLs with your own:

- `discord` — your Discord server invite (main contact button)
- `youtube` — your YouTube channel
- `twitch` — your Twitch channel, or `#` to hide it
- `instagram` — your Instagram profile, or `#` to hide it

## Add artwork (simple method)

1. Upload your image files into the `assets` folder in GitHub. Use simple names such as `character-01.png` or `thumbnail-01.jpg`.
2. Open `script.js` and find `const PROJECTS = [` near the top.
3. Replace an example image path with the exact filename, for example `image: "assets/character-01.png"`.
4. Change the title and description. Copy an entire project line to add another artwork.
5. Categories must be one of: `illustration`, `minecraft`, `branding`, or `thumbnails`.

The six project entries are examples. If an image has not been added yet, the website shows a labelled placeholder instead of a broken image.

## Add client reviews

Find `const REVIEWS = [` in `script.js`. Remove the `//` from the example line and replace its text with a real review. Example:

```js
const REVIEWS = [
  { quote: "The artwork turned out amazing!", name: "Client name", detail: "Character commission" },
  { quote: "Second review goes here.", name: "Another client", detail: "Thumbnail commission" }
];
```

Only publish genuine feedback with the client's permission. Copy another entry and separate entries with commas to add more reviews.

## What is included

- Dark, elegant design with champagne gold, muted blue and soft pink accents
- Responsive mobile navigation
- Smooth reveal animations with a visible-content fallback if JavaScript fails
- Filterable artwork gallery and zoomable image viewer
- Services, creator links, reviews, about and Discord contact sections
- Reduced-motion accessibility support

## Important

Use your own artwork and real client reviews. Check that you have permission to display commissioned work.
