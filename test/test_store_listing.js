"use strict";

// The Chrome Web Store may delay a review when the descriptions do not match.

const fs = require("fs");
const path = require("path");
const { expect } = require("chai");

const root = path.join(__dirname, "..");
const describeIn = (locale) => fs.readFileSync(path.join(root, "store", `${locale}.txt`), "utf8");

// what stays the same in every language: links, donation addresses and LOGO code
const fixedParts = (text) =>
	text.match(
		/https?:\S+|\b\w{30,}\b|(?:[A-Z]+(?:\/[A-Z]+)?, ){4,}|(?::\w+, ){2,}:\w+|repeat 100 .*/g
	);

describe("store listing", function () {
	const locales = fs.readdirSync(path.join(root, "_locales")).sort();

	it("has one description for each locale", function () {
		const files = fs.readdirSync(path.join(root, "store")).sort();
		expect(files).to.deep.equal(locales.map((locale) => `${locale}.txt`));
	});

	it("describes the same features in every language", function () {
		const english = describeIn("en");
		expect(fixedParts(english)).to.have.lengthOf(15);
		for (const locale of locales) {
			const text = describeIn(locale);
			expect(text.split("\n").length, locale).to.equal(english.split("\n").length);
			expect(fixedParts(text), locale).to.deep.equal(fixedParts(english));
		}
	});
});
