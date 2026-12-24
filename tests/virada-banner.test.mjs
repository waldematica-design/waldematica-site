import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const ts = require("typescript");
function load(path, imports = {}) {
  const source = readFileSync(new URL("../" + path, import.meta.url), "utf8");
  const result = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } });
  const mod = { exports: {} };
  new Function("require", "module", "exports", result.outputText)(name => {
    if (name in imports) return imports[name];
    throw new Error("Unexpected import: " + name);
  }, mod, mod.exports);
  return mod.exports;
}
const campaign = load("src/app/extensivo-2027/campaign.ts");
const originalNow = Date.now;
let server = true, captured;
const jsx = (type, props) => ({ type, props });
const component = load("src/app/components/virada-banner.tsx", {
  react: { useSyncExternalStore(subscribe, snapshot, serverSnapshot) { captured = { subscribe, snapshot, serverSnapshot }; return server ? serverSnapshot() : snapshot(); } },
  "react/jsx-runtime": { jsx, jsxs: jsx },
  "next/link": "Link",
  "./virada-banner.module.css": {},
  "../extensivo-2027/campaign": campaign,
}).default;
try {
  Date.now = () => campaign.CAMPAIGN.endsAt - 1;
  assert.equal(component({}), null, "SSR estático sem banner");
  server = false;
  assert.equal(component({}).type, "aside");
  const inline = component({ variant: "inline" });
  assert.equal(inline.props.href, "/extensivo-2027");
  assert.equal(inline.props.prefetch, false);
  const strip = component({}).props.children;
  assert.equal(strip.props.href, "/extensivo-2027");
  for (const banner of [strip, inline]) {
    assert.match(JSON.stringify(banner), /"type":"s","props":\{[^}]*459,00/);
    assert.match(JSON.stringify(banner), /367,20/);
  }
  const events = [], timers = [];
  globalThis.window = { setTimeout(fn, ms) { timers.push(["timeout", fn, ms]); return 1; }, setInterval(fn, ms) { timers.push(["interval", fn, ms]); return 2; }, clearTimeout(id) { events.push(["clearTimeout", id]); }, clearInterval(id) { events.push(["clearInterval", id]); }, addEventListener(type) { events.push(["add", type]); }, removeEventListener(type) { events.push(["remove", type]); } };
  globalThis.document = { addEventListener(type) { events.push(["add", type]); }, removeEventListener(type) { events.push(["remove", type]); } };
  let notifications = 0;
  const cleanup = captured.subscribe(() => { notifications++; });
  assert.equal(timers[0][2], 1);
  Date.now = () => campaign.CAMPAIGN.endsAt;
  timers[0][1]();
  assert.equal(notifications, 1);
  assert.equal(captured.snapshot(), false);
  assert.equal(component({}), null);
  assert.equal(component({ variant: "inline" }), null);
  cleanup();
  assert.deepEqual(events, [["add", "pageshow"], ["add", "visibilitychange"], ["clearTimeout", 1], ["clearInterval", 2], ["remove", "pageshow"], ["remove", "visibilitychange"]]);
} finally { Date.now = originalNow; delete globalThis.window; delete globalThis.document; }
console.log("Virada banner: visibilidade, CTA, prazo, atualização e limpeza aprovados.");
