"use strict";

// Loads the real popup page and its scripts in jsdom, with stand-ins for the
// Chrome APIs, the canvas and the interpreter.

const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");
const { expect } = require("chai");
const { LogoParser, createMockLogo, runProgram, callsNamed } = require("./helpers/logo_harness");

const read = (file) => fs.readFileSync(path.join(__dirname, "..", file), "utf8");

function openPopup({ stored = {}, inTab = false, saveError } = {}) {
	const { window } = new JSDOM(read("main.html"), { runScripts: "outside-only" });
	const log = [];
	Object.assign(window, {
		alert: (message) => log.push(["alert", message]),
		LogoCanvas: function () {
			this.resize = (...size) => log.push(["resize", ...size]);
		},
		ResizeObserver: function (report) {
			this.observe = () => report([{ contentRect: { width: 1000, height: 700 } }]);
		},
		LogoParser: function () {
			this.updateStatus = () => {};
		},
		chrome: {
			runtime: { getManifest: () => ({ name: "LogoTurtle", version: "0" }) },
			storage: {
				sync: {
					get: (key, done) => done({ logosettings: stored }),
					set: ({ logosettings }, done) => {
						log.push(["save", logosettings]);
						window.chrome.runtime.lastError = saveError;
						done();
					},
				},
			},
			tabs: {
				create: ({ url }) => log.push(["open", url]),
				getCurrent: (done) => done(inTab ? {} : undefined),
			},
		},
	});
	Object.defineProperty(window.navigator, "clipboard", {
		value: { writeText: async (text) => log.push(["copy", text]) },
	});
	window.eval(read("js/jquery-3.3.1.min.js") + "\n;jQuery.fn.tabs = function () {};");
	const scripts = ["lang/registry.js", "lang/en-us.js", "lang/fr.js"];
	scripts.push("js/translate.js", "js/functions.js", "js/logo.js");
	window.eval(scripts.map(read).join("\n"));
	return new Promise((resolve) => {
		window.addEventListener("load", () => resolve({ $: window.$, log }));
	});
}

describe("popup", function () {
	it("wraps the source box when word wrap is ticked, and saves the choice", async function () {
		const { $, log } = await openPopup();
		expect($("#console").attr("wrap")).to.equal("off");
		$("#wordwrap").click();
		expect($("#console").attr("wrap")).to.equal("soft");
		expect(log[0][1]).to.include({ wordwrap: true });
	});

	it("restores word wrap from the saved settings", async function () {
		const { $ } = await openPopup({ stored: { lang: "en-us", wordwrap: true } });
		expect($("#wordwrap").prop("checked")).to.equal(true);
		expect($("#console").attr("wrap")).to.equal("soft");
	});

	it("copies an example without its button label", async function () {
		const { $, log } = await openPopup();
		expect($("#tabs-help button.copy").length).to.equal($("#tabs-help pre").length);
		$("#tabs-help button.copy").eq(1).click();
		expect(log[0][0]).to.equal("copy");
		expect(log[0][1]).to.match(/^cs ht\nto star [^]*\nstar 160 10$/);
	});

	it("copies each example with the indentation that the Help tab shows", async function () {
		const { $, log } = await openPopup();
		$("#tabs-help button.copy").click();
		const shown = $("#tabs-help pre").get();
		expect(log.map(([, copied]) => copied)).to.deep.equal(
			shown.map(({ textContent }) => textContent.trimEnd())
		);
	});

	it("shows only examples that draw something when they are run", async function () {
		const { $ } = await openPopup();
		for (const { textContent } of $("#tabs-help pre").get()) {
			const { logo, parser } = runProgram(textContent);
			expect(parser.getErr(), textContent).to.equal("");
			expect(callsNamed(logo, "fd"), textContent).to.not.have.lengthOf(0);
		}
	});

	it("shows an error as text, not as HTML", async function () {
		const { $ } = await openPopup();
		new LogoParser(createMockLogo(), null, $("#status")).updateStatus("Error: <img/src=x>");
		expect($("#status").text()).to.contain("Error: <img/src=x>");
	});

	it("reports a failed save instead of claiming success", async function () {
		const { $, log } = await openPopup({ saveError: { message: "too long" } });
		$("#wordwrap").click();
		expect($("#status").text()).to.contain("Not saved: too long");
		$("#setting_save_btn").click();
		expect(log[log.length - 1]).to.deep.equal(["alert", "Not saved: too long"]);
	});

	it("saves the program before it opens the extension in a tab", async function () {
		const { $, log } = await openPopup();
		$("#console").val("fd 42");
		$("#open_tab").click();
		expect(log.map(([action]) => action)).to.deep.equal(["save", "open"]);
		expect(log[0][1]).to.include({ console: "fd 42" });
		expect(log[1][1]).to.equal("main.html");
	});

	it("stays open when the program could not be saved", async function () {
		const { $, log } = await openPopup({ saveError: { message: "too long" } });
		$("#open_tab").click();
		expect(log.map(([action]) => action)).to.deep.equal(["save", "alert"]);
	});

	it("offers to open a tab only from the popup", async function () {
		const popup = await openPopup();
		const tab = await openPopup({ inTab: true });
		expect(popup.$("#open_tab").css("display")).to.not.equal("none");
		expect(tab.$("#open_tab").css("display")).to.equal("none");
	});

	it("fills the window in a tab, but not in the popup", async function () {
		const popup = await openPopup();
		const tab = await openPopup({ inTab: true });
		expect(popup.$("body").hasClass("in-tab")).to.equal(false);
		expect(popup.log).to.deep.equal([]);
		expect(tab.$("body").hasClass("in-tab")).to.equal(true);
		expect(tab.log).to.deep.equal([["resize", 1000, 700]]);
	});

	it("translates the new controls", async function () {
		const { $ } = await openPopup({ stored: { lang: "fr" } });
		expect($("#open_tab").text()).to.equal("Ouvrir dans un nouvel onglet");
		expect($("button.copy").first().text()).to.equal("Copier");
		expect($("#text_word_wrap").text()).to.equal("Retour automatique à la ligne");
	});
});
