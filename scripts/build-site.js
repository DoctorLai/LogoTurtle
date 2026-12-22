"use strict";

/**
 * build-site.js — build the tutorial site that CI deploys to GitHub Pages.
 *
 * Copies docs/ to dist/site and adds the Google AdSense tag to the page when
 * docs/site.json enables it.
 *
 * Usage: node scripts/build-site.js  (or: npm run build:site)
 */

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const docs = path.join(root, "docs");

function adsenseTag({ enabled, client }) {
	if (typeof enabled !== "boolean") {
		throw new Error("docs/site.json: adsense.enabled must be true or false.");
	}
	if (!enabled) {
		return "";
	}
	if (!/^ca-pub-\d{16}$/.test(client)) {
		throw new Error("docs/site.json: adsense.client must be ca-pub- followed by 16 digits.");
	}
	return `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}" crossorigin="anonymous"></script>`;
}

function buildSite(outDir) {
	const { adsense } = JSON.parse(fs.readFileSync(path.join(docs, "site.json"), "utf8"));
	const tag = adsenseTag(adsense);
	const page = fs.readFileSync(path.join(docs, "index.html"), "utf8");

	fs.rmSync(outDir, { recursive: true, force: true });
	fs.cpSync(docs, outDir, {
		recursive: true,
		filter: (file) => path.basename(file) !== "site.json",
	});
	fs.writeFileSync(path.join(outDir, "index.html"), page.replace("<!-- ADSENSE -->", tag));
}

if (require.main === module) {
	const outDir = path.join(root, "dist", "site");
	buildSite(outDir);
	console.log(`Built ${path.relative(root, outDir)}`);
}

module.exports = { adsenseTag, buildSite };
