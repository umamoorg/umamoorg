# umamo.org

The landing page for [Umamo](https://github.com/umamoorg/umamo), an open-source cross-platform modelling editor for 2D puppet animation.

## Preview Locally

The site is built with [Hugo](https://gohugo.io/) 0.173.1 or newer.  See [Hugo's installation instructions](https://gohugo.io/installation/), or run `brew install hugo` if you use Homebrew.

```sh
hugo server
```

Then open <http://localhost:1313>.  The page reloads whenever you save a file.

## Build

```sh
hugo build --cleanDestinationDir
```

This writes the finished site to `public/`, which is the folder a web server should serve.

## Layout

| Path                                        | Contents                                                                                                 |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `layouts/home.html`                         | The landing page.                                                                                        |
| `src/pledge.html`                           | The Umamo Project Pledge.                                                                                |
| `layouts/baseof.html`, `layouts/_partials/` | The parts every page shares: `<head>`, icons, navigation, and footer.                                    |
| `content/_index.md`                         | The landing page's title and descriptions.                                                               |
| `src/`                                      | Everything besides the pledge is copied to the site as is: images, CSS, JavaScript, and the signing key. |
| `hugo.toml`                                 | The site configuration.                                                                                  |

## Bumping the Release Version

Download links are not fetched from GitHub at runtime.  They are built from one constant at the top of [src/js/site.js](src/js/site.js):

```js
const RELEASE = {
	version: '0.4.0',      //As it appears in the asset file names.
	tag: 'v0.4.0',        //Git tag of the GitHub release.
	date: '2026-10-01',   //ISO date the release was published.
};
```

1. Edit `version`, `tag` and `date` to match the new [GitHub release](https://github.com/umamoorg/umamo/releases).
2. Double check that the download links work properly before updating the web site.