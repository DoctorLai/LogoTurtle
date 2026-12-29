# Contributing to LogoTurtle

Thanks for your interest in improving LogoTurtle — the open-source LOGO
(turtle graphics) interpreter that runs as a Chrome extension. Contributions of
all kinds are welcome: bug fixes, new LOGO commands, UI translations,
documentation and tests.

## Getting started

```bash
git clone https://github.com/DoctorLai/LogoTurtle.git
cd LogoTurtle
npm install
```

## Project layout

| Path               | Purpose                                                    |
| ------------------ | ---------------------------------------------------------- |
| `manifest.json`    | Chrome extension manifest (Manifest V3)                    |
| `main.html`        | Extension popup UI                                         |
| `js/logoparser.js` | The LOGO interpreter (`LogoParser`)                        |
| `js/logocanvas.js` | Turtle / HTML5 canvas drawing (`LogoCanvas`)               |
| `js/safe_eval.js`  | Sandboxed expression evaluator (replaces `eval()` for MV3) |
| `js/logo_funs.js`  | Pure helper functions (tokenizer, validators)              |
| `js/translate.js`  | UI translation + language dropdown                         |
| `lang/`            | UI translations (one file per language, see below)         |
| `test/`            | Mocha + Chai unit/integration tests                        |
| `scripts/`         | Build tooling (Web Store zip, tutorial site, badge)        |
| `docs/`            | Tutorial site, deployed to GitHub Pages by CI              |
| `store/`           | Chrome Web Store description in each language              |

## NPM scripts

| Command                | What it does                                                  |
| ---------------------- | ------------------------------------------------------------- |
| `npm test`             | Run the Mocha test suite                                      |
| `npm run coverage`     | Run tests with coverage and enforce the minimum threshold     |
| `npm run lint`         | Lint the source with ESLint                                   |
| `npm run lint:fix`     | Auto-fix lint problems where possible                         |
| `npm run format`       | Format the codebase with Prettier                             |
| `npm run format:check` | Verify formatting without writing changes                     |
| `npm run badges`       | Regenerate the dynamic JavaScript language badge endpoint     |
| `npm run badges:check` | Verify the generated badge endpoint is current                |
| `npm run check`        | Lint + formatting check + coverage + generated badge check    |
| `npm run bundle`       | Build the npm library bundle (`dist/dist.min.js`) via webpack |
| `npm run build`        | Package the extension into `dist/logoturtle-v<version>.zip`   |
| `npm run build:site`   | Build the tutorial site into `dist/site/`                     |
| `npm run ci`           | `check` + all builds — mirrors the CI pipeline                |

## Loading the extension locally

1. Run `npm run build` (or just use the repository folder directly).
2. Open `chrome://extensions`, enable **Developer mode**.
3. Click **Load unpacked** and select the project folder, or **drag** the
   generated `dist/logoturtle-v<version>.zip` onto the page.

## Code style

- Formatting is enforced by **Prettier** and linting by **ESLint**.
- Run `npm run format` before committing, and make sure `npm run check` passes.
- Keep changes focused; avoid unrelated refactors in the same pull request.

## Adding a UI translation

Translations live in `lang/`. Each language is a single self-registering file:

1. Copy `lang/en-us.js` to `lang/<code>.js` (e.g. `lang/nb.js`).
2. Set the native `name` and translate every string in `dict`.
3. Register the file in `main.html` with a `<script src="lang/<code>.js">` tag.
4. (Optional) Add the `<code>` to `LOGO_LANG_ORDER` in `lang/registry.js` to
   control where it appears in the dropdown.

All languages must expose the same set of keys as `lang/en-us.js`.

## Editing the tutorial

The [tutorial](https://doctorlai.github.io/LogoTurtle/) is `docs/index.html`. CI
deploys it on each push to `main`. Mark LOGO programs with `class="language-logo"`
on the `code` element so the site tests run them. Replace the matching PNG in
`docs/images/` when you change a Chrome example. For the Node.js drawing, run
`docs/draw-star.cjs` in a project with `logoturtle` installed and copy the
resulting `star.svg` to `docs/images/`.

To turn Google AdSense on or off, or to change its client ID, edit `adsense` in
`docs/site.json`. Keep analytics and ads out of the extension:
[PRIVACY.md](PRIVACY.md) promises that it has none.

## Updating the store description

The Chrome Web Store keeps a separate description for each language in
`_locales/`, and may delay a review when they do not match. Change every file in
`store/` together; a test checks that they have the same lines, commands and
links. Then paste each file into the Developer Dashboard: **Store listing**,
choose the language, **Description**.

## Submitting changes

1. Fork the repository and create a feature branch:
   `git checkout -b my-feature`
2. Make your change and add tests where it makes sense.
3. Ensure `npm run check` passes.
4. Commit with a clear message and open a pull request describing the change.

By contributing you agree that your contributions are licensed under the
project's [MIT License](LICENSE).
