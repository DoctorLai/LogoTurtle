"use strict";

const fs = require("fs");
const path = require("path");
const { expect } = require("chai");

const root = path.resolve(__dirname, "..");

function readJson(...parts) {
	return JSON.parse(fs.readFileSync(path.join(root, ...parts), "utf8"));
}

describe("repository metadata", function () {
	it("keeps package, lockfile and extension versions aligned", function () {
		const pkg = readJson("package.json");
		const lock = readJson("package-lock.json");
		const manifest = readJson("manifest.json");

		expect(pkg.version, "package.json version should look like SemVer").to.match(/^\d+\.\d+\.\d+$/);
		expect(lock.version).to.equal(pkg.version);
		expect(lock.packages[""].version).to.equal(pkg.version);
		expect(manifest.version).to.equal(pkg.version);
	});

	it("ships manifest icons as plain PNGs of the declared size", function () {
		const { icons, action } = readJson("manifest.json");
		for (const [size, file] of [...Object.entries(icons), ...Object.entries(action.default_icon)]) {
			const png = fs.readFileSync(path.join(root, file));
			expect([png.readUInt32BE(16), png.readUInt32BE(20)], file).to.deep.equal([+size, +size]);
			// the Web Store refused icons that carried a malformed metadata block
			const blocks = [];
			for (let i = 8; i < png.length; i += 12 + png.readUInt32BE(i)) {
				blocks.push(png.toString("latin1", i + 4, i + 8));
			}
			expect(
				blocks.filter((name) => name !== "IDAT"),
				file
			).to.deep.equal(["IHDR", "IEND"]);
		}
	});

	it("declares a supported Node.js engine", function () {
		const pkg = readJson("package.json");
		expect(pkg.engines).to.have.property("node", ">=20");
	});

	it("documents the expected maintenance npm scripts", function () {
		const scripts = readJson("package.json").scripts;
		const expectedScripts = [
			"badges",
			"badges:check",
			"build",
			"bundle",
			"check",
			"coverage",
			"format",
			"format:check",
			"lint",
			"lint:fix",
			"test",
			"watch",
		];

		for (const script of expectedScripts) {
			expect(scripts, script).to.have.property(script).that.is.a("string").and.is.not.empty;
		}
	});

	it("publishes a valid Shields endpoint for the JavaScript badge", function () {
		const badge = readJson("badges", "javascript.json");

		expect(badge).to.deep.include({
			schemaVersion: 1,
			label: "JavaScript",
			color: "f1e05a",
		});
		expect(badge.message).to.match(/^\d+\.\d%$/);
	});

	it("keeps at least 25 UI languages and Chrome locales", function () {
		const langFiles = fs
			.readdirSync(path.join(root, "lang"))
			.filter((file) => file.endsWith(".js") && file !== "registry.js");
		const localeDirs = fs.readdirSync(path.join(root, "_locales"));

		expect(langFiles).to.have.lengthOf.at.least(25);
		expect(localeDirs).to.have.lengthOf.at.least(25);
	});
});
