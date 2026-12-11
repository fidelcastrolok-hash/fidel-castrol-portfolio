# Fidel Castrol — Multi-page Portfolio

This is the in-place update of Fidel Castrol’s existing plain HTML, CSS and vanilla JavaScript portfolio. The current visual identity is preserved: the approved typography-led Home hero, FC branding, charcoal/slate palette, porcelain type, electric-lime accents, editorial spacing and frosted-glass interactions.

## Pages

- `index.html` — Home and preserved approved hero with concise selected-work previews.
- `about.html` — Biography, portrait, skills, tools, professional/client-operation skills and Journey timeline.
- `projects.html` — Client work, development projects, working filters and Creative Work gallery.
- `contact.html` — Contact details and honest mailto-based message form.
- `404.html` — Custom not-found page.

## Run locally

From the project root:

```bash
python3 -m http.server 3000
```

Then open `http://localhost:3000`.

## Source map

`css/style.css` contains the shared design system, page components, frosted navbar and project visuals. `css/responsive.css` contains tablet and mobile behavior. `js/navigation.js` handles the shared page-aware navbar and accessible mobile menu. `js/main.js` handles the current year, scroll reveals and the mailto form. `js/projects.js` powers the real project filters on `projects.html`. The `assets/` folder contains the supplied portrait and original FC, Prime Fitness and Nayari logo files.

## Content and privacy notes

Mossi Accountants and Safe Road Driving School are labelled as client work in progress. Afya is labelled as in development. The old Biography Website and NextGen Impact cards were removed from the project showcase, but the personal biography remains on About. Private Drive links, student records, payment information and business documents are not published. The Creative Work gallery uses the original supplied logo assets and presents graphic design as an additional creative strength.

The contact form prepares a `mailto:` link for `fidelcastrolok@gmail.com`; it does not store or submit messages to a backend. The only public social link retained is the supplied GitHub profile.

## Deployment

This update is prepared in the existing Manus project preview and has not been deployed to production. Review the preview and source ZIP first. After approval, deploy the same root-level HTML files and folders to the current static host or GitHub Pages setup.
