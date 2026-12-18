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
  "Albert Robinson", 'name="Name"', 'name="Phone"', 'name="Suburb"',
  'name="Service needed"', 'name="Details"',
  "Termite damage repair", "Structural or carpentry repair", "Plastering or ceiling repair",
  "Kitchen, bathroom or laundry repair", "Insurance or storm related repair", "General repair or renovation",
  "Do you treat live termites?", "What kind of termite damage can be repaired?",
  "Can you help with related renovation work?", "How do I get a quote?",
  "licensed chemical technician",
  "Termite damage restoration", "Structural and carpentry repairs", "Plastering, walls and ceilings",
  "Kitchen, bathroom and laundry repairs", "Insurance and storm related repairs",
];
for (const token of required) assert.ok(html.includes(token), `missing: ${token}`);
assert.ok(!html.includes("Fraunces"), "Fraunces still present");
assert.ok(!html.includes("box-shadow"), "card shadow still present");
assert.ok(!html.includes("—"), "em dash present in copy");
assert.ok(!html.includes("Albert Hill"), "wrong owner name present");
assert.ok(!html.includes('name="Email"'), "Email form field still present");
for (const removedQuestion of [
  "Do I need an inspection before getting a quote?",
  "Can you repair structural damage?",
  "Which areas do you service?",
]) assert.ok(!html.includes(removedQuestion), `unapproved FAQ question: ${removedQuestion}`);
const order = ["hero", "work", "what-we-do", "next-steps", "about", "areas", "faq", "contact"];
let at = -1;
for (const id of order) {
  const next = html.indexOf(`id="${id}"`);
  assert.ok(next > at, `section out of order: ${id}`);
  at = next;
}

console.log("ok");
