/* ============================================================
   ONTH / DSP SHARED UI CORE  —  v3.0.0
   ============================================================
   USAGE
   ─────
   HTML page:
     <link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Bebas+Neue&display=swap" rel="stylesheet">
     <script src="https://cdn.jsdelivr.net/gh/onth-bot/dsp-shared-ui@main/dsp-ui-core.js"></script>

   Tampermonkey:
     // @require https://cdn.jsdelivr.net/gh/onth-bot/dsp-shared-ui@main/dsp-ui-core.js

   DESIGN PHILOSOPHY
   ─────────────────
   The core owns:  tokens, component appearance, animations, JS utilities
   Each script owns: widths, grid columns, breakpoints, padding, layout

   COMPONENTS (CSS classes)
   ────────────────────────
   Page       .dsp-page-bg
   Hero       .dsp-hero  .dsp-hero-badge  .dsp-hero-title  .dsp-hero-title-accent
              .dsp-hero-sub  .dsp-hero-meta
   Section    .dsp-section-header  .dsp-section-icon  .dsp-section-title-wrap
              .dsp-section-eyebrow  .dsp-section-title  .dsp-section-line
              .dsp-section-label  (text+rule variant)
   Cards      .dsp-card  .dsp-card-title  .dsp-card-icon
              .dsp-panel  .dsp-panel-fixed
   Records    .dsp-record-item  .dsp-record-label  .dsp-record-val
              .dsp-record-name  .dsp-record-date
              .dsp-record-podium  .dsp-podium-row  .dsp-podium-rank
              .dsp-podium-name  .dsp-podium-val
   Leaderboard .dsp-leaderboard  .dsp-rank-cell  .dsp-rank-num
               .dsp-rank-num.gold/.silver/.bronze  .dsp-driver-name
               .dsp-stat-tag
   Score Ring  .dsp-ring-wrap  .dsp-ring-track  .dsp-ring-fill
               .dsp-ring-center  .dsp-ring-score  .dsp-ring-label
   Metric List .dsp-metric-list  .dsp-metric-row  .dsp-metric-name
               .dsp-metric-name .sub  .dsp-metric-chip
               .dsp-metric-chip.green/.amber/.red/.neutral
   Status      .dsp-status-dot  .ready/.running/.warning/.error
   Progress    .dsp-progress-wrap  .dsp-progress-track  .dsp-progress-fill
               .dsp-progress-fill.active  (shimmer)
   Log         .dsp-log  .dsp-log-entry  .dsp-log-time  .dsp-log-msg
               .dsp-log-msg.success/.warning/.error
   Typography  .dsp-title  .dsp-subtitle  .dsp-muted
               .dsp-font  .dsp-font-display  .dsp-font-mono
   Badge       .dsp-badge
   Button      .dsp-btn  .dsp-btn.primary/.danger/.success/.ghost
               .dsp-icon-btn  .dsp-btn-group
   Input       .dsp-field  .dsp-label  .dsp-help
               .dsp-input  .dsp-select  .dsp-textarea  .dsp-switch
   Chip        .dsp-chip  .dsp-chip.good/.warn/.bad
   Alert       .dsp-alert  .dsp-alert.good/.warning/.danger
   Tabs        .dsp-tabs  .dsp-tab
   Stats       .dsp-stat  .dsp-stat-label  .dsp-stat-value
   Empty       .dsp-empty  .dsp-empty-icon  .dsp-empty-title
   Table       .dsp-table-wrap  .dsp-table
   Layout      .dsp-toolbar  .dsp-spacer  .dsp-divider
               .dsp-row  .dsp-stack  .dsp-grid-2/.dsp-grid-3
   Reveal      .dsp-reveal  → .dsp-reveal.visible
   Footer      .dsp-footer  .dsp-footer-logo
   Toast       (JS only — DSP_UI.toast)

   JS UTILITIES
   ────────────
   DSP_UI.injectTheme()          Inject CSS vars + all component classes
   DSP_UI.configure(opts)        Override theme/profile before rendering
   DSP_UI.syncThemeColor()       Sync <meta name="theme-color"> to --bg
   DSP_UI.toast(msg, type)       Bottom-right toast (type: success/warning/danger)
   DSP_UI.createPanel(opts)      Build a fixed .dsp-panel (draggable optional)
   DSP_UI.openModal(opts)        Accessible modal; returns { element, close }
   DSP_UI.setBusy(btn, state)    Toggle loading state on a button
   DSP_UI.makeDraggable(box, h)  Make any element draggable by handle
   DSP_UI.scrollReveal(sel)      IntersectionObserver for .dsp-reveal elements
   DSP_UI.ring(score, size)      Build SVG score ring HTML string
   DSP_UI.esc(str)               HTML-escape a string
   DSP_UI.num(val)               Parse float, fallback 0
   DSP_UI.fmt(val, dec)          Format number, '--' if falsy
   DSP_UI.fmtPct(val)            Format as percentage (handles 0–1 or 0–100)
   DSP_UI.fmtDate(str, opts)     Format date string via toLocaleDateString
   DSP_UI.fmtDuration(sec)       Seconds → "Xh Ym"
   ============================================================ */

(function () {
  "use strict";

  if (window.DSP_UI_CORE_LOADED) return;
  window.DSP_UI_CORE_LOADED = true;

  window.DSP_UI = window.DSP_UI || {};
  DSP_UI.version = "3.0.0";

  /* ══════════════════════════════════════════════════════════
     DSP PROFILE
     Keep all DSP-specific names, links, and data endpoints here.
     Universal pages can read this through DSP_UI.dsp.
     ══════════════════════════════════════════════════════════ */

  DSP_UI.dsp = Object.assign({
    shortCode:       "DSJ5",
    name:            "On The Level Logistics",
    brandHtml:       "On The <span>Level</span>",
    footerBrandHtml: "On The <span>Level</span> Logistics",
    location:        "825 N Clovis Ave",
    city:            "Fresno, CA",
    apiUrl:          "https://script.google.com/macros/s/AKfycbxb9ZQAxdZ9JeDi60V4Qwkhdn4gj3DTKzbabDfSH-0wUUcEKSIR3m_liDjErk4qf-X59Q/exec",
    dashboardUrl:    "https://onth-bot.github.io/onth-dashboard/",
    gamePlanUrl:     "https://onth-bot.github.io/gameplan/",
    internalLabel:   "ONTH INTERNAL USE ONLY"
  }, DSP_UI.dsp || {});

  /* ══════════════════════════════════════════════════════════
     THEME TOKENS
     ══════════════════════════════════════════════════════════ */

  DSP_UI.theme = {
    /* Brand / Accent */
    accent:          "#c9ced6",
    accent2:         "#929aa5",
    accentDim:       "#838d99",
    accentRgb:       "201, 206, 214",
    interactive:     "#60a5fa",
    interactiveRgb:  "96, 165, 250",

    /* Page / Surfaces */
    bg:              "#090d12",
    surface:         "#111821",
    surface2:        "#17212c",
    surfaceRaised:   "#1d2935",
    card:            "#101720",

    /* Text */
    text:            "#f5f7f9",
    textSoft:        "#d9dde3",
    textMuted:       "#b2bac4",
    textDim:         "#838d99",
    textSecondary:   "#b2bac4",

    /* Borders / Shape */
    border:          "rgba(210, 225, 240, .13)",
    borderStrong:    "rgba(210, 225, 240, .25)",
    borderSoft:      "rgba(210, 225, 240, .13)",
    rowBorder:       "rgba(210, 225, 240, .13)",
    rowBorderSoft:   "rgba(210, 225, 240, .09)",
    radiusSm:        "6px",
    radiusMd:        "8px",
    radiusLg:        "12px",

    /* Shadows */
    shadow:          "0 18px 44px rgba(0,0,0,.34)",
    shadowCard:      "0 12px 32px rgba(0,0,0,.20)",
    shadowHover:     "0 16px 38px rgba(0,0,0,.28)",

    /* Status */
    success:         "#78dfb0",
    successRgb:      "120, 223, 176",
    warning:         "#f2c56d",
    warningRgb:      "242, 197, 109",
    danger:          "#ff8791",
    dangerRgb:       "255, 135, 145",

    /* Medal */
    medalGold:       "#f2c56d",
    medalSilver:     "#c9ced6",
    medalBronze:     "#d29a72",

    /* Fonts */
    fontBody:        "'Barlow', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    fontDisplay:     "'Bebas Neue', Impact, sans-serif",
    fontMono:        "'Barlow', system-ui, sans-serif"
  };

  /**
   * Configure the shared profile or visual tokens.
   * Call before injectTheme(). When called afterwards, the stylesheet is
   * rebuilt so existing components pick up the new values immediately.
   * @param {{theme?: object, dsp?: object}} options
   */
  DSP_UI.configure = function (options) {
    options = options || {};
    if (options.theme) Object.assign(DSP_UI.theme, options.theme);
    if (options.dsp) Object.assign(DSP_UI.dsp, options.dsp);

    const current = document.getElementById("dsp-ui-core-theme");
    if (current) {
      current.remove();
      DSP_UI.injectTheme();
    }
    return DSP_UI;
  };

  /* ══════════════════════════════════════════════════════════
     INJECT THEME  —  CSS vars + all component classes
     ══════════════════════════════════════════════════════════ */

  DSP_UI.injectTheme = function () {
    if (document.getElementById("dsp-ui-core-theme")) return;

    const t = DSP_UI.theme;
    const style = document.createElement("style");
    style.id = "dsp-ui-core-theme";

    style.textContent = `
@import url('https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Bebas+Neue&display=swap');

/* ── CUSTOM PROPERTIES ──────────────────────────────────────────────── */
:root {
  color-scheme: dark;
  --font-body:            ${t.fontBody};
  --font-display:         ${t.fontDisplay};
  --font-data:            ${t.fontMono};
  /* Brand */
  --accent:              ${t.accent};
  --accent-2:            ${t.accent2};
  --accent-dim:          ${t.accentDim};
  --accent-rgb:          ${t.accentRgb};
  --interactive:         ${t.interactive};
  --interactive-rgb:     ${t.interactiveRgb};

  /* Surfaces */
  --bg:                  ${t.bg};
  --surface:             ${t.surface};
  --surface-2:           ${t.surface2};
  --surface-raised:      ${t.surfaceRaised};
  --panel:               ${t.card};
  --card-surface:        ${t.card};
  --card-soft:           rgba(16,23,32,.96);
  --card-shine-top:      rgba(255,255,255,.04);
  --card-shine-bottom:   rgba(255,255,255,.015);
  --liquid-highlight:    rgba(255,255,255,.05);
  --liquid-shadow:       rgba(0,0,0,.34);

  /* Text */
  --text:                ${t.text};
  --text-soft:           ${t.textSoft};
  --text-muted:          ${t.textMuted};
  --text-dim:            ${t.textDim};
  --text-secondary:      ${t.textSecondary};

  /* Borders */
  --border-main:         ${t.border};
  --border-strong:       ${t.borderStrong};
  --border-soft:         ${t.borderSoft};
  --row-border:          ${t.rowBorder};
  --row-border-soft:     ${t.rowBorderSoft};

  /* Shape */
  --radius-sm:           ${t.radiusSm};
  --radius-md:           ${t.radiusMd};
  --radius-lg:           ${t.radiusLg};

  /* Shadows */
  --shadow-lg:           ${t.shadow};
  --shadow-card:         ${t.shadowCard};
  --shadow-hover:        ${t.shadowHover};

  /* Status */
  --success:             ${t.success};
  --success-rgb:         ${t.successRgb};
  --warning:             ${t.warning};
  --warning-rgb:         ${t.warningRgb};
  --danger:              ${t.danger};
  --danger-rgb:          ${t.dangerRgb};

  /* Medals */
  --medal-gold:          ${t.medalGold};
  --medal-silver:        ${t.medalSilver};
  --medal-bronze:        ${t.medalBronze};

  /* Table */
  --table-number:        ${t.textMuted};

  /* Hero effects */
  --hero-glow:           rgba(var(--interactive-rgb),.085);
  --hero-glow-soft:      rgba(var(--interactive-rgb),.055);
  --grid-line:           rgba(var(--interactive-rgb),.025);
  --title-shadow:        0 16px 40px rgba(0,0,0,.35);

  /* Derived accent */
  --accent-bg:           rgba(var(--accent-rgb),.07);
  --accent-bg-strong:    rgba(var(--accent-rgb),.14);
  --accent-bg-hover:     rgba(var(--accent-rgb),.045);
  --accent-bd:           rgba(var(--accent-rgb),.20);
  --accent-bd-strong:    rgba(var(--accent-rgb),.36);
  --accent-glow:         rgba(var(--accent-rgb),.22);
  --accent-glow-soft:    rgba(var(--accent-rgb),.16);
  --accent-glow-strong:  rgba(var(--accent-rgb),.36);
  --accent-ring:         rgba(var(--accent-rgb),.025);
  --interactive-bg:      rgba(var(--interactive-rgb),.055);
  --interactive-soft:    rgba(var(--interactive-rgb),.14);
  --interactive-bd:      rgba(var(--interactive-rgb),.32);
  --interactive-focus:   0 0 0 3px rgba(var(--interactive-rgb),.18);

  /* Derived status */
  --success-bg:          rgba(var(--success-rgb),.10);
  --success-bd:          rgba(var(--success-rgb),.28);
  --warning-bg:          rgba(var(--warning-rgb),.10);
  --warning-bd:          rgba(var(--warning-rgb),.28);
  --danger-bg:           rgba(var(--danger-rgb),.10);
  --danger-bd:           rgba(var(--danger-rgb),.28);

  /* Page background */
  --page-bg:
    radial-gradient(circle at 10% -12%, rgba(var(--interactive-rgb),.085), transparent 34rem),
    radial-gradient(circle at 92% 4%, rgba(73,119,177,.055), transparent 32rem),
    var(--bg);

  /* ── Backward-compatible aliases ──────────────────────── */
  --black:      var(--bg);
  --dark:       var(--surface);
  --card:       var(--card-surface);
  --card2:      var(--surface-2);
  --border:     var(--border-main);
  --soft-border:var(--border-soft);
  --line:       var(--border-main);
  --line-strong:var(--border-strong);
  --shadow:     var(--shadow-lg);
  --radius:     var(--radius-md);

  --gold:       var(--accent);
  --gold2:      var(--accent-2);
  --gold-dim:   var(--accent-dim);
  --gold-bg:    var(--accent-bg);
  --gold-bd:    var(--accent-bd);
  --accent-strong: var(--text-soft);
  --accent-soft:   var(--accent-bg);

  --white:      var(--text);
  --muted:      var(--text-muted);
  --dim:        var(--text-dim);

  --green:      var(--success);
  --green-bg:   var(--success-bg);
  --green-bd:   var(--success-bd);
  --amber:      var(--warning);
  --warn:       var(--warning);
  --amber-bg:   var(--warning-bg);
  --amber-bd:   var(--warning-bd);
  --red:        var(--danger);
  --red-bg:     var(--danger-bg);
  --red-bd:     var(--danger-bd);
}

/* ── ANIMATIONS ─────────────────────────────────────────────────────── */
@keyframes dsp-fadeUp      { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:none; } }
@keyframes dsp-nameReveal  { from { opacity:0; transform:translateX(-12px); } to { opacity:1; transform:none; } }
@keyframes dsp-pulse       { 0%,100% { opacity:1; } 50% { opacity:.45; } }
@keyframes dsp-shimmer     { 0% { transform:translateX(-100%); } 100% { transform:translateX(100%); } }
@keyframes dsp-panelIn     { from { opacity:0; transform:translateY(-10px) scale(.98); } to { opacity:1; transform:translateY(0) scale(1); } }
@keyframes dsp-liquidSheen { 0% { transform:translateX(-160%) rotate(12deg); } 100% { transform:translateX(160%) rotate(12deg); } }
@keyframes dsp-spin        { to { transform:rotate(360deg); } }

/* ── GLOBAL RESET (scoped) ──────────────────────────────────────────── */
.dsp-reset, .dsp-reset * { box-sizing: border-box; }
.dsp-reset button, .dsp-reset input, .dsp-reset select, .dsp-reset textarea { font: inherit; }
.dsp-reset ::selection { background: rgba(var(--interactive-rgb),.28); color: var(--text); }

/* ── TYPOGRAPHY ─────────────────────────────────────────────────────── */
.dsp-font         { font-family: ${t.fontBody}; color: var(--text); font-synthesis: none; text-rendering: optimizeLegibility; -webkit-font-smoothing: antialiased; }
.dsp-font-display { font-family: ${t.fontDisplay}; }
.dsp-font-mono    { font-family: ${t.fontMono}; }

.dsp-title {
  margin: 0; color: var(--text);
  font-family: ${t.fontDisplay};
  font-size: 24px; letter-spacing: .04em; line-height: 1;
}
.dsp-subtitle, .dsp-muted {
  color: var(--text-muted);
  font-family: ${t.fontMono};
  font-size: 11px; letter-spacing: .08em;
}

/* ── PAGE BACKGROUND ────────────────────────────────────────────────── */
.dsp-page-bg {
  background: var(--page-bg);
  color: var(--text);
  min-height: 100vh;
  padding-bottom: env(safe-area-inset-bottom);
}

/* ── LIQUID GLASS MATERIAL ──────────────────────────────────────────── */
.dsp-liquid-glass,
.dsp-glass {
  position: relative;
  overflow: hidden;
  background:
    linear-gradient(145deg, rgba(255,255,255,.028), transparent 44%),
    rgba(16,23,32,.96);
  border: 1px solid var(--border-main);
  box-shadow: var(--shadow-card);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}
.dsp-liquid-glass::before,
.dsp-glass::before {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  border-radius: inherit;
  background:
    linear-gradient(120deg, rgba(255,255,255,.025), transparent 34%),
    radial-gradient(circle at 92% 10%, rgba(var(--interactive-rgb),.045), transparent 30%);
  opacity: 1;
}
.dsp-liquid-glass::after,
.dsp-glass::after {
  content: ''; position: absolute; top: -45%; bottom: -45%; left: -35%;
  width: 34%; pointer-events: none;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.045), transparent);
  opacity: .16;
}
.dsp-liquid-glass:hover::after,
.dsp-glass:hover::after {
  animation: dsp-liquidSheen 1.15s ease;
}
.dsp-liquid-glass > *,
.dsp-glass > * {
  position: relative;
  z-index: 1;
}

/* ── HERO ────────────────────────────────────────────────────────────── */
.dsp-hero {
  position: relative;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  text-align: center;
  background:
    linear-gradient(100deg, rgba(var(--interactive-rgb),.055), transparent 42%),
    rgba(8,13,19,.96);
  border-bottom: 1px solid var(--border-strong);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}
.dsp-hero::before {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background:
    radial-gradient(ellipse 80% 55% at 50% 0%, var(--hero-glow) 0%, transparent 68%);
}
.dsp-hero::after {
  content: ''; position: absolute; left: 50%; bottom: 0;
  width: min(620px, 88vw); height: 2px;
  transform: translateX(-50%);
  background: linear-gradient(90deg, transparent, var(--interactive), transparent);
  box-shadow: 0 0 16px rgba(var(--interactive-rgb),.22);
}
.dsp-hero-badge {
  position: relative; z-index: 1;
  display: inline-flex; align-items: center; gap: 8px;
  font-family: ${t.fontMono}; font-size: 10px;
  letter-spacing: .20em; text-transform: uppercase;
  color: #b8d7ff; border: 1px solid var(--interactive-bd);
  background: var(--interactive-soft);
  padding: 7px 15px; border-radius: 999px;
  box-shadow: 0 0 0 4px var(--accent-ring);
  margin-bottom: 20px;
  animation: dsp-fadeUp .6s ease both;
}
.dsp-hero-title {
  position: relative; z-index: 1;
  font-family: ${t.fontDisplay};
  font-size: clamp(48px, 12vw, 110px);
  line-height: .9; letter-spacing: .025em;
  text-shadow: var(--title-shadow);
  color: var(--text);
  animation: dsp-fadeUp .6s .1s ease both;
}
.dsp-hero-title-accent {
  display: block;
  color: var(--text-soft);
  text-shadow: 0 0 22px var(--hero-glow-soft);
}
.dsp-hero-name {
  position: relative; z-index: 1;
  font-family: ${t.fontDisplay};
  font-size: clamp(46px, 13vw, 88px);
  line-height: .88; letter-spacing: .02em;
  color: var(--text);
  text-shadow: 0 2px 40px rgba(var(--interactive-rgb), .10);
  animation: dsp-nameReveal .7s ease both;
}
.dsp-hero-sub {
  position: relative; z-index: 1;
  margin-top: 16px; font-size: 14px;
  color: var(--text-secondary);
  max-width: 520px; line-height: 1.6;
  animation: dsp-fadeUp .6s .2s ease both;
}
.dsp-hero-meta {
  position: relative; z-index: 1;
  margin-top: 14px; font-family: ${t.fontMono};
  font-size: 10px; letter-spacing: .15em;
  color: var(--text-muted); text-transform: uppercase;
  animation: dsp-fadeUp .6s .25s ease both;
}

/* ── SECTION HEADER (icon + title + rule) ───────────────────────────── */
.dsp-section-header {
  display: flex; align-items: center; gap: 12px;
  margin: 32px 0 12px;
}
.dsp-section-icon {
  width: 32px; height: 32px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  color: var(--interactive);
  background: var(--interactive-soft);
  border: 1px solid var(--interactive-bd);
  border-radius: var(--radius-md);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.05);
}
.dsp-section-icon svg {
  width: 14px; height: 14px;
  stroke: var(--interactive); fill: none;
  stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
}
.dsp-section-title-wrap { flex: 1; min-width: 0; }
.dsp-section-eyebrow {
  font-family: ${t.fontMono}; font-size: 8.5px;
  letter-spacing: .25em; text-transform: uppercase;
  color: color-mix(in srgb, var(--interactive) 42%, #cbd1d9); margin-bottom: 1px;
}
.dsp-section-title {
  font-family: ${t.fontDisplay};
  font-size: clamp(22px, 5vw, 34px);
  line-height: 1; letter-spacing: .03em; color: var(--text); margin: 0;
}
.dsp-section-line {
  flex: 1; height: 1px;
  background: linear-gradient(90deg, var(--border-strong), transparent);
}
/* Text-only section label (alternate style, no icon) */
.dsp-section-label {
  font-family: ${t.fontMono};
  font-size: 9.5px; letter-spacing: .28em;
  text-transform: uppercase; color: var(--text-dim);
  margin-bottom: 10px;
  display: flex; align-items: center; gap: 12px;
}
.dsp-section-label::after {
  content: ''; flex: 1; height: 1px;
  background: linear-gradient(90deg, var(--border-main), transparent);
}

/* ── PANELS / CARDS ─────────────────────────────────────────────────── */
.dsp-panel,
.dsp-card {
  position: relative;
  background:
    linear-gradient(145deg, rgba(255,255,255,.028), transparent 44%),
    var(--panel);
  color: var(--text);
  border: 1px solid var(--border-main);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
  font-family: ${t.fontBody};
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}
.dsp-panel::before,
.dsp-card::before {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  border-radius: inherit;
  background:
    linear-gradient(120deg, rgba(255,255,255,.018), transparent 34%),
    radial-gradient(circle at 92% 10%, rgba(var(--interactive-rgb),.035), transparent 30%);
  opacity: 1;
}
.dsp-panel > *,
.dsp-card > * { position: relative; z-index: 1; }
.dsp-panel { padding: 14px; }
.dsp-card  { padding: 16px 14px; overflow: hidden; }

.dsp-card-title {
  font-family: ${t.fontDisplay};
  font-size: 18px; letter-spacing: .06em; color: var(--text);
  margin-bottom: 12px;
  display: flex; align-items: center; gap: 9px;
}
/* Icon button used inside card titles */
.dsp-card-icon {
  width: 24px; height: 24px; flex-shrink: 0;
  background: var(--interactive-soft); border: 1px solid var(--interactive-bd);
  border-radius: var(--radius-md);
  display: flex; align-items: center; justify-content: center;
}
.dsp-card-icon svg {
  width: 12px; height: 12px;
  stroke: var(--interactive); fill: none;
  stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
}

/* Fixed floating panel */
.dsp-panel-fixed {
  position: fixed; right: 16px; bottom: 16px;
  z-index: 999999; width: 340px;
  animation: dsp-panelIn .2s cubic-bezier(.16,1,.3,1);
}

/* ── RECORD CARDS ───────────────────────────────────────────────────── */
.dsp-record-item {
  position: relative;
  background:
    linear-gradient(145deg, rgba(255,255,255,.028), transparent 44%),
    var(--panel);
  border: 1px solid var(--border-main);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
  padding: 16px 14px; min-width: 0;
  transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease;
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}
.dsp-record-item::before {
  content: ''; position: absolute; inset: 0 0 auto;
  height: 2px;
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  background: linear-gradient(90deg, var(--interactive), transparent);
  opacity: .72;
}
.dsp-record-item:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
  border-color: var(--interactive-bd);
}
.dsp-record-label {
  font-family: ${t.fontMono}; font-size: 8.5px;
  letter-spacing: .18em; text-transform: uppercase;
  color: var(--text-muted); margin-bottom: 4px; line-height: 1.4;
}
.dsp-record-val {
  font-family: ${t.fontDisplay};
  font-size: clamp(30px, 8vw, 44px);
  color: var(--text); line-height: 1; margin-bottom: 4px;
}
.dsp-record-name {
  font-size: 13px; font-weight: 700; color: var(--text);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dsp-record-date {
  font-size: 10.5px; color: var(--text-muted);
  font-family: ${t.fontMono}; margin-top: 2px;
}
.dsp-record-podium {
  margin-top: 10px;
  border-top: 1px solid var(--border-soft);
  padding-top: 8px;
  display: flex; flex-direction: column; gap: 5px;
}
.dsp-podium-row   { display: flex; align-items: center; gap: 8px; font-size: 12px; }
.dsp-podium-rank  { font-family: ${t.fontDisplay}; font-size: 14px; color: var(--text-muted); min-width: 14px; text-align: center; }
.dsp-podium-name  { flex: 1; color: var(--text); font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dsp-podium-val   { font-family: ${t.fontMono}; font-size: 11px; color: var(--text-soft); }

/* ── LEADERBOARD TABLE ──────────────────────────────────────────────── */
.dsp-leaderboard { width: 100%; border-collapse: collapse; }
.dsp-leaderboard thead th {
  font-family: ${t.fontMono}; font-size: 9px;
  letter-spacing: .18em; text-transform: uppercase;
  color: var(--text-dim); padding: 8px 10px;
  border-bottom: 1px solid var(--border-main);
  text-align: left; white-space: nowrap; font-weight: 500;
}
.dsp-leaderboard thead th:not(:first-child) { text-align: right; }
.dsp-leaderboard tbody tr {
  border-bottom: 1px solid var(--row-border-soft);
  transition: background .1s;
}
.dsp-leaderboard tbody tr:last-child { border-bottom: none; }
.dsp-leaderboard tbody tr:hover { background: var(--interactive-bg); }
.dsp-leaderboard tbody td {
  padding: 10px; font-size: 13px; vertical-align: middle;
}
.dsp-leaderboard tbody td:not(:first-child) {
  text-align: right;
  font-family: ${t.fontMono}; font-size: 12px;
  color: var(--table-number); white-space: nowrap;
}
.dsp-rank-cell   { display: flex; align-items: center; gap: 8px; min-width: 0; }
.dsp-rank-num    {
  font-family: ${t.fontDisplay}; font-size: 22px;
  color: var(--text-muted); min-width: 22px; text-align: center;
  line-height: 1; flex-shrink: 0;
}
.dsp-rank-num.gold   { color: var(--medal-gold); }
.dsp-rank-num.silver { color: var(--medal-silver); }
.dsp-rank-num.bronze { color: var(--medal-bronze); }
.dsp-driver-name {
  font-weight: 700; font-size: 13px; color: var(--text);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  min-width: 0; flex: 1;
}
/* Highlighted stat pill used in leaderboard #1 cell */
.dsp-stat-tag {
  display: inline-block;
  font-family: ${t.fontMono}; font-size: 10px;
  padding: 3px 8px; border-radius: 999px; letter-spacing: .05em;
  background: var(--interactive-soft); color: #b8d7ff; border: 1px solid var(--interactive-bd);
}

/* ── SCORE RING ─────────────────────────────────────────────────────── */
/* Wrap an SVG + center label. Usage: see DSP_UI.ring() helper below */
.dsp-ring-wrap   { position: relative; flex-shrink: 0; }
.dsp-ring-wrap svg { transform: rotate(-90deg); filter: drop-shadow(0 0 8px rgba(var(--interactive-rgb),.18)); }
.dsp-ring-track  { fill: none; stroke: var(--border-main); }
.dsp-ring-fill   { fill: none; stroke: var(--interactive); stroke-linecap: round; transition: stroke-dashoffset 1.4s cubic-bezier(.4,0,.2,1); }
.dsp-ring-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.dsp-ring-score  { font-family: ${t.fontDisplay}; line-height: 1; color: var(--text); letter-spacing: .02em; }
.dsp-ring-label  { font-family: ${t.fontMono}; font-size: 7px; letter-spacing: .18em; text-transform: uppercase; color: var(--text-muted); }

/* ── METRIC LIST ────────────────────────────────────────────────────── */
.dsp-metric-list {
  background:
    linear-gradient(145deg, rgba(255,255,255,.028), transparent 44%),
    var(--panel);
  border: 1px solid var(--border-main);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
  overflow: hidden;
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}
.dsp-metric-row {
  display: flex; align-items: center; gap: 12px;
  padding: 11px 16px;
  border-bottom: 1px solid var(--row-border-soft);
  transition: background .12s;
}
.dsp-metric-row:last-child { border-bottom: none; }
.dsp-metric-row:hover { background: var(--interactive-bg); }
.dsp-metric-name { flex: 1; font-size: 13px; font-weight: 500; color: var(--text); min-width: 0; letter-spacing: .01em; }
.dsp-metric-name .sub {
  font-family: ${t.fontMono}; font-size: 9px;
  color: var(--text-muted); letter-spacing: .1em;
  text-transform: uppercase; display: block; margin-top: 1px;
}
.dsp-metric-chip {
  font-family: ${t.fontDisplay}; font-size: 17px; line-height: 1;
  padding: 5px 12px; border-radius: var(--radius-md);
  min-width: 72px; text-align: center; letter-spacing: .04em;
  flex-shrink: 0; border-width: 1px; border-style: solid;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.04);
}
.dsp-metric-chip.green   { background: var(--success-bg); color: var(--success); border-color: var(--success-bd); }
.dsp-metric-chip.amber   { background: var(--warning-bg); color: var(--warning); border-color: var(--warning-bd); }
.dsp-metric-chip.red     { background: var(--danger-bg);  color: var(--danger);  border-color: var(--danger-bd); }
.dsp-metric-chip.neutral { background: rgba(255,255,255,.04); color: var(--text); border-color: var(--border-main); }

/* ── ALERT BANNER ───────────────────────────────────────────────────── */
.dsp-alert {
  display: flex; align-items: center; gap: 6px;
  border-radius: var(--radius-md); padding: 10px 14px;
  font-family: ${t.fontMono}; font-size: 10px;
  letter-spacing: .04em; line-height: 1.5; margin-top: 8px;
  border-left-width: 3px; border-left-style: solid;
  border-top: 1px solid; border-right: 1px solid; border-bottom: 1px solid;
}
.dsp-alert         { background: var(--danger-bg);  color: var(--danger);  border-color: var(--danger-bd); }
.dsp-alert.good    { background: var(--success-bg); color: var(--success); border-color: var(--success-bd); }
.dsp-alert.warning { background: var(--warning-bg); color: var(--warning); border-color: var(--warning-bd); }

/* ── STATUS DOT ─────────────────────────────────────────────────────── */
.dsp-status-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--text-muted); flex-shrink: 0;
  transition: background .3s, box-shadow .3s;
}
.dsp-status-dot.ready   { background: var(--success); box-shadow: 0 0 8px var(--success); }
.dsp-status-dot.running { background: var(--interactive); box-shadow: 0 0 10px rgba(var(--interactive-rgb),.25); animation: dsp-pulse 1.2s infinite; }
.dsp-status-dot.warning { background: var(--warning); box-shadow: 0 0 8px rgba(var(--warning-rgb),.5); }
.dsp-status-dot.error   { background: var(--danger);  box-shadow: 0 0 8px rgba(var(--danger-rgb),.5); }

/* ── PROGRESS BAR ───────────────────────────────────────────────────── */
.dsp-progress-track {
  height: 4px; background: var(--bg);
  border: 1px solid var(--border-main);
  border-radius: 4px; overflow: hidden;
}
.dsp-progress-fill {
  height: 100%; width: 0%;
  background: var(--interactive);
  border-radius: 4px;
  box-shadow: 0 0 6px rgba(var(--interactive-rgb),.18);
  transition: width .3s ease;
  position: relative; overflow: hidden;
}
.dsp-progress-fill.active::after {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.25), transparent);
  animation: dsp-shimmer 1.5s infinite;
}

/* ── ACTIVITY LOG ───────────────────────────────────────────────────── */
.dsp-log {
  overflow-y: auto;
  font-family: ${t.fontMono}; font-size: 10px;
  scrollbar-width: thin; scrollbar-color: var(--border-main) transparent;
  border: 1px solid var(--border-main);
  border-radius: var(--radius-md);
  background: #0f1216;
}
.dsp-log::-webkit-scrollbar       { width: 4px; }
.dsp-log::-webkit-scrollbar-track { background: transparent; }
.dsp-log::-webkit-scrollbar-thumb { background: var(--border-main); border-radius: 4px; }
.dsp-log-entry {
  padding: 6px 8px;
  border-bottom: 1px solid var(--border-main);
  display: flex; gap: 8px;
}
.dsp-log-entry:last-child  { border-bottom: none; }
.dsp-log-time { color: var(--text-muted); min-width: 50px; flex-shrink: 0; }
.dsp-log-msg  { color: var(--text); flex: 1; word-break: break-word; line-height: 1.4; }
.dsp-log-msg.success { color: var(--success); }
.dsp-log-msg.warning { color: var(--warning); }
.dsp-log-msg.error   { color: var(--danger); }

/* ── BADGE ──────────────────────────────────────────────────────────── */
.dsp-badge {
  display: inline-flex; align-items: center; gap: 6px;
  color: #b8d7ff;
  background: var(--interactive-soft);
  border: 1px solid var(--interactive-bd);
  border-radius: 999px; padding: 5px 10px;
  font-family: ${t.fontMono}; font-size: 10px;
  letter-spacing: .12em; text-transform: uppercase;
}

/* ── BUTTONS ────────────────────────────────────────────────────────── */
.dsp-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  min-height: 34px; padding: 8px 13px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  background: #1a1e24;
  color: var(--text-soft);
  font-family: ${t.fontMono}; font-size: 11px; font-weight: 700;
  letter-spacing: .08em; text-transform: uppercase;
  cursor: pointer; text-decoration: none;
  box-shadow: none;
  transition: transform .12s ease, background .12s ease, border-color .12s ease, box-shadow .12s ease;
}
.dsp-btn:hover:not(:disabled)   { transform: translateY(-1px); border-color: var(--interactive-bd); background: var(--interactive-soft); color: var(--text); box-shadow: 0 10px 24px rgba(0,0,0,.30); }
.dsp-btn:active:not(:disabled)  { transform: translateY(0); }
.dsp-btn:disabled               { opacity: .42; cursor: not-allowed; background: #171a1f; color: #777f89; }
.dsp-btn.primary { background: color-mix(in srgb, var(--interactive) 24%, #1b1f25); color: #fff; border-color: color-mix(in srgb, var(--interactive) 68%, #d8dce2); }
.dsp-btn.primary:hover:not(:disabled) { background: color-mix(in srgb, var(--interactive) 34%, #20252c); border-color: color-mix(in srgb, var(--interactive) 82%, #eef1f4); }
.dsp-btn.danger  { background: var(--danger-bg); color: var(--danger); border-color: var(--danger-bd); }
.dsp-btn.success { background: var(--success-bg); color: var(--success); border-color: var(--success-bd); }
.dsp-btn.ghost   { background: transparent; border-color: transparent; box-shadow: none; }
.dsp-btn.small   { min-height: 28px; padding: 5px 9px; font-size: 9px; }
.dsp-btn:focus-visible { outline: none; box-shadow: var(--interactive-focus); }
.dsp-btn[aria-busy="true"] { cursor: wait; }
.dsp-spinner {
  width: 14px; height: 14px; flex: 0 0 auto;
  border: 2px solid currentColor; border-right-color: transparent;
  border-radius: 50%; animation: dsp-spin .7s linear infinite;
}
.dsp-icon-btn {
  display: inline-grid; place-items: center; width: 34px; height: 34px;
  padding: 0; border-radius: var(--radius-md); border: 1px solid var(--border-main);
  background: transparent; color: var(--text-muted); cursor: pointer;
  transition: color .12s, background .12s, border-color .12s, transform .12s;
}
.dsp-icon-btn:hover { color: var(--text); background: var(--interactive-bg); border-color: var(--interactive-bd); }
.dsp-icon-btn:active { transform: scale(.96); }
.dsp-icon-btn:focus-visible { outline: none; box-shadow: var(--interactive-focus); }
.dsp-icon-btn svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.dsp-btn-group { display: inline-flex; align-items: center; }
.dsp-btn-group > * { border-radius: 0; margin-left: -1px; }
.dsp-btn-group > *:first-child { border-radius: var(--radius-md) 0 0 var(--radius-md); margin-left: 0; }
.dsp-btn-group > *:last-child { border-radius: 0 var(--radius-md) var(--radius-md) 0; }

/* ── FORM INPUTS ────────────────────────────────────────────────────── */
.dsp-input,
.dsp-select,
.dsp-textarea {
  width: 100%;
  background: #0f1216;
  color: var(--text);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  padding: 9px 11px; outline: none;
  font-family: ${t.fontBody};
  font-size: 13px;
  color-scheme: dark;
  transition: border-color .15s, background .15s, box-shadow .15s;
}
.dsp-input::placeholder,
.dsp-textarea::placeholder { color: var(--text-dim); }
.dsp-input:hover,
.dsp-select:hover,
.dsp-textarea:hover { border-color: rgba(235,231,222,.34); }
.dsp-input:focus,
.dsp-select:focus,
.dsp-textarea:focus {
  border-color: var(--interactive);
  background: #11151a;
  box-shadow: var(--interactive-focus);
}
.dsp-field { display: grid; gap: 6px; min-width: 0; }
.dsp-label {
  color: var(--text-soft); font-family: ${t.fontMono}; font-size: 10px;
  font-weight: 700; letter-spacing: .1em; text-transform: uppercase;
}
.dsp-label .required { color: var(--danger); }
.dsp-help { color: var(--text-muted); font-size: 11px; line-height: 1.45; }
.dsp-input[aria-invalid="true"], .dsp-select[aria-invalid="true"], .dsp-textarea[aria-invalid="true"] {
  border-color: var(--danger); box-shadow: 0 0 0 3px rgba(var(--danger-rgb),.14);
}
.dsp-switch { display: inline-flex; align-items: center; gap: 9px; color: var(--text-soft); font-size: 12px; cursor: pointer; }
.dsp-switch input { position: absolute; opacity: 0; pointer-events: none; }
.dsp-switch-track {
  position: relative; width: 38px; height: 22px; flex: 0 0 auto;
  background: #202832; border: 1px solid var(--border-strong); border-radius: 999px;
  transition: background .16s, border-color .16s, box-shadow .16s;
}
.dsp-switch-track::after {
  content: ''; position: absolute; top: 3px; left: 3px; width: 14px; height: 14px;
  border-radius: 50%; background: var(--text-muted); transition: transform .16s, background .16s;
}
.dsp-switch input:checked + .dsp-switch-track { background: rgba(var(--interactive-rgb),.28); border-color: var(--interactive); }
.dsp-switch input:checked + .dsp-switch-track::after { transform: translateX(16px); background: #fff; }
.dsp-switch input:focus-visible + .dsp-switch-track { box-shadow: var(--interactive-focus); }

/* ── CHIP (status pill) ─────────────────────────────────────────────── */
.dsp-chip {
  display: inline-flex; align-items: center; justify-content: center;
  border-radius: 999px; padding: 4px 9px;
  font-family: ${t.fontMono}; font-size: 10px; letter-spacing: .08em;
  border: 1px solid var(--border-soft); color: var(--text);
}
.dsp-chip.good { color: var(--success); background: var(--success-bg); border-color: var(--success-bd); }
.dsp-chip.warn { color: var(--warning); background: var(--warning-bg); border-color: var(--warning-bd); }
.dsp-chip.bad  { color: var(--danger);  background: var(--danger-bg);  border-color: var(--danger-bd); }

/* ── TABS ───────────────────────────────────────────────────────────── */
.dsp-tabs {
  display: flex; align-items: center; gap: 4px; padding: 4px;
  background: rgba(7,11,16,.62); border: 1px solid var(--border-main);
  border-radius: calc(var(--radius-md) + 2px); overflow-x: auto;
  scrollbar-width: none;
}
.dsp-tabs::-webkit-scrollbar { display: none; }
.dsp-tab {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 32px; padding: 6px 12px; flex: 0 0 auto;
  border: 1px solid transparent; border-radius: var(--radius-md);
  background: transparent; color: var(--text-muted); cursor: pointer;
  font-family: ${t.fontMono}; font-size: 10px; font-weight: 700;
  letter-spacing: .08em; text-transform: uppercase;
}
.dsp-tab:hover { color: var(--text); background: rgba(255,255,255,.035); }
.dsp-tab[aria-selected="true"], .dsp-tab.active {
  color: #fff; background: var(--interactive-soft); border-color: var(--interactive-bd);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.05);
}
.dsp-tab:focus-visible { outline: none; box-shadow: var(--interactive-focus); }

/* ── STATS / EMPTY STATE ────────────────────────────────────────────── */
.dsp-stat { min-width: 0; padding: 14px; border-left: 2px solid var(--interactive); }
.dsp-stat-label {
  color: var(--text-muted); font-family: ${t.fontMono}; font-size: 9px;
  letter-spacing: .14em; text-transform: uppercase;
}
.dsp-stat-value { margin-top: 3px; color: var(--text); font-family: ${t.fontDisplay}; font-size: 32px; line-height: 1; letter-spacing: .03em; }
.dsp-stat-detail { margin-top: 4px; color: var(--text-muted); font-size: 11px; }
.dsp-empty { display: grid; justify-items: center; gap: 8px; padding: 36px 20px; text-align: center; color: var(--text-muted); }
.dsp-empty-icon {
  display: grid; place-items: center; width: 42px; height: 42px; margin-bottom: 2px;
  border-radius: 50%; color: var(--interactive); background: var(--interactive-bg);
  border: 1px solid var(--interactive-bd);
}
.dsp-empty-icon svg { width: 19px; height: 19px; fill: none; stroke: currentColor; stroke-width: 1.8; }
.dsp-empty-title { color: var(--text); font-family: ${t.fontDisplay}; font-size: 19px; letter-spacing: .05em; }
.dsp-empty-copy { max-width: 340px; font-size: 12px; line-height: 1.55; }

/* ── TABLE ──────────────────────────────────────────────────────────── */
.dsp-table-wrap { width: 100%; overflow-x: auto; border: 1px solid var(--border-main); border-radius: var(--radius-md); }
.dsp-table {
  width: 100%; border-collapse: collapse;
  background: #12151a;
  border: 1px solid var(--border-main);
  border-radius: var(--radius-md);
  overflow: hidden;
  font-family: ${t.fontBody};
}
.dsp-table-wrap .dsp-table { border: 0; border-radius: 0; }
.dsp-table th,
.dsp-table td {
  padding: 9px 11px;
  border-bottom: 1px solid var(--border-main);
  text-align: left;
}
.dsp-table th {
  background: #1a2028 linear-gradient(180deg, rgba(190,200,212,.045), #1a2028);
  color: #b7bec7; font-family: ${t.fontMono};
  font-size: 10px; letter-spacing: .12em; text-transform: uppercase;
  font-weight: 500;
}
.dsp-table tr:last-child td { border-bottom: none; }
.dsp-table tbody tr:hover   { background: var(--interactive-bg); }

/* ── MODAL ──────────────────────────────────────────────────────────── */
.dsp-modal-backdrop {
  position: fixed; inset: 0; z-index: 1000000; display: grid; place-items: center;
  padding: 20px; background: rgba(2,5,9,.76); backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px); animation: dsp-fadeUp .16s ease both;
}
.dsp-modal {
  width: min(520px, 100%); max-height: min(720px, calc(100vh - 40px)); overflow: auto;
  border-radius: var(--radius-lg); background: var(--surface); border: 1px solid var(--border-strong);
  box-shadow: 0 28px 80px rgba(0,0,0,.56); color: var(--text);
}
.dsp-modal-header, .dsp-modal-footer { display: flex; align-items: center; gap: 12px; padding: 14px 16px; }
.dsp-modal-header { border-bottom: 1px solid var(--border-main); }
.dsp-modal-title { flex: 1; margin: 0; font-family: ${t.fontDisplay}; font-size: 21px; letter-spacing: .05em; }
.dsp-modal-body { padding: 18px 16px; color: var(--text-soft); font-size: 13px; line-height: 1.55; }
.dsp-modal-footer { justify-content: flex-end; border-top: 1px solid var(--border-main); }

/* ── LAYOUT HELPERS ─────────────────────────────────────────────────── */
.dsp-toolbar { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; }
.dsp-spacer { flex: 1 1 auto; }
.dsp-divider { width: 100%; height: 1px; background: var(--border-main); border: 0; margin: 4px 0; }
.dsp-row    { display: flex; align-items: center; gap: 10px; }
.dsp-stack  { display: flex; flex-direction: column; gap: 10px; }
.dsp-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.dsp-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }

/* ── SCROLL REVEAL ──────────────────────────────────────────────────── */
.dsp-reveal {
  opacity: 0; transform: translateY(12px);
  transition: opacity .4s ease, transform .4s ease;
}
.dsp-reveal.visible { opacity: 1; transform: none; }

/* ── TOAST ──────────────────────────────────────────────────────────── */
.dsp-toast-region {
  position: fixed; right: 16px; bottom: 16px; z-index: 999999;
  display: flex; flex-direction: column; align-items: flex-end; gap: 8px;
  width: min(360px, calc(100vw - 32px)); pointer-events: none;
}
.dsp-toast {
  width: 100%; max-width: 360px;
  background:
    linear-gradient(145deg, rgba(255,255,255,.028), transparent 44%),
    var(--panel);
  color: var(--text);
  border: 1px solid var(--border-main);
  border-left: 4px solid var(--interactive);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  padding: 12px 14px;
  font-family: ${t.fontBody}; font-size: 13px;
  animation: dsp-fadeUp .25s ease both;
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  pointer-events: auto;
}
.dsp-toast.success { border-left-color: var(--success); }
.dsp-toast.warning { border-left-color: var(--warning); }
.dsp-toast.danger  { border-left-color: var(--danger); }

/* ── FOOTER ─────────────────────────────────────────────────────────── */
.dsp-footer {
  border-top: 1px solid var(--border-main);
  padding: 28px 16px; text-align: center;
  color: var(--text-muted); font-size: 12px;
  background: var(--bg);
}
.dsp-footer-logo {
  font-family: ${t.fontDisplay};
  font-size: 22px; letter-spacing: .06em;
  color: var(--text); margin-bottom: 4px;
}
.dsp-footer-logo span { color: var(--text-soft); }
.dsp-footer-internal {
  margin-top: 10px; font-family: ${t.fontMono};
  font-size: 9px; letter-spacing: .14em; color: var(--text-dim);
}

/* ── DRAGGABLE ──────────────────────────────────────────────────────── */
.dsp-draggable { cursor: move; user-select: none; }

/* ── RESPONSIVE GRID COLLAPSE ───────────────────────────────────────── */
@media (max-width: 560px) {
  .dsp-grid-2, .dsp-grid-3 { grid-template-columns: 1fr; }
  .dsp-panel  { padding: 12px; }
  .dsp-title  { font-size: 21px; }
  .dsp-toolbar > .dsp-btn { flex: 1 1 auto; }
  .dsp-panel-fixed { left: 10px !important; right: 10px !important; bottom: 10px; width: auto !important; max-width: none !important; }
  .dsp-modal-backdrop { padding: 10px; align-items: end; }
  .dsp-modal { width: 100%; max-height: calc(100vh - 20px); }
  .dsp-toast-region { right: 10px; bottom: 10px; width: calc(100vw - 20px); }
}

@media (prefers-reduced-motion: reduce) {
  .dsp-reveal,
  .dsp-hero-badge,
  .dsp-hero-title,
  .dsp-hero-name,
  .dsp-hero-sub,
  .dsp-hero-meta,
  .dsp-panel-fixed,
  .dsp-modal-backdrop,
  .dsp-spinner,
  .dsp-toast { animation: none !important; transition: none !important; }
  .dsp-status-dot.running,
  .dsp-progress-fill.active::after { animation: none !important; }
}
`;

    document.head.appendChild(style);
    DSP_UI.syncThemeColor();
  };

  /* ══════════════════════════════════════════════════════════
     JS UTILITIES
     ══════════════════════════════════════════════════════════ */

  /** Sync <meta name="theme-color"> to CSS --bg value */
  DSP_UI.syncThemeColor = function () {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    const bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
    if (bg) meta.setAttribute("content", bg);
  };

  /** HTML-escape a value */
  DSP_UI.esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };

  /** Parse float, fallback 0 */
  DSP_UI.num = function (v) {
    const n = parseFloat(String(v == null ? "" : v).replace(/,/g, ""));
    return isNaN(n) ? 0 : n;
  };

  /** Format a number — returns '--' if falsy/zero */
  DSP_UI.fmt = function (v, dec) {
    const n = DSP_UI.num(v);
    if (!n) return "--";
    return dec != null ? n.toFixed(dec) : String(n);
  };

  /** Format as percentage — handles 0–1 and 0–100 inputs */
  DSP_UI.fmtPct = function (v, dec) {
    const n = DSP_UI.num(v);
    if (n == null) return "--";
    const pv = n > 1 ? n : n * 100;
    return pv.toFixed(dec != null ? dec : 2) + "%";
  };

  /** Format seconds → "Xh Ym", returns "N/A" for falsy */
  DSP_UI.fmtDuration = function (sec) {
    if (!sec || sec <= 0) return "N/A";
    return Math.floor(sec / 3600) + "h " + Math.floor((sec % 3600) / 60) + "m";
  };

  /** Format a date string */
  DSP_UI.fmtDate = function (s, opts) {
    if (!s) return "";
    const d = new Date(String(s));
    if (isNaN(d)) return String(s);
    return d.toLocaleDateString("en-US", opts || {
      weekday: "long", month: "long", day: "numeric", year: "numeric"
    }).toUpperCase();
  };

  /** Short date: "Apr 29, 2026" */
  DSP_UI.fmtDateShort = function (s) {
    return DSP_UI.fmtDate(s, { month: "short", day: "numeric", year: "numeric" });
  };

  /** Returns 'gold' | 'silver' | 'bronze' | '' for rank index 0-based */
  DSP_UI.rankClass = function (i) {
    return i === 0 ? "gold" : i === 1 ? "silver" : i === 2 ? "bronze" : "";
  };

  /* ── SCORE RING ────────────────────────────────────────────────────── */
  /**
   * Build the HTML string for a score ring.
   * @param {object} opts
   *   score      {number}  0–100
   *   size       {number}  px (default 96)
   *   strokeW    {number}  stroke width (default 7)
   *   label      {string}  center label (default "Score")
   *   id         {string}  id for the fill circle (for animation hookup)
   *   scoreSize  {number}  font-size of score number (default 26)
   * @returns {string} HTML
   */
  DSP_UI.ring = function (opts) {
    opts = opts || {};
    const size    = opts.size    || 96;
    const sw      = opts.strokeW || 7;
    const r       = (size / 2) - (sw / 2);
    const circ    = +(2 * Math.PI * r).toFixed(2);
    const score   = opts.score != null ? +opts.score : null;
    const pct     = score != null ? Math.min(Math.max(score / 100, 0), 1) : 0;
    const offset  = +(circ - pct * circ).toFixed(2);
    const label   = DSP_UI.esc(opts.label  || "Score");
    const id      = opts.id ? ` id="${DSP_UI.esc(opts.id)}"` : "";
    const dispTxt = score != null ? score.toFixed(2) : "--";
    const fontSize = opts.scoreSize || Math.round(size * 0.27);

    return `<div class="dsp-ring-wrap" style="width:${size}px;height:${size}px;">
  <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <circle class="dsp-ring-track" cx="${size/2}" cy="${size/2}" r="${r}" stroke-width="${sw}"/>
    <circle class="dsp-ring-fill"${id} cx="${size/2}" cy="${size/2}" r="${r}"
      stroke-width="${sw}"
      stroke-dasharray="${circ}"
      stroke-dashoffset="${offset}"/>
  </svg>
  <div class="dsp-ring-center">
    <span class="dsp-ring-score" style="font-size:${fontSize}px;">${dispTxt}</span>
    <span class="dsp-ring-label">${label}</span>
  </div>
</div>`;
  };

  /* ── TOAST ─────────────────────────────────────────────────────────── */
  /**
   * Show a toast notification.
   * @param {string} msg
   * @param {string} type  'success' | 'warning' | 'danger'
   * @param {number} ms    Duration (default 3500)
   */
  DSP_UI.toast = function (msg, type, ms) {
    DSP_UI.injectTheme();

    let region = document.querySelector(".dsp-toast-region");
    if (!region) {
      region = document.createElement("div");
      region.className = "dsp-toast-region dsp-reset";
      region.setAttribute("aria-live", type === "danger" ? "assertive" : "polite");
      region.setAttribute("aria-label", "Notifications");
      document.body.appendChild(region);
    }

    const el = document.createElement("div");
    el.className = "dsp-toast " + (type || "");
    el.setAttribute("role", type === "danger" ? "alert" : "status");
    el.textContent = msg;
    region.appendChild(el);

    setTimeout(() => {
      el.remove();
      if (!region.children.length) region.remove();
    }, ms == null ? 3500 : ms);
    return el;
  };

  /* ── BUSY BUTTON ──────────────────────────────────────────────────── */
  /** Toggle a non-destructive loading state on a button. */
  DSP_UI.setBusy = function (button, state) {
    if (!button) return;
    if (state) {
      if (button.getAttribute("aria-busy") === "true") return;
      button._dspWasDisabled = button.disabled;
      button.disabled = true;
      button.setAttribute("aria-busy", "true");
      const spinner = document.createElement("span");
      spinner.className = "dsp-spinner";
      spinner.setAttribute("aria-hidden", "true");
      button.prepend(spinner);
    } else {
      button.querySelector(":scope > .dsp-spinner")?.remove();
      button.disabled = Boolean(button._dspWasDisabled);
      button.removeAttribute("aria-busy");
      delete button._dspWasDisabled;
    }
  };

  /* ── ACCESSIBLE MODAL ─────────────────────────────────────────────── */
  /**
   * Open an accessible modal.
   * @param {{title?: string, body?: string|Node, footer?: string|Node,
   *   width?: string, closeLabel?: string, closeOnBackdrop?: boolean,
   *   onClose?: Function}} opts
   * @returns {{element: HTMLElement, close: Function}}
   */
  DSP_UI.openModal = function (opts) {
    opts = opts || {};
    DSP_UI.injectTheme();

    const previouslyFocused = document.activeElement;
    const backdrop = document.createElement("div");
    backdrop.className = "dsp-modal-backdrop dsp-reset dsp-font";
    const modal = document.createElement("section");
    modal.className = "dsp-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.tabIndex = -1;
    if (opts.width) modal.style.width = opts.width;

    const header = document.createElement("header");
    header.className = "dsp-modal-header";
    const title = document.createElement("h2");
    title.className = "dsp-modal-title";
    title.id = "dsp-modal-title-" + Date.now();
    title.textContent = opts.title || "Details";
    modal.setAttribute("aria-labelledby", title.id);
    const closeButton = document.createElement("button");
    closeButton.className = "dsp-icon-btn";
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", opts.closeLabel || "Close dialog");
    closeButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    header.append(title, closeButton);

    const body = document.createElement("div");
    body.className = "dsp-modal-body";
    if (opts.body instanceof Node) body.appendChild(opts.body);
    else body.innerHTML = opts.body || "";

    modal.append(header, body);
    if (opts.footer != null) {
      const footer = document.createElement("footer");
      footer.className = "dsp-modal-footer";
      if (opts.footer instanceof Node) footer.appendChild(opts.footer);
      else footer.innerHTML = opts.footer;
      modal.appendChild(footer);
    }
    backdrop.appendChild(modal);
    document.body.appendChild(backdrop);

    const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    let closed = false;
    const close = function () {
      if (closed) return;
      closed = true;
      document.removeEventListener("keydown", onKeydown);
      backdrop.remove();
      if (previouslyFocused && previouslyFocused.focus) previouslyFocused.focus();
      if (typeof opts.onClose === "function") opts.onClose();
    };
    const onKeydown = function (event) {
      if (event.key === "Escape") { event.preventDefault(); close(); return; }
      if (event.key !== "Tab") return;
      const focusable = Array.from(modal.querySelectorAll(focusableSelector));
      if (!focusable.length) { event.preventDefault(); modal.focus(); return; }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };

    closeButton.addEventListener("click", close);
    backdrop.addEventListener("mousedown", function (event) {
      if (event.target === backdrop && opts.closeOnBackdrop !== false) close();
    });
    document.addEventListener("keydown", onKeydown);
    requestAnimationFrame(() => closeButton.focus());
    return { element: backdrop, close: close };
  };

  /* ── DRAGGABLE ─────────────────────────────────────────────────────── */
  /**
   * Make `box` draggable, using `handle` as the drag target.
   * If handle is omitted, box itself is the handle.
   */
  DSP_UI.makeDraggable = function (box, handle) {
    handle = handle || box;
    let sx = 0, sy = 0, bx = 0, by = 0, dragging = false;

    handle.classList.add("dsp-draggable");

    handle.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button, input, select, textarea, a")) return;
      dragging = true;
      sx = e.clientX; sy = e.clientY;
      const r = box.getBoundingClientRect();
      bx = r.left; by = r.top;
      box.style.position = "fixed";
      box.style.left     = bx + "px";
      box.style.top      = by + "px";
      box.style.right    = "auto";
      box.style.bottom   = "auto";
      handle.setPointerCapture(e.pointerId);
    });

    handle.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      const maxX = window.innerWidth  - box.offsetWidth;
      const maxY = window.innerHeight - box.offsetHeight;
      box.style.left = Math.max(0, Math.min(maxX, bx + (e.clientX - sx))) + "px";
      box.style.top  = Math.max(0, Math.min(maxY, by + (e.clientY - sy))) + "px";
    });

    handle.addEventListener("pointerup", () => { dragging = false; });
  };

  /* ── CREATE PANEL ──────────────────────────────────────────────────── */
  /**
   * Build and append a fixed .dsp-panel to body.
   * @param {object} opts
   *   html       {string}  Inner HTML
   *   width      {string}  CSS width   (default "340px")
   *   right      {string}  CSS right   (default "16px")
   *   bottom     {string}  CSS bottom  (default "16px")  — set null to use top
   *   top        {string}  CSS top     (default null)
   *   zIndex     {string}  CSS z-index (default "999999")
   *   draggable  {bool}    Enable dragging (default false)
   *   handle     {string}  CSS selector for drag handle inside panel
   * @returns {HTMLElement}
   */
  DSP_UI.createPanel = function (opts) {
    opts = opts || {};
    DSP_UI.injectTheme();

    const box = document.createElement("div");
    box.className = "dsp-panel dsp-panel-fixed dsp-reset";
    box.style.width   = opts.width   || "340px";
    box.style.right   = opts.right   || "16px";
    box.style.bottom  = opts.bottom  != null ? opts.bottom  : "16px";
    if (opts.top)    box.style.top    = opts.top;
    if (opts.zIndex) box.style.zIndex = opts.zIndex;
    box.innerHTML = opts.html || "";

    document.body.appendChild(box);

    if (opts.draggable) {
      const h = opts.handle ? box.querySelector(opts.handle) : box;
      DSP_UI.makeDraggable(box, h || box);
    }

    return box;
  };

  /* ── SCROLL REVEAL ─────────────────────────────────────────────────── */
  /**
   * Attach IntersectionObserver to .dsp-reveal elements.
   * Call once on DOMContentLoaded, or call again after injecting new elements.
   * @param {string|NodeList} sel  CSS selector or NodeList (default ".dsp-reveal")
   */
  DSP_UI.scrollReveal = function (sel) {
    if (!window.IntersectionObserver) {
      // Fallback: just make everything visible
      document.querySelectorAll(sel || ".dsp-reveal")
        .forEach(el => el.classList.add("visible"));
      return;
    }

    if (!DSP_UI._revealObs) {
      DSP_UI._revealObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      }, { threshold: 0.06 });
    }

    const els = typeof sel === "string"
      ? document.querySelectorAll(sel || ".dsp-reveal")
      : (sel || document.querySelectorAll(".dsp-reveal"));

    els.forEach(function (el) {
      if (!el.classList.contains("visible")) DSP_UI._revealObs.observe(el);
    });
  };

  /* ── SHORTHAND ALIAS ───────────────────────────────────────────────── */
  window.injectDSPTheme = DSP_UI.injectTheme;

})();
