import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
const rows = JSON.parse(readFileSync(inputDir + "/" + inputName, "utf8"));

const columnSet = Object.create(null);
const flatRows = [];

function quote(field) {
  if (
    field.indexOf(",") === -1 &&
    field.indexOf('"') === -1 &&
    field.indexOf("\n") === -1 &&
    field.indexOf("\r") === -1
  ) {
    return field;
  }
  return '"' + field.replace(/"/g, '""') + '"';
}

function walk(object, prefix, flat) {
  for (const key in object) {
    const value = object[key];
    const name = prefix === "" ? key : prefix + "." + key;
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      walk(value, name, flat);
    } else {
      columnSet[name] = 1;
      if (value === null) {
        flat[name] = "";
      } else if (typeof value === "string") {
        flat[name] = quote(value);
      } else if (typeof value === "object") {
        flat[name] = quote(JSON.stringify(value));
      } else {
        flat[name] = String(value);
      }
    }
  }
}

for (let i = 0; i < rows.length; i++) {
  const flat = Object.create(null);
  walk(rows[i], "", flat);
  flatRows.push(flat);
}

const columns = Object.keys(columnSet).sort();
const columnIndex = Object.create(null);
for (let i = 0; i < columns.length; i++) {
  columnIndex[columns[i]] = i;
}

const parts = [columns.map(quote).join(",") + "\n"];
const cells = new Array(columns.length);
for (let i = 0; i < flatRows.length; i++) {
  cells.fill("");
  const flat = flatRows[i];
  for (const name in flat) {
    cells[columnIndex[name]] = flat[name];
  }
  parts.push(cells.join(",") + "\n");
}

const outputName = inputName.slice(0, -3) + ".out";
writeFileSync(outputDir + "/" + outputName, parts.join(""));
