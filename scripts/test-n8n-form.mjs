// Checks your n8n form without sending a real product.
// Usage (from the project folder):   N8N_FORM_URL="http://localhost:5678/form/<your-path>" node scripts/test-n8n-form.mjs
// Add --send to also submit a small test product (this runs the workflow and uses AI credit).
const url = process.env.N8N_FORM_URL;
if (!url) { console.error("Set N8N_FORM_URL first (see the usage line at the top of this file)."); process.exit(1); }

const expected = ["Product name","Description","Specs","Language","Product link","Target country","Sales channel","Selling price","Advertising budget","Photo"];

const page = await fetch(url);
console.log("GET form page ->", page.status);
const html = await page.text();
const inputs = [...html.matchAll(/<(?:input|textarea|select)\b[^>]*>/gi)]
  .map((m) => ({ name: /name="([^"]*)"/.exec(m[0])?.[1], type: /type="([^"]*)"/.exec(m[0])?.[1] ?? "" }))
  .filter((i) => i.name);
const labels = [...html.matchAll(/<label[^>]*for="([^"]*)"[^>]*>([\s\S]*?)<\/label>/gi)]
  .map((m) => ({ for: m[1], text: m[2].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() }));
console.log("\nInputs found on the form (name / type / label):");
for (const i of inputs) console.log(" ", i.name, "/", i.type || "text", "/", labels.find((l) => l.for === i.name)?.text ?? "(no label found)");
console.log("\nWhat Startilo expects, in order: " + expected.map((e, n) => `field-${n}=${e}`).join(", "));
console.log("If the names above differ, tell Claude exactly what was printed.");

if (process.argv.includes("--send")) {
  // 1x1 transparent PNG
  const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==", "base64");
  const body = new FormData();
  body.set("field-0", "Test product");
  body.set("field-3", "fr");
  body.set("field-9", new Blob([png], { type: "image/png" }), "test.png");
  const res = await fetch(url, { method: "POST", body });
  console.log("\nPOST test product ->", res.status, "(check n8n Executions to see what arrived; the run will have no owner)");
}
