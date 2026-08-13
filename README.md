# DSP Shared UI

A professional, reusable interface system for ONTH Tampermonkey scripts and internal tools. One dependency provides the design tokens, responsive components, accessibility defaults, and small JavaScript helpers needed to make separate tools feel like one product.

[Open the live component preview](https://onth-bot.github.io/dsp-shared-ui/preview.html)

## Add it to a Tampermonkey script

Add the shared core to the userscript metadata:

```js
// @require https://cdn.jsdelivr.net/gh/onth-bot/dsp-shared-ui@main/dsp-ui-core.js
```

Then initialize it before rendering your interface:

```js
DSP_UI.injectTheme();

const panel = DSP_UI.createPanel({
  width: "380px",
  draggable: true,
  handle: ".dsp-panel-handle",
  html: `
    <div class="dsp-panel-handle dsp-toolbar">
      <div>
        <h2 class="dsp-title">Route scanner</h2>
        <div class="dsp-muted">READY TO RUN</div>
      </div>
    </div>
    <div class="dsp-stack" style="margin-top:14px">
      <label class="dsp-field">
        <span class="dsp-label">Station</span>
        <select class="dsp-select"><option>DSJ5</option></select>
      </label>
      <button class="dsp-btn primary" type="button">Scan routes</button>
    </div>`
});
```

`starter.user.js` is a complete installable example.

## Core rules

- Add `dsp-reset dsp-font` to the root of a custom interface. The reset stays scoped and will not restyle the host website.
- The core owns colors, typography, surfaces, controls, interaction states, and animations.
- Each userscript owns its purpose-specific layout, dimensions, data, and business logic.
- Use blue for interaction and focus. Use green, amber, and red only for status or metric meaning.
- Prefer semantic HTML and visible labels. The supplied controls include keyboard focus and reduced-motion support.

## Component reference

| Need | Classes or helper |
| --- | --- |
| Floating tool | `.dsp-panel`, `.dsp-panel-fixed`, `DSP_UI.createPanel()` |
| Cards and metrics | `.dsp-card`, `.dsp-stat`, `.dsp-record-item`, `.dsp-metric-list` |
| Actions | `.dsp-btn`, `.primary`, `.success`, `.danger`, `.ghost`, `.dsp-icon-btn` |
| Forms | `.dsp-field`, `.dsp-label`, `.dsp-input`, `.dsp-select`, `.dsp-textarea`, `.dsp-switch` |
| Navigation | `.dsp-tabs`, `.dsp-tab`, `.dsp-toolbar` |
| Feedback | `.dsp-alert`, `.dsp-chip`, `.dsp-progress-track`, `DSP_UI.toast()` |
| Data | `.dsp-table-wrap`, `.dsp-table`, `.dsp-leaderboard`, `DSP_UI.ring()` |
| Empty content | `.dsp-empty`, `.dsp-empty-icon`, `.dsp-empty-title` |
| Dialogs | `DSP_UI.openModal()` |
| Loading | `DSP_UI.setBusy(button, true)` |
| Layout | `.dsp-row`, `.dsp-stack`, `.dsp-grid-2`, `.dsp-grid-3`, `.dsp-spacer` |

The full visual catalog and working interaction examples are in `preview.html`.

## Customize without forking

Configure tokens or DSP profile values before creating the UI:

```js
DSP_UI.configure({
  theme: {
    interactive: "#7c9cff",
    interactiveRgb: "124, 156, 255"
  },
  dsp: {
    shortCode: "DSJ5",
    internalLabel: "INTERNAL USE ONLY"
  }
});

DSP_UI.injectTheme();
```

Existing `.dsp-*` classes and the legacy `injectDSPTheme()` alias remain supported.

## JavaScript helpers

```js
DSP_UI.esc(value);               // HTML-safe text
DSP_UI.num(value);               // numeric parsing
DSP_UI.fmt(value, decimals);     // display number
DSP_UI.fmtPct(value, decimals);  // 0.98 → 98.00%
DSP_UI.fmtDate(value, options);
DSP_UI.fmtDuration(seconds);
DSP_UI.ring({ score: 96.8 });
DSP_UI.toast("Saved", "success");
DSP_UI.setBusy(button, true);
const dialog = DSP_UI.openModal({ title: "Review", body: "..." });
dialog.close();
```

Strings passed as `html`, modal `body`, or modal `footer` are treated as trusted markup. Escape external or user-provided values with `DSP_UI.esc()` before interpolation.

## Development

```bash
npm test
```

Open `preview.html` locally to review desktop and mobile layouts. Releases should be tagged so production scripts can pin a version instead of following `main`.
