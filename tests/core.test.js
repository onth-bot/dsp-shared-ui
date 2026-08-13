const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadCore() {
  const document = {
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => ({
      setAttribute() {},
      appendChild() {},
      style: {},
      classList: { add() {} }
    }),
    head: { appendChild() {} },
    body: { appendChild() {} }
  };
  const context = { document, console, setTimeout, clearTimeout };
  context.window = context;
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "dsp-ui-core.js"), "utf8"), context);
  return context.DSP_UI;
}

test("exports the versioned public API", () => {
  const ui = loadCore();
  assert.equal(ui.version, "3.0.0");
  for (const name of ["injectTheme", "configure", "toast", "createPanel", "openModal", "setBusy", "ring"]) {
    assert.equal(typeof ui[name], "function", name);
  }
});

test("escapes unsafe HTML characters", () => {
  const ui = loadCore();
  assert.equal(ui.esc('<a title="x">&'), "&lt;a title=&quot;x&quot;&gt;&amp;");
});

test("formats common operations values", () => {
  const ui = loadCore();
  assert.equal(ui.num("1,234.5"), 1234.5);
  assert.equal(ui.fmtPct(0.986, 1), "98.6%");
  assert.equal(ui.fmtDuration(7380), "2h 3m");
});

test("builds a bounded and escaped score ring", () => {
  const ui = loadCore();
  const html = ui.ring({ score: 120, label: "<Score>" });
  assert.match(html, /&lt;Score&gt;/);
  assert.match(html, /120\.00/);
  assert.doesNotMatch(html, /<Score>/);
});
