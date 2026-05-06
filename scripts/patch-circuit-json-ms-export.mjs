import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const root = process.cwd()
const jsPath = join(root, "node_modules/circuit-json/dist/index.mjs")
const dtsPath = join(root, "node_modules/circuit-json/dist/index.d.mts")

function patchFile(path, patches) {
  if (!existsSync(path)) return

  let content = readFileSync(path, "utf8")
  let changed = false

  for (const [needle, replacement] of patches) {
    if (content.includes(replacement)) continue
    if (!content.includes(needle)) continue
    content = content.replace(needle, replacement)
    changed = true
  }

  if (changed) writeFileSync(path, content)
}

patchFile(jsPath, [
  [
    "var time = z.string().or(z.number()).transform((v) => parseAndConvertSiUnit(v).value);",
    "var time = z.string().or(z.number()).transform((v) => parseAndConvertSiUnit(v).value);\nvar ms = time;",
  ],
  ["  time,\n  visible_layer,", "  time,\n  ms,\n  visible_layer,"],
])

patchFile(dtsPath, [
  [
    "declare const time: z.ZodEffects<z.ZodUnion<[z.ZodString, z.ZodNumber]>, number, string | number>;",
    "declare const time: z.ZodEffects<z.ZodUnion<[z.ZodString, z.ZodNumber]>, number, string | number>;\ndeclare const ms: typeof time;",
  ],
  ["time, visible_layer,", "time, ms, visible_layer,"],
])
