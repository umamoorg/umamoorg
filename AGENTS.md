# AGENTS.md — umamo.org

## What this is

The website for [Umamo](https://github.com/umamoorg/umamo), an open-source modelling editor for 2D puppet animation.  It is a static site: hand-written HTML, CSS, and JavaScript on Bootstrap 5.3 from a CDN, put together by [Hugo](https://gohugo.io/).  Hugo is the only build tool.  There is no package manager or test suite, and the site doesn't need one.

- `hugo.toml` is the site configuration.  It also says which folders Hugo reads.
- `layouts/home.html` is the landing page, and `layouts/404.html` is the page for addresses that don't exist.
- `i18n/` holds the text of the site, one file for each language.  English is `i18n/en.toml`.
- `data/release.toml` holds the release version and builds, and `data/links.toml` holds the addresses the text links to.
- `src/pledge.html` is the Umamo Project Pledge.  Its title and descriptions are in the block at the top of the file.
- `layouts/baseof.html` is the frame around every page, and `layouts/_partials/` holds the shared `<head>`, icons, navigation, and footer.
- Everything else in `src/` is copied to the site as is.
- `public/` is the finished site.  Hugo generates it and Git ignores it, so never edit it by hand.
- `src/js/site.js` shows the download that fits the visitor's system and runs the lightbox.  Only the landing page loads it.
- `.github/workflows/site.yml` builds the site and publishes it to the `deploy` branch.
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
- Text goes in `i18n/en.toml`, not in `layouts/` or `site.js`.  Use `{{ T "key" }}` for plain text, and add `| markdownify` when the text has `code`, **bold**, or a link.  Never use `safeHTML` on it, because translations come from the public.
- A link in the text names an entry in `data/links.toml`, as in `[Join our Discord](discord)`.  The build stops on anything else.
- Every download button is in the HTML, and `site.js` shows the ones that fit.  The ones marked `data-download="default"` are what visitors see with JavaScript turned off.
- Use Bootstrap's classes first, and add to `site.css` only when they fall short.
- Indent with tabs, and don't hard wrap prose.
- In English site copy, write "modelling" and "MacOS", and put two spaces after a period that ends a sentence.

## Translations

- When you change English text, leave the other languages alone unless asked.  Text a language lacks shows in English.
- Never publish a language yourself.  An AI draft says so at the top of its file, and the language stays `disabled` in `hugo.toml` until a person has proofread it.
- Use the terms in the application's catalog for that language, in the main repository under `module/ui/src/commonMain/composeResources/`.
- The pledge is only in English.  Don't translate it unless asked.

## Releasing a new version

Edit the version, tag, and date at the top of `data/release.toml`, and the targets if the release adds or drops a build.  Then read through `i18n/en.toml` for text the release makes out of date, such as the Windows signing notice, the Intel Mac instructions, the file format notes, and the system requirements.

Check that every download link returns 200:

```sh
hugo build
grep -oE 'https://github.com/umamoorg/umamo/releases/download/[^"]+' public/index.html | sort -u | while read -r url; do curl -sIL -o /dev/null -w "%{http_code} $url\n" "$url"; done
```

## Verifying a change

Run `hugo build` and check that it prints no warnings.  Preview with `hugo server --environment preview`, which includes the unpublished languages, then look at the pages at desktop and phone widths and check the browser console for errors.  If you can't open a browser, say so instead of calling the change verified.
