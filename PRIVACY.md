# Privacy Policy

_Last updated: 2026-12-23_

LogoTurtle ("the extension") is an open-source LOGO (turtle graphics)
interpreter that runs entirely inside your browser. Your privacy matters, and
this policy explains exactly what the extension does and does not do with your
data. The [tutorial site](#tutorial-site) is separate and uses Google Analytics
and Google AdSense.

## Summary

For the extension:

- **We do not collect, transmit, or sell any personal data.**
- **No analytics, no tracking, no advertising, no remote code execution.**
- Everything you type and draw stays on your device, unless Chrome sync copies
  your saved programs to your other devices.

## What the extension stores

To remember your work between sessions, the extension saves the following using
Chrome's built-in storage API (`chrome.storage.sync`):

- Your selected **UI language**.
- Whether **word wrap** is on.
- The contents of the **console** editor (your LOGO program).
- The contents of the **Global Procedures** editor.

This data is stored locally and, if you are signed into Chrome with sync
enabled, synchronised across your own devices by Google Chrome. It is never
sent to the extension's author or any third-party server.

## Permissions

The extension requests a single permission:

- **`storage`** — used solely to save and restore the settings described above.

It does **not** request access to your browsing history, tabs, web page
content, clipboard, location, camera, microphone, or any other sensitive data.
The **Copy** buttons in the Help tab put an example on the clipboard only when
you click them.

## Network usage

The extension does not make network requests to load or execute remote code. In
keeping with Manifest V3, all code is bundled with the extension and runs in a
sandbox without `eval()`. The Help and Log tabs contain some outbound links (for
example to the project page or the author's blog); these only open when you
click them.

## Tutorial site

The [tutorial](https://doctorlai.github.io/LogoTurtle/) is a static page on
GitHub Pages. GitHub handles requests under its
[privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
The page also loads two Google services, which receive your IP address, browser
details, and the page address:

- **Google Analytics** uses cookies to count visits. Opt out with the
  [Google Analytics opt-out add-on](https://tools.google.com/dlpage/gaoptout).
- **Google AdSense** shows ads. Third-party vendors, including Google, use
  cookies to serve ads based on your prior visits to this and other websites.
  Google's advertising cookies enable it and its partners to serve ads based on
  those visits. Opt out of personalised advertising in
  [Google Ads Settings](https://adssettings.google.com/), or opt out of some
  third-party vendors' use of these cookies at
  [www.aboutads.info](https://www.aboutads.info/choices/).

See
[how Google uses information from sites that use its services](https://policies.google.com/technologies/partner-sites).

## Children's privacy

The extension is designed to be safe for learners of all ages, including
children. It does not collect any information from anyone. The tutorial site
loads the Google services described above.

## Changes to this policy

Any changes to this policy will be published in this file in the public
repository.

## Contact

Questions about privacy can be raised via the
[GitHub issue tracker](https://github.com/DoctorLai/LogoTurtle/issues).
