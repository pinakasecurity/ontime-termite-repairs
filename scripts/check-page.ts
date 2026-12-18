import assert from "node:assert";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

const required = [
  "--paper: #f4f0e8", "--ink: #141614", "--accent: #b4471f", "--hairline: #d5cfc4",
  "Barlow Condensed", "Inter", "-apple-system",
  "Logo-A.png", "albert.jpg", "44-DSC_0264-451x316.jpg",
  "original_1024163458-451x316.jpg", "35-IMG_3430-451x316.jpg",
  "original_719818573-451x316.jpg", "47-DSC_0426-451x316.jpg",
  "original_119843548-451x316.jpg",
  "tel:+61417750663", "mailto:albert@ontimeconstructions.com.au",
  "511959", "21 089 540 301", "0417 750 663",
  "<details>", "<summary>", 'href="#work"', 'href="#contact"',
];
for (const token of required) assert.ok(html.includes(token), `missing: ${token}`);
assert.ok(!html.includes("Fraunces"), "Fraunces still present");
assert.ok(!html.includes("box-shadow"), "card shadow still present");
assert.ok(!html.includes("—"), "em dash present in copy");
const order = ["hero", "work", "what-we-do", "next-steps", "about", "areas", "faq", "contact"];
let at = -1;
for (const id of order) {
  const next = html.indexOf(`id="${id}"`);
  assert.ok(next > at, `section out of order: ${id}`);
  at = next;
}

console.log("ok");
