"use strict";

// LogoCanvas needs a browser, so give it just enough of one for these tests.

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { expect } = require("chai");

const source = fs.readFileSync(path.join(__dirname, "..", "js", "logocanvas.js"), "utf8");

function createLogoCanvas() {
	const size = { width: 500, height: 480 };
	const turtle = { css: (name, value) => (turtle[name] = value) };
	const ctx = {
		getImageData: () => "drawing",
		putImageData: (...args) => (ctx.restored = args),
	};
	const canvas = { getContext: () => ctx };
	for (const side of ["width", "height"]) {
		Object.defineProperty(canvas, side, {
			get: () => size[side],
			// like a real canvas, a new size resets the pen
			set(value) {
				size[side] = value;
				Object.assign(ctx, { lineWidth: 1, strokeStyle: "#000000" });
				ctx.globalCompositeOperation = "source-over";
			},
		});
	}
	const $ = () => ({ width: () => 0, height: () => 0 });
	const sandbox = { $, cumulativeOffset: () => ({ left: 0, top: 3 }) };
	vm.runInNewContext(source + "\nglobalThis.LogoCanvas = LogoCanvas;", sandbox);
	return { logo: new sandbox.LogoCanvas(canvas, turtle), canvas, ctx, turtle };
}

describe("LogoCanvas - drawing", function () {
	it("draws a dot in the pen colour, not in the last fill colour", function () {
		const { logo, ctx } = createLogoCanvas();
		const filled = [];
		Object.assign(ctx, { beginPath() {}, stroke() {}, fillRect: () => filled.push(ctx.fillStyle) });
		logo.setLineColor("red");
		logo.setScreenColor("blue");
		logo.dot();
		expect(filled).to.deep.equal(["blue", "red"]);
	});
});

describe("LogoCanvas - resize", function () {
	it("keeps the drawing and the turtle centred", function () {
		const { logo, canvas, ctx, turtle } = createLogoCanvas();
		logo.pu();
		logo.moveTo(10, -20);
		logo.resize(801.6, 601);
		expect([canvas.width, canvas.height]).to.deep.equal([800, 600]);
		expect(ctx.restored).to.deep.equal(["drawing", 150, 60]);
		expect([turtle.left, turtle.top]).to.deep.equal([410, 280]);
		expect([logo.getX(), logo.getY()]).to.deep.equal([10, -20]);
	});

	it("keeps the pen", function () {
		const { logo, ctx } = createLogoCanvas();
		logo.setLineWidth(3);
		logo.setLineColor("red");
		logo.eraser();
		logo.resize(800, 600);
		expect(ctx).to.include({ lineWidth: 3, strokeStyle: "red" });
		expect(ctx.globalCompositeOperation).to.equal("destination-out");
	});

	it("does nothing while the canvas is hidden or when the size is the same", function () {
		const { logo, canvas, ctx } = createLogoCanvas();
		logo.resize(0, 0);
		logo.resize(500.5, 480);
		expect([canvas.width, canvas.height]).to.deep.equal([500, 480]);
		expect(ctx).to.not.have.property("restored");
	});
});
