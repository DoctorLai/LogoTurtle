const { writeFileSync } = require("node:fs");
const { LogoParser } = require("logoturtle");

const program = "rt 162 repeat 5 [fd 160 rt 144]";
let x = 100;
let y = 15;
let heading = 0;
const points = [[x, y]];

const turtle = {
	getX: () => x,
	getY: () => y,
	getAngle: () => heading,
	rt(degrees) {
		heading = (heading + degrees) % 360;
	},
	fd(distance) {
		// The turtle starts facing up, but SVG's y axis points down.
		const radians = (heading * Math.PI) / 180;
		x += distance * Math.sin(radians);
		y -= distance * Math.cos(radians);
		points.push([x.toFixed(2), y.toFixed(2)]);
	},
};

const parser = new LogoParser(turtle);
if (!parser.run(program, 0, program.length)) {
	throw new Error(parser.getErr());
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg"
     width="400" height="370" viewBox="0 0 200 185">
  <title>Five-pointed star drawn with LogoTurtle</title>
  <polyline points="${points.join(" ")}" fill="none" stroke="#0072B2"
            stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;
writeFileSync("star.svg", svg);
console.log("Open star.svg to see the drawing.");
