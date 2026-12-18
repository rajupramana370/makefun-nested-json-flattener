import { closeSync, openSync, readdirSync, readFileSync, writeSync } from "node:fs";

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

function walk(object, prefix, names, values) {
  for (const key in object) {
    const value = object[key];
    const name = prefix === "" ? key : prefix + "." + key;
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      walk(value, name, names, values);
    } else {
      columnSet[name] = 1;
      names.push(name);
      if (value === null) {
        values.push("");
      } else if (typeof value === "string") {
        values.push(quote(value));
      } else if (typeof value === "object") {
        values.push(quote(JSON.stringify(value)));
      } else {
        values.push(String(value));
      }
    }
  }
}

for (let i = 0; i < rows.length; i++) {
  const names = [];
  const values = [];
  walk(rows[i], "", names, values);
  flatRows.push(names, values);
}

const columns = Object.keys(columnSet).sort();
const columnIndex = Object.create(null);
for (let i = 0; i < columns.length; i++) {
  columnIndex[columns[i]] = i;
}

const outputName = inputName.slice(0, -3) + ".out";
const fd = openSync(outputDir + "/" + outputName, "w");
writeSync(fd, columns.map(quote).join(",") + "\n");
const cells = new Array(columns.length);
for (let i = 0; i < flatRows.length; i += 2) {
  cells.fill("");
  const names = flatRows[i];
  const values = flatRows[i + 1];
  for (let j = 0; j < names.length; j++) {
    cells[columnIndex[names[j]]] = values[j];
  }
  writeSync(fd, cells.join(",") + "\n");
}
closeSync(fd);
