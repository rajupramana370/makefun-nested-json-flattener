# Nested JSON Flattener to Dotted CSV

[![make.fun competition](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/rajupramana370/makefun-nested-json-flattener/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/rajupramana370/makefun-nested-json-flattener/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

A fast Node.js program that flattens a JSON array of nested objects into a
deterministic CSV table: nested plain objects become dotted column names,
arrays stay as compact JSON strings, null and missing fields become empty
cells, columns are sorted in JavaScript's default string order, and fields
are quoted only when they contain a comma, a double quote, or a line break.

## Run it

With Node.js 22 or later, put one `<id>.in` JSON file in the input directory
and run:

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```

It writes `<id>.out` in the output directory. Without those variables it
reads `/input` and writes `/output`, as the make.fun grader mounts them.

---

Built for [make.fun](https://make.fun/?ref=raju-pramana).
