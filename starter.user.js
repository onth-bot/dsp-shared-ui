// ==UserScript==
// @name         DSP UI Starter
// @namespace    https://github.com/onth-bot/dsp-shared-ui
// @version      1.0.0
// @description  Minimal starter for a consistent ONTH Tampermonkey panel.
// @match        https://example.com/*
// @require      https://cdn.jsdelivr.net/gh/onth-bot/dsp-shared-ui@main/dsp-ui-core.js
// @grant        none
// ==/UserScript==

(function () {
  "use strict";

  DSP_UI.injectTheme();

  const panel = DSP_UI.createPanel({
    width: "380px",
    draggable: true,
    handle: ".dsp-panel-handle",
    html: `
      <div class="dsp-panel-handle dsp-toolbar">
        <div>
          <h2 class="dsp-title">DSP TOOL</h2>
          <div class="dsp-muted"><span class="dsp-status-dot ready" style="display:inline-block;margin-right:6px"></span>READY</div>
        </div>
        <span class="dsp-spacer"></span>
        <button class="dsp-icon-btn dsp-close" type="button" aria-label="Close panel">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
      <hr class="dsp-divider" style="margin:14px 0">
      <div class="dsp-stack">
        <label class="dsp-field">
          <span class="dsp-label">Driver</span>
          <input class="dsp-input" placeholder="Search by name" autocomplete="off">
        </label>
        <label class="dsp-field">
          <span class="dsp-label">Action</span>
          <select class="dsp-select">
            <option>Review performance</option>
            <option>Open route</option>
          </select>
        </label>
        <button class="dsp-btn primary dsp-run" type="button">Run tool</button>
      </div>`
  });

  panel.querySelector(".dsp-close").addEventListener("click", () => panel.remove());
  panel.querySelector(".dsp-run").addEventListener("click", async event => {
    DSP_UI.setBusy(event.currentTarget, true);
    try {
      // Replace with the userscript's real work.
      await new Promise(resolve => setTimeout(resolve, 700));
      DSP_UI.toast("Tool completed successfully.", "success");
    } catch (error) {
      console.error(error);
      DSP_UI.toast("The tool could not finish.", "danger");
    } finally {
      DSP_UI.setBusy(event.currentTarget, false);
    }
  });
})();
