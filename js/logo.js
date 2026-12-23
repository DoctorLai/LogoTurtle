"use strict";

// log in the textarea
const logit = (msg) => {
	let d = new Date();
	let n = d.toLocaleTimeString();
	let dom = $("textarea#about");
	let s = dom.val();
	dom.val(s + "\n" + n + ": " + msg);
};

// save settings
const saveSettings = (showMsg = true, onSaved = null) => {
	let settings = {};
	settings["lang"] = $("select#lang").val();
	settings["console"] = $("textarea#console").val().trim();
	settings["procedures"] = $("textarea#procedures").val().trim();
	settings["wordwrap"] = $("input#wordwrap").prop("checked");
	chrome.storage.sync.set(
		{
			logosettings: settings,
		},
		function () {
			const error = chrome.runtime.lastError;
			if (error) {
				// e.g. the program is too long to save
				const msg = "Not saved: " + error.message;
				$("div#status").append(" " + msg);
				if (showMsg || onSaved) {
					alert(msg);
				}
				return;
			}
			if (showMsg) {
				alert(get_text("alert_save"));
			}
			if (onSaved) {
				onSaved();
			}
		}
	);
};

// wrap long lines in the source box when the option is ticked
const applyWordWrap = () => {
	$("textarea#console").attr("wrap", $("input#wordwrap").prop("checked") ? "soft" : "off");
};

// add a copy button above each example in the help tab
const addCopyButtons = () => {
	$("#tabs-help pre").each(function () {
		const source = $(this).text().trim();
		const button = $("<button type='button' class='btn btn-default btn-xs copy'>Copy</button>");
		button.insertBefore(this).click(async () => {
			await navigator.clipboard.writeText(source);
			button.text("✓");
			setTimeout(() => button.text(get_text("copy")), 1000);
		});
	});
};

// on document ready
document.addEventListener(
	"DOMContentLoaded",
	function () {
		// init tabs
		$(function () {
			$("#tabs").tabs();
		});
		// build the language dropdown from the i18n registry
		populate_languages();
		addCopyButtons();
		let canvas = document.getElementById("logo");
		let logo = new LogoCanvas(canvas, $("#turtle"));
		let log = $("textarea#about");
		let status = $("div#status");
		let logoparser = new LogoParser(logo, log, status);
		// update status
		logoparser.updateStatus();
		$("#run").click(function () {
			let s = "";
			s += $("textarea#procedures").val().trim();
			s += "\n";
			s += $("textarea#console").val().trim();
			logoparser.clearErr();
			logoparser.clearWarning();
			logoparser.scanForLabels(s, 0, s.length);
			logoparser.run(s, 0, s.length);
			let err = logoparser.getErr();
			let warning = logoparser.getWarning();
			if (err != "") {
				logit(err.trim());
			}
			if (warning != "") {
				logit(warning.trim());
			}
			// save the source code
			saveSettings(false);
			// update status
			logoparser.updateStatus(err);
		});
		$("textarea#console").keydown(function (e) {
			if (e.ctrlKey && e.keyCode == 13) {
				// Ctrl-Enter pressed
				$("#run").click();
			}
		});
		// open canvas as png in new tab
		document.getElementById("download").addEventListener(
			"click",
			() => {
				chrome.tabs.create({ url: canvas.toDataURL() });
			},
			false
		);
		// clear screen
		document.getElementById("csbutton").addEventListener(
			"click",
			() => {
				const context = canvas.getContext("2d");
				context.clearRect(0, 0, canvas.width, canvas.height);
			},
			false
		);
		$("input#wordwrap").change(function () {
			applyWordWrap();
			saveSettings(false);
		});
		// open the extension in a browser tab, which closes the popup: save the program first
		$("a#open_tab").click(function (e) {
			e.preventDefault();
			saveSettings(false, () => chrome.tabs.create({ url: "main.html" }));
		});
		chrome.tabs.getCurrent((tab) => {
			if (tab) {
				$("a#open_tab").hide();
				// fill the window: the canvas follows the space that the styles give it
				$("body").addClass("in-tab");
				new ResizeObserver(([{ contentRect }]) => {
					logo.resize(contentRect.width, contentRect.height);
				}).observe(canvas);
			}
		});
		// load settings
		chrome.storage.sync.get("logosettings", function (data) {
			if (data && data.logosettings) {
				let settings = data.logosettings;
				let lang = settings["lang"];
				let console = settings["console"];
				let procedures = settings["procedures"];
				$("select#lang").val(lang);
				$("textarea#console").val(console);
				$("textarea#procedures").val(procedures);
				$("input#wordwrap").prop("checked", settings["wordwrap"] === true);
				applyWordWrap();
			} else {
				// first time set default parameters
			}
			// about
			let manifest = chrome.runtime.getManifest();
			let app_name = manifest.name + " v" + manifest.version;
			// version number
			$("textarea#about").val(
				get_text("application") +
					": " +
					app_name +
					"\n" +
					get_text("chrome_version") +
					": " +
					getChromeVersion()
			);
			// translate
			ui_translate();
		});
		// save settings when button 'save' is clicked
		$("button#setting_save_btn").click(function () {
			saveSettings();
			// translate
			ui_translate();
		});
	},
	false
);
