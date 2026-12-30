# Ducky® Portfolio Website

A lightweight, responsive portfolio website built with plain HTML, CSS and JavaScript. It is designed to work with GitHub Pages and does not require a paid builder or framework.

## Preview locally
Open `index.html` in a browser. For best results, use VS Code with the Live Server extension.

## Add your artwork
1. Put image files inside the `assets` folder.
2. Open `script.js`.
3. In the `projects` list, set the `image` field to the file path, for example:
   `image: "assets/commission-01.jpg"`
4. Change the project title, category and description.
5. Add or remove project entries by copying an object.

Supported image formats: JPG, PNG, WebP. Use reasonably sized images; around 1600–2400 px on the long edge is a good starting point.

## Add client reviews
In `script.js`, edit the `reviews` array. Replace the sample text with genuine client feedback and only publish it with the client's permission.

## Personalise contact links
In `index.html`, replace:
- `YOUR_EMAIL@example.com`
- the Discord link
- the Instagram link

You can add other contact destinations in the same contact-links section.

## Publish with GitHub Pages
1. Create a GitHub account if you do not have one.
2. Create a new public repository named `lolduckydraws.github.io` (or use your preferred repository name).
3. Upload the contents of this folder to the repository root. Do not upload the ZIP itself as the website.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish. Your site address will be shown in the Pages settings.

If you use a repository named `username.github.io`, the site will normally be available at `https://username.github.io/`. If you use a different repository name, the URL will include that repository name.

## Before launch
- Replace all artwork placeholders with your own work.
- Replace sample reviews with genuine testimonials.
- Add your real email and social links.
- Check the site on mobile.
- Make sure you have permission to display commissioned work.


## Pond-inspired look
The starter now uses a deep-water palette with muted green accents and a wave-like artwork reveal. The effect is intentionally subtle so the artwork stays the focus. Visitors who prefer reduced motion get a simplified animation.

## Uploading your own artwork (no coding beyond changing filenames)
1. Open the `assets` folder.
2. Copy your image files into it. Example: `portrait-01.jpg`, `banner-blue.png`.
3. Open `script.js` in a text editor.
4. Find the `const projects = [` section near the top.
5. For each project, replace the empty `image: ""` with your filename, including `assets/`.
   Example: `image: "assets/portrait-01.jpg"`
6. Save, refresh the preview. Repeat for each project.
7. Keep filenames simple: lowercase letters, numbers and hyphens. Avoid spaces and special characters.

Example project entry:
```js
{ title: "My commission", category: "illustration", type: "Illustration", image: "assets/my-commission.jpg", description: "Character illustration" }
```

## Easiest preview options
- On a computer: extract the ZIP, open the folder in VS Code, then use the Live Server extension and click **Go Live**.
- Without installing anything: create/upload the repository on GitHub, enable GitHub Pages in Settings → Pages, and open the published URL. Every time you push an update, GitHub Pages republishes the site.
- On Android: GitHub Pages is the simplest reliable preview route. Upload the files through github.com in your browser, then enable Pages. The preview link appears in Settings → Pages.
