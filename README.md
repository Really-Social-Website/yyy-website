# World Young Chef Young Waiter Young Mixologist – website

The live site for youngchefyoungwaiter.com. Plain HTML and CSS, no build step:
every change merged into `main` is published automatically by Netlify.

## What's where
- `index.html`, `youngchef.html`, `youngwaiter.html`, `youngmixologist.html`, `worldfinals.html`, `enternow.html` – main pages
- `<country>.html` – one page per national competition (england, scotland, wales, ireland, cayman, monaco, malta, azerbaijan, dubai, hongkong, usa, singapore, lithuania, india, malaysia)
- `entryguidelines.html`, `terms-conditions.html`, `privacy-policy.html`, `faqs.html` – text pages
- `site.css` – shared styles (colours, header, footer, buttons); `site.js` – menu, slider and background videos
- `globe.html` / `globe-wide.html` – the interactive globes on the home and Enter Now pages (country list is in the `COUNTRY_DATA` array)
- `img/`, `video/`, `globe/` – images, background videos and globe textures

## Making changes
Ask Claude (with GitHub connected) for the change, e.g. "add the Scotland winners" or "replace the Dubai hero photo",
or edit the HTML directly. The header and footer are repeated in every page, so a menu change touches every `.html` file.
