# LogoTurtle 🐢

[![CI](https://github.com/DoctorLai/LogoTurtle/actions/workflows/ci.yml/badge.svg)](https://github.com/DoctorLai/LogoTurtle/actions/workflows/ci.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D20-brightgreen.svg)](https://nodejs.org/)
[![npm version](https://img.shields.io/npm/v/logoturtle.svg)](https://www.npmjs.com/package/logoturtle)
[![Manifest V3](https://img.shields.io/badge/manifest-v3-blue.svg)](manifest.json)
[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/dcoeaobaokbccdcnadncifmconllpihp.svg?label=web%20store)](https://chrome.google.com/webstore/detail/logo-turtle/dcoeaobaokbccdcnadncifmconllpihp)
[![Users](https://img.shields.io/chrome-web-store/users/dcoeaobaokbccdcnadncifmconllpihp.svg)](https://chrome.google.com/webstore/detail/logo-turtle/dcoeaobaokbccdcnadncifmconllpihp)
[![Rating](https://img.shields.io/chrome-web-store/rating/dcoeaobaokbccdcnadncifmconllpihp.svg)](https://chrome.google.com/webstore/detail/logo-turtle/dcoeaobaokbccdcnadncifmconllpihp)
[![License: MIT](https://img.shields.io/badge/license-MIT-yellow.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Code style: Prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg)](https://github.com/prettier/prettier)
[![Privacy](https://img.shields.io/badge/privacy-policy-blue.svg)](PRIVACY.md)

**LogoTurtle** is the first open-source **LOGO programming language interpreter
(turtle graphics)** packaged as a Chrome extension. Type a few commands, press
**Ctrl + Enter**, and watch the turtle draw — a fun, visual way to teach kids
(and grown-ups) how to program.

[Tutorial](https://doctorlai.github.io/LogoTurtle/) ·
[Ask DeepWiki](https://deepwiki.com/DoctorLai/LogoTurtle)

<details>
<summary>Repository activity and languages</summary>

[![JavaScript](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2FDoctorLai%2FLogoTurtle%2Fmain%2Fbadges%2Fjavascript.json)](badges/javascript.json)
[![Top language](https://img.shields.io/github/languages/top/DoctorLai/LogoTurtle.svg)](https://github.com/DoctorLai/LogoTurtle)
[![Repo size](https://img.shields.io/github/repo-size/DoctorLai/LogoTurtle.svg)](https://github.com/DoctorLai/LogoTurtle)
[![Last Commit](https://img.shields.io/github/last-commit/DoctorLai/LogoTurtle.svg)](https://github.com/DoctorLai/LogoTurtle/commits)
[![Commit activity](https://img.shields.io/github/commit-activity/m/DoctorLai/LogoTurtle.svg)](https://github.com/DoctorLai/LogoTurtle/pulse)
[![Open PRs](https://img.shields.io/github/issues-pr/DoctorLai/LogoTurtle.svg)](https://github.com/DoctorLai/LogoTurtle/pulls)
[![Open issues](https://img.shields.io/github/issues/DoctorLai/LogoTurtle.svg)](https://github.com/DoctorLai/LogoTurtle/issues)
[![Stars](https://img.shields.io/github/stars/DoctorLai/LogoTurtle.svg)](https://github.com/DoctorLai/LogoTurtle/stargazers)
[![Watchers](https://img.shields.io/github/watchers/DoctorLai/LogoTurtle.svg)](https://github.com/DoctorLai/LogoTurtle/watchers)
[![Forks](https://img.shields.io/github/forks/DoctorLai/LogoTurtle.svg)](https://github.com/DoctorLai/LogoTurtle/network/members)

</details>

I learned Logo at a very young age. And here is a [PHP Online Interpreter for Logo](https://steakovercooked.com/Software.Logo),
from the [PHPLogoInterpreter](https://doctorlai.github.io/PHPLogoInterpreter/) project.

![Spiral](https://helloacm.com/wp-content/uploads/2018/03/logo-spiral.jpg)
![If / Else](https://github.com/DoctorLai/LogoTurtle/blob/main/images/if-else.jpg?raw=true)
![For](https://github.com/DoctorLai/LogoTurtle/blob/main/images/for.jpg?raw=true)
![Tree](https://helloacm.com/wp-content/uploads/2018/03/logo-tree.jpg)

## Features

- 🐢 A complete LOGO interpreter: loops, conditionals, variables, recursion and
  user-defined procedures.
- 🧮 A **sandboxed expression evaluator** — arithmetic and math functions work
  **without `eval()`**, so the extension is fully **Manifest V3** compliant.
- 🌍 **25 UI languages** out of the box, contributed through a simple
  translation registry.
- 💾 Your program, global procedures and settings are saved automatically via
  `chrome.storage.sync`, up to about 8 KB in total.
- 🔒 **Privacy-first**: no tracking, no analytics, no remote code. See
  [PRIVACY.md](PRIVACY.md).
- 🖼️ Export your drawing as a PNG.

## Install

### Chrome Web Store (recommended)

Install directly from the
[Chrome Web Store](https://chrome.google.com/webstore/detail/logo-turtle/dcoeaobaokbccdcnadncifmconllpihp).

### Load unpacked (for development)

1. Download or clone this repository (or grab a zip from
   [Releases](https://github.com/DoctorLai/LogoTurtle/releases)).
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the project folder.

### npm (Node.js 20+)

To [use the interpreter as a module](#use-as-a-module), install
[logoturtle](https://www.npmjs.com/package/logoturtle) from npm:

```bash
npm install logoturtle
```

## The LOGO language

Open the popup, type your program into the console box and press **Ctrl + Enter**
to run it. Expressions must not contain spaces (e.g. write `:n+5`, not `:n + 5`).
Tick **Word wrap** to wrap long lines, or click **Open in new tab** to use the
extension in a browser tab, where the canvas fills the window.

### Examples

```logo
; a colourful spiral
repeat 100 [fd :repcount*3 rt 90]
```

```logo
; a fractal star (recursion)
cs ht
to star :size :small
  if :size<:small [stop]
  repeat 5 [fd :size star :size*0.3 :small rt 144]
end
star 160 10
```

```logo
; a user-defined procedure with a parameter
to polygon :corner :len
  repeat :corner [fd :len rt 360/:corner]
end
polygon 6 80
```

### Supported commands

| Category   | Commands                                                                                                                                        |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Movement   | `FD`/`FORWARD`/`WALK`, `BK`/`BACKWARD`, `RT`/`RIGHT`, `LT`/`LEFT`, `HOME`, `JMP`/`JUMP`, `SETX`, `SETY`, `SETXY`/`MOVETO`, `TURN`/`SETH`        |
| Pen        | `PU`/`PENUP`, `PD`/`PENDOWN`, `PE`/`PENERASE`, `PPT`/`PENPAINT`, `WIDTH`/`PENSIZE`/`SETPENSIZE`, `COLOR`, `PC`/`SETPC`/`SETCOLOR`/`SETPENCOLOR` |
| Turtle     | `ST`/`SHOWTURTLE`, `HT`/`HIDETURTLE`                                                                                                            |
| Screen     | `CS`/`CLEARSCREEN`, `SCREEN`/`SETSC`/`SETSCREENCOLOR`, `CLEARCONSOLE`                                                                           |
| Shapes     | `CIRCLE`, `ARC`, `RECT`, `SQUARE`, `DOT`, `DOTXY`                                                                                               |
| Text       | `TEXT`/`LABEL`, `FONTSIZE`, `PRINT`/`CONSOLE`                                                                                                   |
| Control    | `REPEAT`, `IF`/`ELSE`, `WHILE`, `DO`/`ELSE`, `FOR`, `STOP`, `GOTO`                                                                              |
| Variables  | `MAKE`, `INC`, `DEC`, `REMOVE`, `CLEAR`                                                                                                         |
| Procedures | `TO` … `END`                                                                                                                                    |
| Misc       | `WAIT`, `JS`                                                                                                                                    |

### Global variables

`:random`, `:repcount`, `:turtlex`, `:turtley`, `:turtleangle`

### Expressions

Arithmetic (`+ - * / % **`), comparisons, `&&`/`||`/`!`, ternary `?:`, and math
helpers such as `parseInt`, `parseFloat`, `abs`, `sqrt`, `sin`, `cos`, `floor`,
`ceil`, `round`, `min`, `max`, `pow`, `random()` and the constants `PI` / `E`.

> **Manifest V3 note:** The `JS` command no longer runs arbitrary JavaScript.
> It now evaluates a safe expression and prints the result, because MV3 forbids
> `eval()`. All other commands are unchanged.

## Use as a module

After `npm install logoturtle`, you can run LOGO in Node.js without Chrome or
jQuery. Use a `.cjs` file for the `require` examples below. The
[Node.js tutorial](https://doctorlai.github.io/LogoTurtle/#npm) walks through
the setup and shows the drawings.

| Export                        | Description                                                                |
| ----------------------------- | -------------------------------------------------------------------------- |
| `LogoParser`                  | The LOGO interpreter                                                       |
| `LogoCanvas`                  | Turtle drawing surface — browser-only (needs an HTML5 canvas + jQuery/DOM) |
| `safeEval`                    | The sandboxed expression evaluator                                         |
| `getNextWord`, `isNumeric`, … | Tokenizer / validator helpers                                              |

### Evaluate an expression

Use `safeEval` for a single expression, without starting the interpreter:

```js
const { safeEval } = require("logoturtle");

console.log(safeEval("2 ** 10")); // 1024
console.log(safeEval("sqrt(3**2 + 4**2)")); // 5
```

### Run a LOGO program

Save this as `squares.cjs` and run `node squares.cjs`. `LogoParser` reads the
turtle's position and heading when it evaluates expressions. For a program
that only prints numbers, the turtle can stay at the origin.

```js
const { LogoParser } = require("logoturtle");

const turtle = {
  getX: () => 0,
  getY: () => 0,
  getAngle: () => 0,
};
const parser = new LogoParser(turtle);
const program = "repeat 5 [print :repcount*:repcount]";
if (!parser.run(program, 0, program.length)) {
  throw new Error(parser.getErr());
}
```

`run` takes the source text, start index and exclusive end index. `:repcount`
starts at 1, so `print` writes `1`, `4`, `9`, `16` and `25` on separate lines.

### Read a command without running it

`getNextWord` returns the token and the index to pass to the next call:

```js
const { getNextWord, isNumeric } = require("logoturtle");

const source = "fd 100";
const command = getNextWord(source, 0, source.length);
const distance = getNextWord(source, command.next, source.length);
console.log(command.word, distance.word, isNumeric(distance.word)); // fd 100 true
```

### Save a drawing as SVG

Download [draw-star.cjs](https://doctorlai.github.io/LogoTurtle/draw-star.cjs)
into the folder where you installed `logoturtle`, then run:

```bash
node draw-star.cjs
```

Open `star.svg` in a browser to see the
[five-pointed star](https://doctorlai.github.io/LogoTurtle/images/star.svg).
The [example source](https://github.com/DoctorLai/LogoTurtle/blob/main/docs/draw-star.cjs)
runs this LOGO program:

```logo
rt 162 repeat 5 [fd 160 rt 144]
```

`LogoParser` handles `repeat` and calls the turtle's `rt` and `fd` methods.
The example records each line's endpoint, joins the points into an SVG
`<polyline>` and calls `writeFileSync("star.svg", svg)` from `node:fs`.
The [SVG tutorial](https://doctorlai.github.io/LogoTurtle/#svg) shows how to
change the drawing. SVG output comes from the example, not from `LogoCanvas`.

## Development

Use the latest Node.js 22.x or 24.x release for the development tools.

```bash
npm install        # install dependencies
npm test           # run the test suite (Mocha + Chai)
npm run coverage   # run tests with an enforced coverage threshold
npm run lint       # lint with ESLint
npm run format     # format with Prettier
npm run badges     # regenerate the dynamic JavaScript badge endpoint
npm run check      # lint + format check + coverage + generated badge check
npm run bundle     # bundle the parser into dist/dist.min.js
npm run build      # package dist/logoturtle-v<version>.zip for the Web Store
npm run build:site # build the tutorial site in dist/site
```

`npm run build` produces a Chrome Web Store ready ZIP in `dist/`.

### Adding a language

1. Copy `lang/en-us.js` to `lang/<code>.js` and translate the `dict` values.
2. Add a `<script src="lang/<code>.js">` tag in `main.html`.
3. Optionally add `<code>` to `LOGO_LANG_ORDER` in `lang/registry.js`.

See [CONTRIBUTING.md](CONTRIBUTING.md) for full details.

## Contributing

Pull requests are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and
make sure `npm run check` passes before opening a PR.

## Privacy

The extension collects **no** personal data. The tutorial site uses Google
Analytics and AdSense. Read the full [Privacy Policy](PRIVACY.md).

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for release notes and the history of blog posts
describing each version.

## License

Released under the [MIT License](LICENSE). Built with ❤️ by
[@justyy](https://steemit.com/@justyy) ([helloacm.com](https://helloacm.com)).
