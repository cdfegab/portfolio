# Wendy Ouyang — Portfolio

Responsive portfolio implemented from the supplied Figma design with plain HTML, CSS, and JavaScript. No dependency installation or build step is required.

## Preview locally

```sh
node server.mjs
```

Open http://localhost:5173. Set `PORT` to use a different port.

## Editing

- `index.html`: introduction, navigation, contact links, design principles, and About dialog.
- `styles.css`: design tokens, local fonts, and desktop/tablet/mobile layouts.
- `app.js`: project names, original Figma image compositions, responsive scaling, and interactions.
- `project.html` and `project.js`: responsive individual case studies and project navigation.
- `case-studies.json`: project content and original asset sequences.
- `assets/`: local images and fonts, including original case-study visuals.

The About dialog uses the supplied introduction because the Figma file does not provide a separate About page. All ten project cards link to local case studies using `project.html?project=<slug>`. Original source links are retained in the case-study content. Email is configured as `wendy.ouyang.jy@gmail.com`; LinkedIn uses Wendy’s profile from the Contact button.

The Investor’s Edge cover uses the approved photographic composition exported from Figma.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the static site on pushes to `main`. In repository Settings → Pages, select GitHub Actions as the source. The workflow copies only the website files and assets into the Pages artifact. The site supports both repository subpaths and a custom domain through relative URLs.

The local preview server is optional and is not deployed. No custom domain is configured in this repository yet.

Before publishing, confirm permission to share banking case-study content and prototypes, and confirm webfont licensing for **Greed Narrow TRIAL** and **Apple Garamond**. These fonts are retained to preserve the design.

## Checks

JavaScript syntax and static asset paths can be checked locally. The deployment preparation also tested direct project URLs and image requests under a simulated repository subpath.
