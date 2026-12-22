"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { expect } = require("chai");
const { JSDOM } = require("jsdom");
const { adsenseTag, buildSite } = require("../scripts/build-site.js");
const { runProgram } = require("./helpers/logo_harness.js");

describe("tutorial site", function () {
	const client = "ca-pub-1234567890123456";
	let outDir, document;

	before(function () {
		outDir = fs.mkdtempSync(path.join(os.tmpdir(), "logoturtle-site-"));
		buildSite(outDir);
		const page = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
		document = new JSDOM(page).window.document;
	});

	after(function () {
		fs.rmSync(outDir, { recursive: true, force: true });
	});

	it("adds the AdSense tag only when it is enabled", function () {
		expect(adsenseTag({ enabled: true, client })).to.include(`adsbygoogle.js?client=${client}"`);
		expect(adsenseTag({ enabled: false, client })).to.equal("");

		const { adsense } = require("../docs/site.json");
		const tags = document.querySelectorAll('script[src*="adsbygoogle.js"]');
		expect(tags).to.have.lengthOf(adsense.enabled ? 1 : 0);
	});

	it("rejects invalid AdSense settings", function () {
		expect(() => adsenseTag({ enabled: "false", client })).to.throw("adsense.enabled");
		expect(() => adsenseTag({ enabled: true, client: "pub-123" })).to.throw("adsense.client");
	});

	it("lists the canonical URL in the sitemap", function () {
		const sitemap = fs.readFileSync(path.join(outDir, "sitemap.xml"), "utf8");
		const canonical = document.querySelector('link[rel="canonical"]').href;
		expect(sitemap).to.include(`<loc>${canonical}</loc>`);
	});

	it("publishes every image that the page shows", function () {
		for (const image of document.querySelectorAll("img")) {
			const src = image.getAttribute("src");
			expect(fs.existsSync(path.join(outDir, src)), src).to.equal(true);
		}
	});

	it("shows programs that run without errors", function () {
		for (const { textContent } of document.querySelectorAll("pre")) {
			const { ok, parser } = runProgram(textContent);
			expect(parser.getErr(), textContent).to.equal("");
			expect(ok, textContent).to.equal(true);
		}
	});
});
