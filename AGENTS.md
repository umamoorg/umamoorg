# AGENTS.md — umamo.org

## What this is

The website for [Umamo](https://github.com/umamoorg/umamo), an open-source modelling editor for 2D puppet animation.  It is a static site: hand-written HTML, CSS, and JavaScript on Bootstrap 5.3 from a CDN, put together by [Hugo](https://gohugo.io/).  Hugo is the only build tool.  There is no package manager or test suite, and the site doesn't need one.

- `hugo.toml` is the site configuration.  It also says which folders Hugo reads.
- `layouts/home.html` is the landing page.  Its title and descriptions are in `content/_index.md`.
- `src/pledge.html` is the Umamo Project Pledge.  Its title and descriptions are in the block at the top of the file.
- `layouts/baseof.html` is the frame around every page, and `layouts/_partials/` holds the shared `<head>`, icons, navigation, and footer.
- Everything else in `src/` is copied to the site as is.
- `public/` is the finished site.  Hugo generates it and Git ignores it, so never edit it by hand.
- `src/js/site.js` holds the release version, download links, platform detection, and lightbox.  Only the landing page loads it.
- `src/css/site.css` holds the palette and the few components Bootstrap doesn't cover.

## Hard rules

- **People commit, agents don't.**  Leave changes in the working tree for a person to review, commit, and push.
- **Never reword the pledge unless asked to.**  It is a signed, versioned, personal promise, and by its own terms it should only be strengthened.  When asked to change the wording, ask whether the version and date badges change too.
- **No new third-party requests.**  Bootstrap from jsDelivr is the only thing the pages load from another host.  Don't add analytics, web fonts, embeds, or another CDN.
- **Don't move or rename `src/keys/umamo-signing-key.asc`.**  The main repository's README and release notes tell people to import it from its URL on the site.
- **Don't move or rename `src/pledge.html`.**  The pledge links to the Git history of that path.
- **Don't invent product claims.**  Check features, supported formats, and system requirements against the [main repository](https://github.com/umamoorg/umamo), or ask.

## Editing

- Start local links with `/`, as in `/assets/umamo-icon.png`, so that they also work from pages in subfolders.
- `src/pledge.html` is content, so Hugo template code doesn't run in it.  Template code goes in `layouts/`.
- A Bootstrap upgrade changes the version and the `integrity` hash on the CSS tag in `layouts/_partials/head.html` and the JS tag in `layouts/baseof.html`.
- `site.js` fills in elements marked with `data-*` attributes.  Keep the static fallback text and links in the HTML, since that is what visitors see with JavaScript turned off.
- Use Bootstrap's classes first, and add to `site.css` only when they fall short.
- Indent with tabs, and don't hard wrap prose.
- In site copy, write "modelling" and "MacOS", and put two spaces after a period that ends a sentence.

## Releasing a new version

Edit `RELEASE` at the top of `src/js/site.js`, and `TARGETS` if the release adds or drops a build.  Then read through `layouts/home.html` for text the release makes out of date, such as the Windows signing notice, the Intel Mac instructions, the file format table, and the system requirements.

Check that every download link returns 200:

```sh
node -e '
const site = require("./src/js/site.js");
site.TARGETS.forEach((target) => [...target.installers, target.portable, "jar"].filter(Boolean).forEach((ext) => console.log(site.downloadUrl(target.id, ext))));
console.log(site.checksumsUrl());
console.log(site.checksumsSignatureUrl());
' | while read -r url; do curl -sIL -o /dev/null -w "%{http_code} $url\n" "$url"; done
```

## Verifying a change

Run `hugo build` and check that it prints no warnings.  Preview with `hugo server`, then look at both pages at desktop and phone widths and check the browser console for errors.  If you can't open a browser, say so instead of calling the change verified.
