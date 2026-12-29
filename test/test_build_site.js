"use strict";

const { execFileSync } = require("child_process");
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

	it("shows LOGO programs that run without errors", function () {
		const programs = document.querySelectorAll("pre code.language-logo");
		expect(programs).not.to.be.empty;
		for (const { textContent } of programs) {
			const { ok, parser } = runProgram(textContent);
			expect(parser.getErr(), textContent).to.equal("");
			expect(ok, textContent).to.equal(true);
		}
	});

	it("runs the Node.js tutorial and reproduces the SVG preview", function () {
		// Let the examples require("logoturtle") using only the files shipped on npm.
		const { name, files } = require("../package.json");
		for (const file of ["package.json", ...files]) {
			fs.cpSync(path.join(__dirname, "..", file), path.join(outDir, "node_modules", name, file));
		}

		const options = { cwd: outDir, encoding: "utf8" };
		const squares = document.getElementById("squares").textContent;
		const output = execFileSync(process.execPath, ["-e", squares], options);
		expect(output.trim().split(/\r?\n/)).to.deep.equal(["1", "4", "9", "16", "25"]);

		const script = document.querySelector('a[download][href$=".cjs"]').getAttribute("href");
		execFileSync(process.execPath, [script], options);
		expect(fs.readFileSync(path.join(outDir, "star.svg"), "utf8")).to.equal(
			fs.readFileSync(path.join(outDir, "images", "star.svg"), "utf8")
		);
	});
});
