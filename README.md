# umamo.org

The landing page for [Umamo](https://github.com/umamoorg/umamo), an open-source cross-platform modelling editor for 2D puppet animation.

## Preview Locally

The site is built with [Hugo](https://gohugo.io/) 0.173.1 or newer.  See [Hugo's installation instructions](https://gohugo.io/installation/), or run `brew install hugo` if you use Homebrew.

```sh
hugo server
```

Then open <http://localhost:1313>.  The page reloads whenever you save a file.

To include the languages that are not published yet, run `hugo server --environment preview`.

## Build

```sh
hugo build --cleanDestinationDir
```

This writes the finished site to `public/`, which is the folder a web server should serve.

## Layout

| Path                                        | Contents                                                                                                 |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `layouts/home.html`                         | The landing page.                                                                                        |
| `layouts/404.html`                          | The page for addresses that don't exist.                                                                 |
| `src/pledge.html`                           | The Umamo Project Pledge.                                                                                |
| `layouts/baseof.html`, `layouts/_partials/` | The parts every page shares: `<head>`, icons, navigation, and footer.                                    |
| `i18n/`                                     | The text of the site, one file for each language.                                                        |
| `data/release.toml`                         | The release version, date, and builds.                                                                   |
| `data/links.toml`                           | The addresses the text links to.                                                                         |
| `src/`                                      | Everything besides the pledge is copied to the site as is: images, CSS, JavaScript, and the signing key. |
| `hugo.toml`                                 | The site configuration, including the list of languages.                                                 |
| `config/preview/`                           | The settings that show the unpublished languages.                                                        |

## Bumping the Release Version

Download links are not fetched from GitHub at runtime.  They are built from [data/release.toml](data/release.toml):

```toml
version = "0.6.0"    # As it appears in the asset file names.
tag = "v0.6.0"       # Git tag of the GitHub release.
date = 2026-12-03    # Date the release was published.
```

1. Edit `version`, `tag` and `date` to match the new [GitHub release](https://github.com/umamoorg/umamo/releases).
2. Double check that the download links work properly before updating the web site.

## Translations

Each language has a file in `i18n/`, named after its language code.  `i18n/en.toml` is the English original, with notes on what each string is for.  Anything a language lacks shows in English.

Sentences can use `` `code` ``, `**bold**`, and links.  A link gives the name of an address in `data/links.toml`, as in `[Join our Discord](discord)`.  The build stops if a translation links to anything else.

To publish a language, have a person proofread all of its text, then remove its `disabled` line in `hugo.toml`.  The pledge is only in English.

## Deploying

A push to `master` runs [.github/workflows/site.yml](.github/workflows/site.yml), which builds the site and commits it to the `deploy` branch.  The server has that branch checked out in `/srv/www/umamo.org`, and Caddy serves its `public/` folder.  To update the site, run `git pull` there.  Don't edit the `deploy` branch by hand.
