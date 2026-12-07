/*
 * Lazybee Design System — JavaScript
 * Specification: /specifications/v1.0/frontend/JAVASCRIPT_ARCHITECTURE.md
 *
 * Vanilla JavaScript, public namespace `lazybee`, data-rl-* hooks.
 * All behavior is progressive enhancement: pages remain fully
 * readable and navigable without this file.
 *
 * Modules:
 *   lazybee.mode      — light/dark mode switching (hook: data-lbee-mode-toggle;
 *                      scoped to the nearest data-lbee-mode-scope ancestor
 *                      when present, otherwise document.documentElement —
 *                      see the WordPress adapter)
 *   lazybee.theme     — deprecated alias of lazybee.mode (until 2.0); the old
 *                      hooks data-lbee-theme-toggle/-icon/-scope still work
 *   lazybee.look      — the look, Lazybee (hook: data-lbee-theme-set;
 *                      the theme itself is data-lbee-theme="hive")
 *   lazybee.meter     — places of a Meter from its aria values (hook: data-lbee-meter)
 *   lazybee.progress  — Progress fill and thresholds from aria values (hook: data-lbee-progress)
 *   lazybee.appShell  — off-canvas navigation      (hook: data-lbee-app-shell)
 *   lazybee.codeBlock — syntax highlighting + copy  (hook: data-lbee-code-block;
 *                      highlighting needs window.hljs, vendored separately)
 *   lazybee.icons     — icon rendering             (hook: data-lbee-icon)
 *   lazybee.modal     — dialog open/close          (hooks: data-lbee-modal-open, data-lbee-modal-close)
 *   lazybee.toast     — transient notifications    (hook: data-lbee-toast-region)
 *   lazybee.tabs      — ARIA tab panel switching   (hook: data-lbee-tabs)
 *   lazybee.navTree   — sidebar layout mode (expanded/rail/drawer) and
 *                      collapsible groups (hooks: data-lbee-nav-toggle-group,
 *                      data-lbee-sidebar-toggle)
 *   lazybee.slider    — live fill + range clamping (hook: data-lbee-slider-range)
 *   lazybee.search    — filters content already on the page (hook: data-lbee-search)
 *   lazybee.password  — show/hide toggle on a password input (hook: data-lbee-password)
 *   lazybeehive.dependentFields — one control disabling another
 *                      (hook: data-lbee-disabled-by)
 *   lazybee.switchAll — a master Switch in a column header toggling the
 *                      whole column          (hook: data-lbee-switch-all)
 *   lazybee.tableSort — client-side column sorting (hook: data-lbee-sortable)
 *   lazybee.splitButton — default action + menu of related alternatives
 *                      (hook: data-lbee-split-button)
 *   lazybee.confirmDialog — one question, two answers, built on Modal
 *                      (hook: data-lbee-confirm)
 *   lazybee.tooltip   — Escape dismissal for a CSS-driven tooltip
 *                      (hook: data-lbee-tooltip)
 *   lazybee.popover   — non-modal anchored panel (hook: data-lbee-popover)
 *   lazybee.panel     — collapsible page section (hook: data-lbee-panel)
 *   lazybee.dataGrid  — row selection for a Table (hook: data-lbee-data-grid)
 *   lazybee.tree      — the role="tree" keyboard contract (hook: data-lbee-tree)
 *   lazybee.dropdownMenu — one button, a menu of actions (hook: data-lbee-dropdown-menu)
 *   lazybee.contextMenu — a menu at the pointer on right-click
 *                      (hook: data-lbee-context-menu on the target)
 *   lazybee.combobox  — text input with a filtered list (hook: data-lbee-combobox)
 *   lazybee.datePicker — native date input: linked range, blocked dates
 *                      (hooks: data-lbee-date-picker, data-lbee-date-range)
 *   lazybee.colorField — one colour in a visible hex field, native picker
 *                      behind a swatch, named presets (hook: data-lbee-color-field)
 *   lazybee.dropzone  — drop files on a region (hook: data-lbee-dropzone)
 *   lazybee.mediaField — one image or one video, with a preview and
 *                      constraints on the content itself
 *                      (hook: data-lbee-media-field)
 *   lazybee.repeater  — 1..n occurrences of a field group; owns
 *                      name/id/for  (hook: data-lbee-repeater)
 *   lazybee.validationSummary — a form's errors in one list
 *                      (hook: data-lbee-validation-summary)
 *   lazybee.commandPalette — commands behind ⌘K (hook: data-lbee-command-palette)
 *
 * Events (dispatched on document, bubbling; cancelable where noted):
 *   lbee:mode-change    detail: { mode: "light" | "dark", scope: Element | null }
 *   lbee:theme-change   deprecated, same moment: { theme: "light" | "dark", scope }
 *   lbee:look-change    detail: { look: "hive", scope: Element | null }
 *   lbee:nav-toggle     detail: { open: boolean }
 *   lbee:copy           detail: { text: string }
 *   lbee:icons:ready    detail: { icons: number }
 *   lbee:icon:rendered  detail: { ref: string, id: string } (on the element)
 *   lbee:modal-open     detail: { id: string }
 *   lbee:modal-close    detail: { id: string }
 *   lbee:toast-show     detail: { id: string, variant: string }
 *   lbee:toast-dismiss  detail: { id: string }
 *   lbee:tabs-change    detail: { id: string }
 *   lbee:nav-group-toggle detail: { id: string, open: boolean }
 *   lbee:sidebar-collapse detail: { collapsed: boolean }
 *   lbee:sidebar-mode   detail: { mode: "expanded" | "rail" | "drawer" }
 *   lbee:slider-change  detail: { id: string, value: number | number[] }
 *   lbee:search         detail: { term: string, matches: number, total: number }
 *   lbee:password-toggle detail: { id: string, visible: boolean }
 *   lbee:dependent-fields detail: { master: string }
 *   lbee:switch-all     detail: { id: string, checked: boolean, count: number }
 *   lbee:table-sort     detail: { id: string, column: number,
 *                               direction: "ascending" | "descending" }
 *   lbee:split-button-open   detail: { id: string }
 *   lbee:split-button-close  detail: { id: string }
 *   lbee:split-button-select detail: { id: string, index: number, label: string }
 *   lbee:confirm        detail: { id: string, confirmed: boolean }
 *   lbee:popover-open   detail: { id: string }
 *   lbee:popover-close  detail: { id: string }
 *   lbee:panel-toggle   detail: { id: string, open: boolean }
 *   lbee:grid-selection detail: { id: string, count: number, total: number }
 *   lbee:tree-toggle    detail: { label: string, expanded: boolean }
 *   lbee:tree-select    detail: { label: string }
 *   lbee:menu-open      detail: { id: string }
 *   lbee:menu-close     detail: { id: string }
 *   lbee:menu-select    detail: { id: string, index: number, label: string,
 *                               value: string | null }
 *   lbee:combobox-open  detail: { id: string }
 *   lbee:combobox-close detail: { id: string }
 *   lbee:combobox-change detail: { id: string, value: string, label: string }
 *   lbee:date-change    detail: { id: string, value: string, valid: boolean }
 *   lbee:date-range-change detail: { id: string, start: string, end: string }
 *   lbee:color-field-change detail: { id: string, value: string | null, valid: boolean }
 *   lbee:dropzone-change detail: { id: string, count: number, rejected: string[] }
 *   lbee:media-field-change detail: { id: string, value: string | null,
 *                               name, type, size, width, height, duration }
 *   lbee:media-field-reject detail: { id: string, name: string,
 *                               reason: "type" | "size" | "small" | "large" | "duration" }
 *   lbee:media-field-open detail: { id: string, root: Element } — cancelable
 *   lbee:repeater-add    detail: { id: string, index: number, row: Element }
 *   lbee:repeater-remove detail: { id: string, index: number, row: Element } — cancelable
 *   lbee:repeater-move   detail: { id: string, from: number, to: number }
 *   lbee:repeater-toggle detail: { id: string, index: number, expanded: boolean }
 *   lbee:repeater-change detail: { id: string, count: number }
 *   lbee:validation-summary detail: { id: string, count: number }
 *   lbee:command        detail: { id: string, command: string | null,
 *                               href: string | null, label: string }
 */

(function () {
  "use strict";

  var MODE_STORAGE_KEY = "lbee-mode";
  /* Until 2.0 the mode was data-lbee-theme="light|dark", stored under
     "lbee-theme". Both are still read; see lazybee.mode below. */
  var LEGACY_MODE_STORAGE_KEY = "lbee-theme";

  function dispatch(name, detail) {
    document.dispatchEvent(new CustomEvent(name, { detail: detail, bubbles: true }));
  }

  /* ---------------------------------------------------------------- *
   * lazybee.mode — light/dark.
   *
   * The mode is data-lbee-mode="light|dark". data-lbee-theme names the theme
   * (hive — see lazybee.look and tokens/THEMES.md) since 1.42.
   * Until 2.0 the old spelling data-lbee-theme="light|dark" is still honoured
   * everywhere: the values do not overlap, so the attribute can mean a mode
   * or a theme without ambiguity. This module reads both and writes only
   * data-lbee-mode; setting a mode on an element that still carries the old
   * spelling removes it. lazybee.theme is this module under its old name.
   *
   * Scoped toggles: an element carrying data-lbee-mode-scope (old:
   * data-lbee-theme-scope — e.g. the WordPress adapter's .lbee-scope wrapper,
   * see WORDPRESS_ADAPTER.md) is an independent mode boundary — its own
   * [data-lbee-mode] and its own persisted preference, never
   * document.documentElement. This lets a plugin embedded in wp-admin
   * offer its own dark/light toggle without ever touching the surrounding
   * (foreign, light-only) admin shell. A toggle with no scope ancestor
   * keeps the unscoped document.documentElement behaviour.
   * ---------------------------------------------------------------- */

  var MODE_SELECTOR = '[data-lbee-mode="light"], [data-lbee-mode="dark"], [data-lbee-theme="light"], [data-lbee-theme="dark"]';

  function modeOf(el) {
    var m = el.getAttribute("data-lbee-mode");
    if (m === "light" || m === "dark") return m;
    var t = el.getAttribute("data-lbee-theme");
    return t === "light" || t === "dark" ? t : null;
  }

  function modeScopeRoot(el) {
    var scope = el && el.closest ? el.closest("[data-lbee-mode-scope], [data-lbee-theme-scope]") : null;
    return scope || document.documentElement;
  }

  function modeStorageKey(root, base) {
    if (root === document.documentElement) return base;
    var id = root.getAttribute("data-lbee-mode-scope") || root.getAttribute("data-lbee-theme-scope");
    return base + ":" + (id || "scope");
  }

  function applyMode(root, value) {
    root.setAttribute("data-lbee-mode", value);
    var legacy = root.getAttribute("data-lbee-theme");
    if (legacy === "light" || legacy === "dark") root.removeAttribute("data-lbee-theme");
  }

  var mode = {
    /** Currently effective mode for a root (default: document): "light" or "dark".
     *
     * Answers the question the way the cascade does, for any root. The
     * semantic tokens are custom properties, so they inherit: a root with
     * no explicit choice of its own renders whatever the nearest ancestor
     * with a mode resolved, and with none at all it follows tokens.css's
     * `@media (prefers-color-scheme: dark)` block. `closest` matches the
     * root itself first, so an explicit choice still wins. CSS and
     * JavaScript must not disagree about what a scope's mode is. */
    current: function (root) {
      root = root || document.documentElement;
      var node = root.closest ? root.closest(MODE_SELECTOR) : null;
      if (node) return modeOf(node);
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    },

    /** Set and persist an explicit mode on a root (default: document). */
    set: function (value, root) {
      root = root || document.documentElement;
      if (value !== "light" && value !== "dark") return;
      applyMode(root, value);
      try {
        window.localStorage.setItem(modeStorageKey(root, MODE_STORAGE_KEY), value);
      } catch (e) {
        /* Storage unavailable (private mode); the mode still applies. */
      }
      mode._syncToggles(root);
      var scope = root === document.documentElement ? null : root;
      dispatch("lbee:mode-change", { mode: value, scope: scope });
      /* Deprecated alias, until 2.0. */
      dispatch("lbee:theme-change", { theme: value, scope: scope });
    },

    /** Event handler: reads its own scope from the clicked toggle. */
    toggle: function (event) {
      var root = modeScopeRoot(event && event.currentTarget);
      mode.set(mode.current(root) === "dark" ? "light" : "dark", root);
    },

    /** Apply a persisted choice before first paint when possible. */
    restore: function (root) {
      root = root || document.documentElement;
      var stored = null;
      try {
        stored = window.localStorage.getItem(modeStorageKey(root, MODE_STORAGE_KEY)) ||
          window.localStorage.getItem(modeStorageKey(root, LEGACY_MODE_STORAGE_KEY));
      } catch (e) {
        /* ignore */
      }
      if (stored === "light" || stored === "dark") applyMode(root, stored);
    },

    _syncToggles: function (root) {
      root = root || document.documentElement;
      var dark = mode.current(root) === "dark";
      var toggles = document.querySelectorAll("[data-lbee-mode-toggle], [data-lbee-theme-toggle]");
      for (var i = 0; i < toggles.length; i++) {
        if (modeScopeRoot(toggles[i]) !== root) continue;
        toggles[i].setAttribute("aria-pressed", dark ? "true" : "false");
      }
      /* Toggle icons show the mode a click switches to:
         moon while light (go dark), sun while dark (go light). */
      var icons = document.querySelectorAll("[data-lbee-mode-icon], [data-lbee-theme-icon]");
      for (var j = 0; j < icons.length; j++) {
        if (modeScopeRoot(icons[j]) !== root) continue;
        var which = icons[j].getAttribute("data-lbee-mode-icon") || icons[j].getAttribute("data-lbee-theme-icon");
        /* .hidden is an HTMLElement-only IDL reflection; these icons are
           <svg> (SVGElement), so plain assignment silently no-ops instead
           of touching the attribute. toggleAttribute works on any Element. */
        icons[j].toggleAttribute("hidden", which === "moon" ? dark : !dark);
      }
    },

    init: function (root) {
      var toggles = (root || document).querySelectorAll("[data-lbee-mode-toggle], [data-lbee-theme-toggle]");
      var scopes = [];
      for (var i = 0; i < toggles.length; i++) {
        if (toggles[i].hasAttribute("data-lbee-bound")) continue;
        toggles[i].setAttribute("data-lbee-bound", "");
        toggles[i].addEventListener("click", mode.toggle);
        var scope = modeScopeRoot(toggles[i]);
        if (scopes.indexOf(scope) === -1) scopes.push(scope);
      }
      for (var j = 0; j < scopes.length; j++) mode._syncToggles(scopes[j]);
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.look — which look a root renders in (Lazybee in tokens.css; a later variant in tokens/themes.css).
   *
   * Lazybee is the look on every root without an attribute;
   * data-lbee-theme="hive" names it explicitly and changes nothing. The
   * module stays for a later variant: a further look is one more name in
   * LOOKS and one more block in themes.css. "base" is no longer a look
   * and is ignored.
   *
   * Independent of lazybee.mode (light/dark, data-lbee-mode). The module is
   * called look rather than theme because until 2.0 lazybee.theme is still
   * the old name of lazybee.mode.
   *
   * Persistence is opt-in per page: restore() is not called automatically,
   * because a product that ships a theme in its markup must not have a
   * visitor's old preview choice override it. Pages that offer a switch
   * call restore() (the documentation site does it inline in <head>).
   * ?lbee-theme=hive in the URL previews a theme on any page that loads
   * lazybee.js, without persisting it.
   *
   * Markup for a switch (once there is a variant): buttons carrying
   * data-lbee-theme-set="<look>"; the current one gets aria-pressed="true". Or a
   * <select data-lbee-theme-select> whose option values are the themes.
   * ---------------------------------------------------------------- */

  var LOOK_STORAGE_KEY = "lbee-look";
  var LOOKS = ["hive"];
  var LOOK_SELECTOR = LOOKS.map(function (v) { return '[data-lbee-theme="' + v + '"]'; }).join(", ");

  var look = {
    list: LOOKS.slice(),

    /** Selector matching any themed root, for layers outside a scope (Select2). */
    selector: LOOK_SELECTOR,

    /** The theme in effect for a root (default: document): nearest ancestor wins. */
    current: function (root) {
      root = root || document.documentElement;
      var el = root.closest ? root.closest(LOOK_SELECTOR) : null;
      return el ? el.getAttribute("data-lbee-theme") : "hive";
    },

    /** Apply a theme to a root. options.persist (default true) stores it. */
    set: function (value, root, options) {
      root = root || document.documentElement;
      if (LOOKS.indexOf(value) === -1) return;
      var had = root.getAttribute("data-lbee-theme");
      /* A root still carrying the old mode spelling keeps its mode, moved
         to data-lbee-mode, before the attribute is reused for the theme. */
      if (had === "light" || had === "dark") root.setAttribute("data-lbee-mode", had);
      root.setAttribute("data-lbee-theme", value);
      if (!options || options.persist !== false) {
        try {
          window.localStorage.setItem(LOOK_STORAGE_KEY, value);
        } catch (e) {
          /* Storage unavailable; the theme still applies. */
        }
      }
      look._sync();
      dispatch("lbee:look-change", { look: value, scope: root === document.documentElement ? null : root });
    },

    /** Re-apply a stored choice to the document. Opt-in, see above. */
    restore: function () {
      var stored = null;
      try {
        stored = window.localStorage.getItem(LOOK_STORAGE_KEY);
      } catch (e) {
        /* ignore */
      }
      if (stored && LOOKS.indexOf(stored) !== -1) look.set(stored, null, { persist: false });
    },

    _sync: function () {
      var buttons = document.querySelectorAll("[data-lbee-theme-set]");
      for (var i = 0; i < buttons.length; i++) {
        var value = buttons[i].getAttribute("data-lbee-theme-set");
        buttons[i].setAttribute("aria-pressed", look.current(buttons[i]) === value ? "true" : "false");
      }
      var selects = document.querySelectorAll("select[data-lbee-theme-select]");
      for (var j = 0; j < selects.length; j++) selects[j].value = look.current(selects[j]);
    },

    init: function (root) {
      var buttons = (root || document).querySelectorAll("[data-lbee-theme-set]");
      for (var i = 0; i < buttons.length; i++) {
        if (buttons[i].hasAttribute("data-lbee-bound")) continue;
        buttons[i].setAttribute("data-lbee-bound", "");
        buttons[i].addEventListener("click", function (event) {
          look.set(event.currentTarget.getAttribute("data-lbee-theme-set"));
        });
      }
      /* A <select> works the same way: its option values are the themes. */
      var selects = (root || document).querySelectorAll("select[data-lbee-theme-select]");
      for (var j = 0; j < selects.length; j++) {
        if (selects[j].hasAttribute("data-lbee-bound")) continue;
        selects[j].setAttribute("data-lbee-bound", "");
        selects[j].addEventListener("change", function (event) {
          look.set(event.currentTarget.value);
        });
      }
      look._sync();
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.timeline — writes each item's step of the signature gradient
   * (--lbee-timeline-sig, and the next item's as --lbee-timeline-sig-next) so
   * a graded theme can run the line and markers through it. Inert where
   * the theme does not grade (--lbee-timeline-graded: 0%). Hook: the class.
   * ---------------------------------------------------------------- */

  var timeline = {
    stepAt: function (t) {
      return t < 0.5
        ? "color-mix(in oklab, var(--lbee-clr-signature-mid) " + Math.round(t * 200) + "%, var(--lbee-clr-signature-start))"
        : "color-mix(in oklab, var(--lbee-clr-signature-end) " + Math.round((t - 0.5) * 200) + "%, var(--lbee-clr-signature-mid))";
    },

    update: function (list) {
      var items = [];
      for (var c = 0; c < list.children.length; c++) {
        if (list.children[c].classList.contains("lbee-timeline__item")) items.push(list.children[c]);
      }
      var n = items.length;
      for (var i = 0; i < n; i++) {
        items[i].style.setProperty("--lbee-timeline-sig", timeline.stepAt(n > 1 ? i / (n - 1) : 0));
        items[i].style.setProperty("--lbee-timeline-sig-next", timeline.stepAt(n > 1 ? Math.min(i + 1, n - 1) / (n - 1) : 0));
      }
    },

    init: function (root) {
      var lists = (root || document).querySelectorAll(".lbee-timeline");
      for (var i = 0; i < lists.length; i++) timeline.update(lists[i]);
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.meter — draws a Meter's places from its aria values.
   * Hook: data-lbee-meter on an element with role="meter",
   * aria-valuemax (places) and aria-valuenow (filled). Call
   * lazybee.meter.update(el) after changing aria-valuenow.
   * ---------------------------------------------------------------- */

  var meter = {
    MAX_PLACES: 60,

    update: function (el) {
      var max = Math.round(parseFloat(el.getAttribute("aria-valuemax")) || 0);
      var now = Math.round(parseFloat(el.getAttribute("aria-valuenow")) || 0);
      max = Math.min(Math.max(max, 0), meter.MAX_PLACES);
      while (el.firstChild) el.removeChild(el.firstChild);
      for (var i = 0; i < max; i++) {
        var place = document.createElement("span");
        place.className = "lbee-meter__place" + (i < now ? " is-on" : "");
        place.setAttribute("aria-hidden", "true");
        el.appendChild(place);
      }
    },

    init: function (root) {
      var els = (root || document).querySelectorAll("[data-lbee-meter]");
      for (var i = 0; i < els.length; i++) meter.update(els[i]);
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.progress — a Progress drawn from its aria values, and the
   * thresholds on its scale. Hook: data-lbee-progress on a .lbee-progress
   * or on a .lbee-progress-thresholds root. Sets the fill's inline size
   * from aria-valuenow / aria-valuemax (so the markup needs no style
   * attribute — a strict Content-Security-Policy allows this), places each
   * .lbee-progress-thresholds__item at its data-lbee-at, marks it
   * is-reached, and moves labels that would overlap onto a further row.
   * Call lazybee.progress.update(el) after changing a value.
   * ---------------------------------------------------------------- */

  var progress = {
    GAP: 12,

    update: function (el) {
      var bar = el.classList.contains("lbee-progress") ? el : el.querySelector(".lbee-progress");
      if (!bar) return;
      var min = parseFloat(bar.getAttribute("aria-valuemin")) || 0;
      var max = parseFloat(bar.getAttribute("aria-valuemax"));
      var now = parseFloat(bar.getAttribute("aria-valuenow")) || 0;
      if (!(max > min)) max = min + 1;
      var share = function (v) { return Math.min(Math.max((v - min) / (max - min), 0), 1); };

      var fill = bar.querySelector(".lbee-progress__fill");
      if (fill) fill.style.inlineSize = (share(now) * 100).toFixed(3) + "%";

      var list = el.querySelector(".lbee-progress-thresholds__list");
      if (!list) return;
      var items = list.querySelectorAll(".lbee-progress-thresholds__item");
      var width = list.parentNode.getBoundingClientRect().width;
      if (!items.length || !width) return;

      list.classList.add("is-placed");
      var rows = [];
      var rowH = 0;
      var placed = [];
      for (var i = 0; i < items.length; i++) {
        var item = items[i];
        var at = parseFloat(item.getAttribute("data-lbee-at"));
        if (isNaN(at)) continue;
        var pos = share(at);
        item.style.setProperty("--lbee-at", (pos * 100).toFixed(3) + "%");
        item.classList.toggle("is-reached", now >= at);
        item.style.setProperty("--lbee-row", "0");
        placed.push({ el: item, x: pos * width });
      }
      placed.sort(function (a, b) { return a.x - b.x; });

      /* Row 0 first. Two labels that collide there are tried once more
         as a pair — the earlier one ending at its tick, the later one
         starting at its own — before the later one drops to a new row,
         because a tick from a lower row would cross the label above it. */
      var last = [];
      var boxAt = function (x, w, align) {
        var l = align === "end" ? x - w : align === "start" ? x : x - w / 2;
        return Math.min(Math.max(l, 0), width - w);
      };
      var alignAt = function (x, w, align) {
        var l = align === "end" ? x - w : align === "start" ? x : x - w / 2;
        if (l < 0) return "start";
        if (l + w > width) return "end";
        return align;
      };
      for (var j = 0; j < placed.length; j++) {
        var p = placed[j];
        var box = p.el.getBoundingClientRect();
        p.w = box.width;
        rowH = Math.max(rowH, box.height);
        p.align = alignAt(p.x, p.w, "center");
        p.left = boxAt(p.x, p.w, p.align);
        var row = 0;
        for (;;) {
          var prev = last[row];
          if (!prev || prev.left + prev.w + progress.GAP <= p.left) break;
          if (row === 0 && prev.align !== "end") {
            var pAlign = alignAt(prev.x, prev.w, "end");
            var pLeft = boxAt(prev.x, prev.w, pAlign);
            var before = prev.before;
            var myAlign = alignAt(p.x, p.w, "start");
            var myLeft = boxAt(p.x, p.w, myAlign);
            if ((!before || before.left + before.w + progress.GAP <= pLeft) && p.x - prev.x >= 4 && pLeft + prev.w <= myLeft) {
              prev.align = pAlign; prev.left = pLeft;
              prev.el.setAttribute("data-align", pAlign);
              p.align = myAlign; p.left = myLeft;
              break;
            }
          }
          row++;
        }
        p.before = last[row];
        last[row] = p;
        p.el.setAttribute("data-align", p.align);
        p.el.style.setProperty("--lbee-row", String(row));
        rows[row] = true;
      }
      var rowPx = rowH + 4;
      list.style.setProperty("--lbee-row-h", rowPx + "px");
      list.style.blockSize = (rows.length * rowPx) + "px";
    },

    init: function (root) {
      var els = (root || document).querySelectorAll("[data-lbee-progress]");
      for (var i = 0; i < els.length; i++) progress.update(els[i]);
      if (!progress._bound && els.length && typeof ResizeObserver === "function") {
        progress._bound = true;
        var ro = new ResizeObserver(function (entries) {
          for (var k = 0; k < entries.length; k++) {
            var host = entries[k].target.closest("[data-lbee-progress]");
            if (host) progress.update(host);
          }
        });
        for (var n = 0; n < els.length; n++) ro.observe(els[n]);
        progress._observer = ro;
      } else if (progress._observer) {
        for (var m = 0; m < els.length; m++) progress._observer.observe(els[m]);
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.appShell — off-canvas sidebar below the large breakpoint.
   *
   * Markup contract:
   *   <div class="lbee-app-shell" data-lbee-app-shell>
   *     <button data-lbee-nav-toggle aria-expanded="false" aria-controls="…">
   *     <nav class="lbee-app-shell__sidebar" id="…">
   *     <div class="lbee-app-shell__scrim" data-lbee-scrim hidden>
   *
   * The toggle may sit outside the shell, as long as its aria-controls
   * names the sidebar's id — see the constructor.
   * ---------------------------------------------------------------- */

  function AppShell(root) {
    this.root = root;
    this.sidebar = root.querySelector(".lbee-app-shell__sidebar");
    this.scrim = root.querySelector("[data-lbee-scrim]");
    this.toggle = root.querySelector("[data-lbee-nav-toggle]");

    /*
     * The toggle does not have to live inside the shell. In wp-admin the
     * Topbar is a sibling of the sidebar+main row rather than its
     * ancestor (WordPress owns the page shell there), so the button sits
     * outside root entirely. Its aria-controls already names the sidebar
     * — it has to, for assistive tech — so that is what resolves it,
     * rather than widening the search to the whole document and picking
     * up a second shell's toggle by accident.
     */
    if (!this.toggle && this.sidebar && this.sidebar.id) {
      this.toggle = document.querySelector(
        '[data-lbee-nav-toggle][aria-controls="' + this.sidebar.id + '"]'
      );
    }

    this.open = false;

    this._onKeydown = this._onKeydown.bind(this);

    if (!this.toggle || !this.sidebar) return;

    var self = this;
    this.toggle.addEventListener("click", function () {
      self.open ? self.close() : self.show();
    });
    if (this.scrim) {
      this.scrim.hidden = false;
      this.scrim.addEventListener("click", function () {
        self.close();
      });
    }
    /* Close after in-page navigation so the drawer never lingers. */
    this.sidebar.addEventListener("click", function (event) {
      if (event.target.closest("a") && self.open) self.close();
    });
  }

  AppShell.prototype.show = function () {
    this.open = true;
    this.root.classList.add("lbee-app-shell--nav-open");
    this.toggle.setAttribute("aria-expanded", "true");
    document.addEventListener("keydown", this._onKeydown);
    var first = this.sidebar.querySelector("a, button, [tabindex]");
    if (first) first.focus();
    dispatch("lbee:nav-toggle", { open: true });
  };

  AppShell.prototype.close = function () {
    if (!this.open) return;
    this.open = false;
    this.root.classList.remove("lbee-app-shell--nav-open");
    this.toggle.setAttribute("aria-expanded", "false");
    document.removeEventListener("keydown", this._onKeydown);
    this.toggle.focus();
    dispatch("lbee:nav-toggle", { open: false });
  };

  AppShell.prototype.destroy = function () {
    this.close();
  };

  AppShell.prototype._onKeydown = function (event) {
    if (event.key === "Escape") this.close();
  };

  var appShell = {
    instances: [],

    init: function (root) {
      var shells = (root || document).querySelectorAll("[data-lbee-app-shell]");
      for (var i = 0; i < shells.length; i++) {
        if (shells[i].hasAttribute("data-lbee-bound")) continue;
        shells[i].setAttribute("data-lbee-bound", "");
        appShell.instances.push(new AppShell(shells[i]));
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * copyButton — the ghost "Copy" button Code Block and Code Editor
   * both put in their header. Internal, not part of the public API.
   *
   * Shared rather than written twice: the two components copy the same
   * kind of text into the same clipboard and dispatch the same lbee:copy
   * event, and the only reason they differ at all is where the text
   * comes from — a <code> element in one, a <textarea> value in the
   * other. Hence the getText callback.
   *
   * The labels are the one piece of text these components emit, so they
   * follow 07_CODE_RULES: whole strings from data-rl-* attributes on the
   * component root, defaulting to the English the button would otherwise
   * hardcode.
   * ---------------------------------------------------------------- */

  var copyButton = {
    create: function (host, getText) {
      if (!navigator.clipboard) return null;

      var label = host.getAttribute("data-lbee-copy-label") || "Copy";
      var labelCopied = host.getAttribute("data-lbee-copy-label-copied") || "Copied";
      var button = document.createElement("button");
      var timer = null;

      button.type = "button";
      button.className = "lbee-button lbee-button--ghost lbee-button--sm";
      button.textContent = label;
      button.addEventListener("click", function () {
        var text = getText();
        navigator.clipboard.writeText(text).then(function () {
          button.textContent = labelCopied;
          dispatch("lbee:copy", { text: text });
          if (timer) window.clearTimeout(timer);
          timer = window.setTimeout(function () {
            button.textContent = label;
          }, 2000);
        });
      });

      return button;
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.codeBlock — syntax highlighting (vendored Highlight.js,
   * src/js/vendor/highlightjs/) plus a copy button on code blocks.
   * ---------------------------------------------------------------- */

  var codeBlock = {
    init: function (root) {
      var blocks = (root || document).querySelectorAll("[data-lbee-code-block]");
      for (var i = 0; i < blocks.length; i++) {
        codeBlock._enhance(blocks[i]);
      }
    },

    _enhance: function (block) {
      if (block.hasAttribute("data-lbee-bound")) return;
      block.setAttribute("data-lbee-bound", "");

      var code = block.querySelector("code");
      if (!code) return;

      /* Syntax highlighting: the vendored Highlight.js (window.hljs,
       * src/js/vendor/highlightjs/) respects an existing language-xxx
       * class on <code> and otherwise auto-detects — either way this is
       * a pure enhancement, the block is fully readable plain text
       * without it. Independent of the copy button below (unlike the
       * clipboard check that used to gate this whole method). */
      if (window.hljs) {
        window.hljs.highlightElement(code);
      }

      /* Line numbers (--numbered): one gutter entry per logical line,
       * built once — the block is static. aria-hidden and unselectable,
       * so copying stays clean; without JavaScript the code simply shows
       * without numbers, a pure enhancement like the rest. */
      if (block.classList.contains("lbee-code-block--numbered") &&
          !block.querySelector(".lbee-code-block__gutter")) {
        var lines = code.textContent.replace(/\n$/, "").split("\n").length;
        var gutter = document.createElement("span");
        gutter.className = "lbee-code-block__gutter";
        gutter.setAttribute("aria-hidden", "true");
        for (var n = 1; n <= lines; n++) {
          var line = document.createElement("span");
          line.className = "lbee-code-block__line";
          line.textContent = String(n);
          gutter.appendChild(line);
        }
        code.parentNode.insertBefore(gutter, code);
      }

      var header = block.querySelector(".lbee-code-block__header");
      if (!header) return; /* copy button is its own enhancement */

      var button = copyButton.create(block, function () {
        return code.textContent;
      });
      if (button) header.appendChild(button);
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.codeEditor — an editable code field with a line-number
   * gutter and the same syntax highlighting as Code Block.
   * Specification: /specifications/v1.0/components/forms/code-editor.md
   *
   * The control is a real <textarea>: it submits, validates, autofills
   * and is announced like any other multi-line field. Highlighting is a
   * <pre aria-hidden="true"> painted underneath it, and the gutter a
   * third layer beside both — the textarea itself only goes transparent
   * once those layers exist, so a page without JavaScript (or without
   * the vendored Highlight.js) still shows plain, editable code.
   * ---------------------------------------------------------------- */

  var codeEditor = {
    _states: new WeakMap(),

    /** Enhance every [data-lbee-code-editor] inside root (default: document). */
    init: function (root) {
      var editors = (root || document).querySelectorAll("[data-lbee-code-editor]");
      for (var i = 0; i < editors.length; i++) {
        codeEditor._enhance(editors[i]);
      }
    },

    /**
     * Re-read the textarea and redraw both layers. A host that sets
     * .value programmatically needs this: assigning to .value fires no
     * input event, so nothing else would ever notice.
     */
    refresh: function (target) {
      var scope = target && target.nodeType === 1 ? target : document;
      var editors = scope.matches && scope.matches("[data-lbee-code-editor]")
        ? [scope]
        : scope.querySelectorAll("[data-lbee-code-editor]");

      for (var i = 0; i < editors.length; i++) {
        var state = codeEditor._states.get(editors[i]);
        if (state) codeEditor._render(state);
      }
    },

    _enhance: function (editor) {
      if (editor.hasAttribute("data-lbee-bound")) return;

      var input = editor.querySelector(".lbee-code-editor__input");
      if (!input) return;
      editor.setAttribute("data-lbee-bound", "");

      var body = document.createElement("div");
      var gutter = document.createElement("div");
      var area = document.createElement("div");
      var highlight = document.createElement("pre");
      var code = document.createElement("code");

      body.className = "lbee-code-editor__body";
      gutter.className = "lbee-code-editor__gutter";
      gutter.setAttribute("aria-hidden", "true");
      area.className = "lbee-code-editor__area";
      highlight.className = "lbee-code-editor__highlight";
      /* Hidden from assistive technology on purpose: it is the same text
         the textarea already exposes, in the same order, only cut into
         spans. Announcing it twice is the whole cost and none of the
         benefit. */
      highlight.setAttribute("aria-hidden", "true");
      highlight.appendChild(code);

      input.parentNode.insertBefore(body, input);
      body.appendChild(gutter);
      body.appendChild(area);
      area.appendChild(highlight);
      area.appendChild(input);

      var state = {
        editor: editor,
        input: input,
        gutter: gutter,
        highlight: highlight,
        code: code,
        language: codeEditor._language(editor, input),
        indent: codeEditor._indentUnit(editor),
        lines: -1,
        frame: 0,
        escaped: false
      };
      if (state.language) code.className = "language-" + state.language;
      codeEditor._states.set(editor, state);

      input.addEventListener("input", function () {
        codeEditor._schedule(state);
      });

      /* Both layers scroll with the control they sit behind. They are
         never scrolled by the user directly (overflow: hidden), so this
         is the only thing that moves them. */
      input.addEventListener("scroll", function () {
        highlight.scrollTop = input.scrollTop;
        highlight.scrollLeft = input.scrollLeft;
        gutter.scrollTop = input.scrollTop;
      });

      input.addEventListener("change", function () {
        dispatch("lbee:code-editor-change", {
          id: input.id || editor.id || "",
          language: state.language,
          lines: state.lines
        });
      });

      /* Dragging the resize handle, zooming, or a late-loading font all
         change the control's height without an input event. Where
         ResizeObserver is missing, the height still follows every edit —
         only a drag leaves the gutter a few pixels short until the next
         keystroke. */
      if (typeof window.ResizeObserver !== "undefined") {
        new window.ResizeObserver(function () {
          codeEditor._fit(state);
        }).observe(input);
      }

      if ((editor.getAttribute("data-lbee-code-editor-tab") || "") === "indent") {
        codeEditor._bindTab(state);
      }

      codeEditor._render(state);

      var header = editor.querySelector(".lbee-code-editor__header");
      if (!header) return;

      var button = copyButton.create(editor, function () {
        return input.value;
      });
      if (button) header.appendChild(button);
    },

    /**
     * The language to highlight as. Explicit wins; otherwise Highlight.js
     * auto-detects ONCE, on the content the editor loaded with, and that
     * answer is kept. Re-detecting per keystroke would let a half-typed
     * line reclassify the whole document and repaint it in a different
     * palette while someone is reading it.
     */
    _language: function (editor, input) {
      var explicit = editor.getAttribute("data-lbee-code-editor-language") || "";
      if (explicit) return explicit;
      if (!window.hljs || !input.value) return "";

      var detected = window.hljs.highlightAuto(input.value);
      return detected && detected.language ? detected.language : "";
    },

    /**
     * Spaces per indent level, or a real tab. Default: two spaces.
     * A declared width also becomes the rendered tab width, so a file
     * that already uses tabs lines up with what this field inserts.
     */
    _indentUnit: function (editor) {
      var raw = editor.getAttribute("data-lbee-code-editor-indent") || "";
      if (raw === "tab") return "\t";

      var width = parseInt(raw, 10);
      if (!width || width < 1 || width > 8) return "  ";

      editor.style.setProperty("--lbee-code-editor-tab-size", String(width));
      return new Array(width + 1).join(" ");
    },

    /* Coalesce to one repaint per frame: highlighting a long document on
       every keystroke is work nobody sees. */
    _schedule: function (state) {
      if (state.frame) return;
      if (!window.requestAnimationFrame) {
        codeEditor._render(state);
        return;
      }
      state.frame = window.requestAnimationFrame(function () {
        state.frame = 0;
        codeEditor._render(state);
      });
    },

    _render: function (state) {
      var text = state.input.value;
      var hljs = window.hljs;

      /* The trailing newline is not cosmetic: a <pre> drops its final
         line break, so an editor whose last line is empty would draw the
         caret against a layer one line shorter than the text. */
      if (hljs && state.language && hljs.getLanguage(state.language)) {
        state.code.innerHTML =
          hljs.highlight(text, { language: state.language, ignoreIllegals: true }).value + "\n";
      } else {
        state.code.textContent = text + "\n";
      }

      var lines = text.split("\n").length;
      if (lines !== state.lines) {
        var markup = "";
        for (var i = 1; i <= lines; i++) {
          markup += '<span class="lbee-code-editor__line">' + i + "</span>";
        }
        state.gutter.innerHTML = markup;
        state.lines = lines;
      }

      codeEditor._fit(state);

      state.highlight.scrollTop = state.input.scrollTop;
      state.highlight.scrollLeft = state.input.scrollLeft;
      state.gutter.scrollTop = state.input.scrollTop;
    },

    /*
     * The gutter's height is written, not inherited, and that is the one
     * place this component cannot stay declarative.
     *
     * The gutter is a grid item holding one row per line, so its own
     * content is what a grid row sizes itself to: at 40 lines in a
     * ten-row field, the track grew to 40 rows, the frame grew with it,
     * and the editor stopped scrolling and started stretching down the
     * page. The height it should have is the control's — the only
     * element here whose size the user set, through `rows` or by
     * dragging — and no CSS length expresses "as tall as my sibling's
     * content-driven height" without the sibling's content being what
     * grows the row again.
     */
    _fit: function (state) {
      state.gutter.style.height = state.input.offsetHeight + "px";
    },

    /*
     * Tab as indentation, opt-in — because taking Tab away from a
     * keyboard user is a keyboard trap (WCAG 2.1.2) unless there is a
     * documented way out. The way out is Escape: it arms the next Tab to
     * move focus, exactly once, which is the same contract CodeMirror and
     * Monaco settled on. Editors that do not need indentation should not
     * opt in at all, and then Tab never stops meaning "next field".
     */
    _bindTab: function (state) {
      state.input.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          state.escaped = true;
          return; /* not swallowed: an Escape also belongs to any dialog around us */
        }

        if (event.key !== "Tab") {
          state.escaped = false;
          return;
        }

        if (state.escaped) {
          state.escaped = false;
          return; /* let it move focus */
        }

        event.preventDefault();
        codeEditor._indent(state, event.shiftKey);
      });

      state.input.addEventListener("blur", function () {
        state.escaped = false;
      });
    },

    _indent: function (state, outdent) {
      var input = state.input;
      var unit = state.indent;
      var value = input.value;
      var start = input.selectionStart;
      var end = input.selectionEnd;
      var lineStart = value.lastIndexOf("\n", start - 1) + 1;

      /* A caret with nothing selected indents where it stands; anything
         else re-indents every line it touches, including the first,
         which the selection usually starts in the middle of. */
      if (start === end && !outdent) {
        codeEditor._insert(input, unit);
        return;
      }

      var blockEnd = value.indexOf("\n", end);
      if (blockEnd === -1) blockEnd = value.length;

      var lines = value.slice(lineStart, blockEnd).split("\n");
      var first = 0;
      var total = 0;

      for (var i = 0; i < lines.length; i++) {
        var change = 0;
        if (outdent) {
          var leading = /^[ \t]+/.exec(lines[i]);
          if (leading) {
            var cut = leading[0].charAt(0) === "\t" ? 1 : Math.min(unit.length, leading[0].length);
            lines[i] = lines[i].slice(cut);
            change = -cut;
          }
        } else {
          lines[i] = unit + lines[i];
          change = unit.length;
        }
        if (i === 0) first = change;
        total += change;
      }

      input.setSelectionRange(lineStart, blockEnd);
      codeEditor._insert(input, lines.join("\n"));
      input.setSelectionRange(Math.max(lineStart, start + first), end + total);
    },

    /*
     * execCommand is deprecated and still the only way to write into a
     * textarea without discarding the browser's undo stack. An editor
     * whose Ctrl+Z does nothing is worse than one built on a deprecated
     * call, so it is tried first and setRangeText catches the day it
     * stops working.
     */
    _insert: function (input, text) {
      var inserted = false;
      try {
        inserted = document.execCommand("insertText", false, text);
      } catch (error) {
        inserted = false;
      }
      if (inserted) return;

      var start = input.selectionStart;
      var end = input.selectionEnd;
      input.setRangeText(text, start, end, "end");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.icons — unified icon rendering.
   * Specification: /specifications/v1.0/icons/ICON_SYSTEM.md
   *
   * Icon references: system alias ("close") or full ID
   * ("placeholder:outline:cross"). The registry (icons.json) is fetched
   * lazily on first use. Static markup (inline SVG, sprite <use>) works
   * without this module — enhancement only.
   *
   * Markup contract:
   *   <span data-lbee-icon="close"></span>
   *   <span data-lbee-icon="placeholder:outline:star"
   *         data-lbee-icon-size="lg"
   *         data-lbee-icon-label="Favorite"></span>
   * ---------------------------------------------------------------- */

  var SVG_NS = "http://www.w3.org/2000/svg";

  var icons = {
    /** Base URL of the icon assets, relative to the page. */
    base: "src/icons/",

    _registryPromise: null,
    _registry: null,
    _fileCache: {},

    configure: function (options) {
      if (options && options.base) icons.base = options.base;
    },

    /** Fetch and index the registry once; resolves to the registry. */
    load: function () {
      if (!icons._registryPromise) {
        /* no-cache = revalidate via ETag so a regenerated registry is
           picked up without hard reloads. */
        icons._registryPromise = window
          .fetch(icons.base + "icons.json", { cache: "no-cache" })
          .then(function (response) {
            if (!response.ok) throw new Error("icons.json: " + response.status);
            return response.json();
          })
          .then(function (registry) {
            registry._byId = {};
            for (var i = 0; i < registry.icons.length; i++) {
              registry._byId[registry.icons[i].id] = registry.icons[i];
            }
            icons._registry = registry;
            dispatch("lbee:icons:ready", { icons: registry.icons.length });
            return registry;
          });
      }
      return icons._registryPromise;
    },

    /**
     * Alias or full ID → registry entry (null when unknown).
     * Synchronous; requires the registry (use load() or lbee:icons:ready).
     */
    resolve: function (ref) {
      var registry = icons._registry;
      if (!registry || !ref) return null;
      var id = registry.aliases[ref] || ref;
      return registry._byId[id] || null;
    },

    /**
     * Render an icon as an <svg class="lbee-icon"> element.
     * options: { size: "sm"|"lg"|"xl", label: string, class: string }
     * Returns a Promise resolving to the SVG element.
     */
    render: function (ref, options) {
      options = options || {};
      return icons.load().then(function () {
        var entry = icons.resolve(ref);
        if (!entry) throw new Error("Unknown icon: " + ref);
        return icons._fetchFile(entry.file).then(function (source) {
          return icons._build(entry, source, options);
        });
      });
    },

    _fetchFile: function (file) {
      if (!icons._fileCache[file]) {
        icons._fileCache[file] = window
          .fetch(icons.base + file)
          .then(function (response) {
            if (!response.ok) throw new Error(file + ": " + response.status);
            return response.text();
          });
      }
      return icons._fileCache[file];
    },

    _build: function (entry, source, options) {
      var parsed = new window.DOMParser().parseFromString(source, "image/svg+xml");
      var root = parsed.documentElement;
      var svg = document.createElementNS(SVG_NS, "svg");

      for (var i = 0; i < root.attributes.length; i++) {
        var attr = root.attributes[i];
        if (attr.name === "xmlns") continue;
        svg.setAttribute(attr.name, attr.value);
      }
      while (root.firstChild) svg.appendChild(root.firstChild);

      var className = "lbee-icon";
      if (options.size === "sm" || options.size === "lg" || options.size === "xl") {
        className += " lbee-icon--" + options.size;
      }
      if (options["class"]) className += " " + options["class"];
      svg.setAttribute("class", className);

      if (options.label) {
        svg.setAttribute("role", "img");
        svg.setAttribute("aria-label", options.label);
      } else {
        svg.setAttribute("aria-hidden", "true");
      }
      return svg;
    },

    /** Replace all [data-lbee-icon] placeholders inside root. */
    enhance: function (root) {
      var nodes = (root || document).querySelectorAll("[data-lbee-icon]");
      for (var i = 0; i < nodes.length; i++) {
        icons._enhanceOne(nodes[i]);
      }
    },

    _enhanceOne: function (node) {
      if (node.hasAttribute("data-lbee-bound")) return;
      node.setAttribute("data-lbee-bound", "");
      var ref = node.getAttribute("data-lbee-icon");
      icons
        .render(ref, {
          size: node.getAttribute("data-lbee-icon-size"),
          label: node.getAttribute("data-lbee-icon-label"),
          "class": node.getAttribute("class")
        })
        .then(function (svg) {
          var entry = icons.resolve(ref);
          node.parentNode.replaceChild(svg, node);
          svg.dispatchEvent(
            new CustomEvent("lbee:icon:rendered", {
              detail: { ref: ref, id: entry.id },
              bubbles: true
            })
          );
        })
        .catch(function (error) {
          /* Leave the placeholder untouched — enhancement only. */
          if (window.console) console.warn("lazybee.icons:", error.message);
        });
    },

    init: function (root) {
      if (!window.fetch || !window.DOMParser) return; /* enhancement only */
      if ((root || document).querySelector("[data-lbee-icon]")) {
        icons.enhance(root);
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.modal — native <dialog> open/close with a JS-driven
   * entrance/exit transition and focus restoration.
   * Specification: /specifications/v1.0/components/feedback/modal.md
   *
   * Markup contract:
   *   <button data-lbee-modal-open="my-modal">Open</button>
   *   <dialog class="lbee-modal" id="my-modal" aria-labelledby="my-modal-title">
   *     <div class="lbee-modal__header">…</div>
   *     <div class="lbee-modal__body">…</div>
   *     <div class="lbee-modal__footer">
   *       <button data-lbee-modal-close>Cancel</button>
   *     </div>
   *   </dialog>
   * ---------------------------------------------------------------- */

  var modal = {
    _triggers: new WeakMap(),

    _resolve: function (ref) {
      if (typeof ref === "string") return document.getElementById(ref);
      return ref || null;
    },

    open: function (ref) {
      var dialog = modal._resolve(ref);
      if (!dialog || dialog.open) return;
      modal._triggers.set(dialog, document.activeElement);
      dialog.showModal();
      /* Next frame: trigger the CSS transition from the closed state. */
      window.requestAnimationFrame(function () {
        dialog.classList.add("lbee-modal--visible");
      });
      dispatch("lbee:modal-open", { id: dialog.id });
    },

    close: function (ref) {
      var dialog = modal._resolve(ref);
      if (!dialog || !dialog.open) return;
      modal._playExit(dialog);
    },

    _playExit: function (dialog) {
      if (!dialog.classList.contains("lbee-modal--visible")) {
        dialog.close();
        return;
      }
      var finished = false;
      var finish = function () {
        if (finished) return;
        finished = true;
        dialog.removeEventListener("transitionend", onTransitionEnd);
        window.clearTimeout(fallback);
        if (dialog.open) dialog.close();
      };
      var onTransitionEnd = function (event) {
        if (event.target === dialog) finish();
      };
      /* Fallback in case no transition property actually changes value
         (e.g. an already-reduced-motion 0ms duration in some browsers). */
      var fallback = window.setTimeout(finish, 300);
      dialog.addEventListener("transitionend", onTransitionEnd);
      dialog.classList.remove("lbee-modal--visible");
    },

    _isOutsideClick: function (dialog, event) {
      var rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    },

    init: function (root) {
      var scope = root || document;

      var openTriggers = scope.querySelectorAll("[data-lbee-modal-open]");
      for (var i = 0; i < openTriggers.length; i++) {
        if (openTriggers[i].hasAttribute("data-lbee-bound")) continue;
        openTriggers[i].setAttribute("data-lbee-bound", "");
        (function (trigger) {
          trigger.addEventListener("click", function () {
            modal.open(trigger.getAttribute("data-lbee-modal-open"));
          });
        })(openTriggers[i]);
      }

      var closeTriggers = scope.querySelectorAll("[data-lbee-modal-close]");
      for (var j = 0; j < closeTriggers.length; j++) {
        if (closeTriggers[j].hasAttribute("data-lbee-bound")) continue;
        closeTriggers[j].setAttribute("data-lbee-bound", "");
        (function (trigger) {
          trigger.addEventListener("click", function () {
            var dialog = trigger.closest(".lbee-modal");
            if (dialog) modal.close(dialog);
          });
        })(closeTriggers[j]);
      }

      var dialogs = scope.querySelectorAll(".lbee-modal");
      for (var k = 0; k < dialogs.length; k++) {
        if (dialogs[k].hasAttribute("data-lbee-bound")) continue;
        dialogs[k].setAttribute("data-lbee-bound", "");
        (function (dialog) {
          /* Escape fires 'cancel' synchronously; run the exit transition
             instead of letting the platform close it instantly. */
          dialog.addEventListener("cancel", function (event) {
            event.preventDefault();
            modal._playExit(dialog);
          });
          /* Click outside the panel's box (i.e. on the backdrop). */
          dialog.addEventListener("click", function (event) {
            if (modal._isOutsideClick(dialog, event)) modal.close(dialog);
          });
          /* Fires once .close() actually runs, however it was triggered. */
          dialog.addEventListener("close", function () {
            dialog.classList.remove("lbee-modal--visible");
            var trigger = modal._triggers.get(dialog);
            modal._triggers.delete(dialog);
            if (trigger && typeof trigger.focus === "function") trigger.focus();
            dispatch("lbee:modal-close", { id: dialog.id });
          });
        })(dialogs[k]);
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.toast — transient notifications, stacked in a corner region.
   * Specification: /specifications/v1.0/components/feedback/toast.md
   *
   * A toast is visible by default so a server-rendered flash message
   * works without JavaScript; .lbee-toast--hidden is only ever added
   * transiently to animate an entrance or exit (see toast.css).
   *
   * Markup contract (static, works without JS):
   *   <div class="lbee-toast-region" data-lbee-toast-region>
   *     <div class="lbee-toast lbee-toast--success" role="status"
   *          data-lbee-toast-duration="5000">
   *       <p class="lbee-toast__body">Settings saved.</p>
   *       <button data-lbee-toast-close aria-label="Dismiss">…</button>
   *     </div>
   *   </div>
   * ---------------------------------------------------------------- */

  var toast = {
    DEFAULT_DURATION: 5000,
    _counter: 0,

    _nextId: function () {
      toast._counter += 1;
      return "lbee-toast-" + toast._counter;
    },

    _region: function () {
      var region = document.querySelector("[data-lbee-toast-region]");
      if (!region) {
        region = document.createElement("div");
        region.className = "lbee-toast-region";
        region.setAttribute("data-lbee-toast-region", "");
        region.setAttribute("aria-label", "Notifications");
        document.body.appendChild(region);
      }
      toast._ensurePopover(region);
      return region;
    },

    /** Lift the region into the top layer so it stacks above an open
     *  Modal, matching --lbee-z-toast being defined above --lbee-z-overlay. */
    _ensurePopover: function (region) {
      if (region.hasAttribute("data-lbee-popover-bound")) return;
      region.setAttribute("data-lbee-popover-bound", "");
      if (typeof region.showPopover !== "function") return;
      region.setAttribute("popover", "manual");
      try {
        region.showPopover();
      } catch (e) {
        /* Already shown, or an unsupported edge case; the region still
           works as a normal fixed-position stack. */
      }
    },

    show: function (options) {
      options = options || {};
      var region = toast._region();
      var el = toast._build(options);
      el.classList.add("lbee-toast--hidden");
      region.appendChild(el);
      toast._enhance(el, options.duration);
      window.requestAnimationFrame(function () {
        el.classList.remove("lbee-toast--hidden");
      });
      dispatch("lbee:toast-show", { id: el.id, variant: options.variant || "neutral" });
      return el;
    },

    _build: function (options) {
      var variant = options.variant || "neutral";
      var el = document.createElement("div");
      el.id = toast._nextId();
      el.className = "lbee-toast" + (variant === "neutral" ? "" : " lbee-toast--" + variant);
      el.setAttribute("role", variant === "danger" ? "alert" : "status");
      if (options.duration != null) {
        el.setAttribute("data-lbee-toast-duration", String(options.duration));
      }

      var body = document.createElement("p");
      body.className = "lbee-toast__body";
      body.textContent = options.message || "";
      el.appendChild(body);

      if (options.action && options.action.label) {
        var action = document.createElement("button");
        action.type = "button";
        action.className = "lbee-button lbee-button--ghost lbee-button--sm lbee-toast__action";
        action.textContent = options.action.label;
        action.addEventListener("click", function () {
          if (typeof options.action.onClick === "function") options.action.onClick();
          toast.dismiss(el);
        });
        el.appendChild(action);
      }

      if (options.dismissible !== false) {
        el.appendChild(toast._closeButton());
      }

      return el;
    },

    _closeButton: function () {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "lbee-button lbee-button--ghost lbee-button--icon lbee-toast__close";
      button.setAttribute("data-lbee-toast-close", "");
      button.setAttribute("aria-label", "Dismiss");

      var icon = document.createElementNS(SVG_NS, "svg");
      icon.setAttribute("class", "lbee-button__icon");
      icon.setAttribute("viewBox", "0 0 24 24");
      icon.setAttribute("fill", "none");
      icon.setAttribute("stroke", "currentColor");
      icon.setAttribute("stroke-width", "1.5");
      icon.setAttribute("aria-hidden", "true");
      var path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      path.setAttribute("d", "M6 18 18 6M6 6l12 12");
      icon.appendChild(path);
      button.appendChild(icon);
      return button;
    },

    dismiss: function (ref) {
      var el = typeof ref === "string" ? document.getElementById(ref) : ref;
      if (!el || !el.parentNode) return;
      toast._clearTimer(el);
      if (el.classList.contains("lbee-toast--hidden")) {
        el.remove();
        return;
      }
      var finished = false;
      var fallback = window.setTimeout(finish, 300);
      var onTransitionEnd = function (event) {
        if (event.target === el) finish();
      };
      function finish() {
        if (finished) return;
        finished = true;
        el.removeEventListener("transitionend", onTransitionEnd);
        window.clearTimeout(fallback);
        if (el.parentNode) el.remove();
        dispatch("lbee:toast-dismiss", { id: el.id });
      }
      el.addEventListener("transitionend", onTransitionEnd);
      el.classList.add("lbee-toast--hidden");
    },

    _clearTimer: function (el) {
      if (el._rlToastTimer) {
        window.clearTimeout(el._rlToastTimer);
        el._rlToastTimer = null;
      }
    },

    _startTimer: function (el, duration) {
      toast._clearTimer(el);
      if (!duration || duration === Infinity) return;
      el._rlToastTimer = window.setTimeout(function () {
        toast.dismiss(el);
      }, duration);
    },

    _enhance: function (el, duration) {
      if (el.hasAttribute("data-lbee-bound")) return;
      el.setAttribute("data-lbee-bound", "");

      var attrDuration = el.getAttribute("data-lbee-toast-duration");
      var resolvedDuration =
        duration != null
          ? duration
          : attrDuration != null
          ? Number(attrDuration)
          : toast.DEFAULT_DURATION;

      var closeButton = el.querySelector("[data-lbee-toast-close]");
      if (closeButton) {
        closeButton.addEventListener("click", function () {
          toast.dismiss(el);
        });
      }

      el.addEventListener("mouseenter", function () {
        toast._clearTimer(el);
      });
      el.addEventListener("mouseleave", function () {
        toast._startTimer(el, resolvedDuration);
      });
      el.addEventListener("focusin", function () {
        toast._clearTimer(el);
      });
      el.addEventListener("focusout", function () {
        toast._startTimer(el, resolvedDuration);
      });

      toast._startTimer(el, resolvedDuration);
    },

    /** Enhance any server-rendered toasts already in root (default: document). */
    init: function (root) {
      var scope = root || document;
      var region = scope.querySelector("[data-lbee-toast-region]");
      if (!region) return;
      toast._ensurePopover(region);
      var toasts = region.querySelectorAll(".lbee-toast");
      for (var i = 0; i < toasts.length; i++) {
        if (!toasts[i].id) toasts[i].id = toast._nextId();
        toast._enhance(toasts[i]);
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.tabs — ARIA APG tab panel switching (automatic activation).
   * Specification: /specifications/v1.0/components/navigation/tabs.md
   *
   * This is the "panel" mode of Tabs (role="tablist"/"tab"/"tabpanel",
   * client-side switching) as opposed to the default "link" mode (real
   * navigation, no JavaScript). Without this module every panel is
   * visible, stacked in document order — no content is ever hidden
   * behind inert JavaScript-only controls.
   *
   * Markup contract:
   *   <div data-lbee-tabs>
   *     <div class="lbee-tabs" role="tablist" aria-label="…">
   *       <button class="lbee-tab" role="tab" aria-controls="panel-a" id="tab-a">A</button>
   *       <button class="lbee-tab" role="tab" aria-controls="panel-b" id="tab-b">B</button>
   *     </div>
   *     <div class="lbee-tab-panel" role="tabpanel" id="panel-a" aria-labelledby="tab-a">…</div>
   *     <div class="lbee-tab-panel" role="tabpanel" id="panel-b" aria-labelledby="tab-b">…</div>
   *   </div>
   * ---------------------------------------------------------------- */

  var tabs = {
    init: function (root) {
      var groups = (root || document).querySelectorAll("[data-lbee-tabs]");
      for (var i = 0; i < groups.length; i++) {
        if (groups[i].hasAttribute("data-lbee-bound")) continue;
        groups[i].setAttribute("data-lbee-bound", "");
        tabs._enhance(groups[i]);
      }
    },

    _enhance: function (group) {
      var tabList = group.querySelector('[role="tablist"]');
      if (!tabList) return;
      var tabEls = Array.prototype.slice.call(tabList.querySelectorAll('[role="tab"]'));
      if (tabEls.length === 0) return;

      tabEls.forEach(function (tab, index) {
        var panel = document.getElementById(tab.getAttribute("aria-controls"));
        var selected = index === 0;
        tab.setAttribute("aria-selected", selected ? "true" : "false");
        tab.tabIndex = selected ? 0 : -1;
        if (panel) panel.hidden = !selected;

        tab.addEventListener("click", function () {
          tabs._activate(tabEls, tab);
        });

        tab.addEventListener("keydown", function (event) {
          var currentIndex = tabEls.indexOf(tab);
          var newIndex = null;
          if (event.key === "ArrowRight") newIndex = (currentIndex + 1) % tabEls.length;
          else if (event.key === "ArrowLeft") {
            newIndex = (currentIndex - 1 + tabEls.length) % tabEls.length;
          } else if (event.key === "Home") newIndex = 0;
          else if (event.key === "End") newIndex = tabEls.length - 1;

          if (newIndex !== null) {
            event.preventDefault();
            tabEls[newIndex].focus();
            tabs._activate(tabEls, tabEls[newIndex]);
          }
        });
      });
    },

    _activate: function (tabEls, activeTab) {
      for (var i = 0; i < tabEls.length; i++) {
        var tab = tabEls[i];
        var selected = tab === activeTab;
        tab.setAttribute("aria-selected", selected ? "true" : "false");
        tab.tabIndex = selected ? 0 : -1;
        var panel = document.getElementById(tab.getAttribute("aria-controls"));
        if (panel) panel.hidden = !selected;
      }
      dispatch("lbee:tabs-change", { id: activeTab.getAttribute("aria-controls") });
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.navTree — collapsible sidebar groups.
   * Specification: /specifications/v1.0/components/navigation/sidebar.md
   *
   * The group label stays a real link; this only toggles a sibling
   * sublist's `hidden` attribute and the toggle button's aria-expanded.
   * Without this module the static, server-rendered expanded/collapsed
   * state (whichever is correct for the current page) is final — the
   * toggle button is inert, never the only way to reach a link.
   *
   * Markup contract:
   *   <div class="lbee-sidebar__group-header">
   *     <a class="lbee-nav-item" href="…">Components</a>
   *     <button data-lbee-nav-toggle-group aria-expanded="false" aria-controls="…">…</button>
   *   </div>
   *   <ul class="lbee-sidebar__sublist" id="…" hidden>…</ul>
   * ---------------------------------------------------------------- */

  var SIDEBAR_STORAGE_KEY = "lbee-sidebar-collapsed";

  var navTree = {
    /*
     * The media queries that decide the layout mode. These are the App
     * Shell's own defaults; a host whose usable width differs declares
     * its own via window.lazybeeNavThresholds (see the bottom of this
     * file) or by passing them to restore(). The WordPress admin adapter
     * does exactly that — there the sidebar sits next to wp-admin's own
     * menu, so the thresholds have to be WordPress' (960/782) rather than
     * the system's, or the page changes shape at widths WordPress itself
     * does not react to.
     *
     * `rail` is the band that *forces* the icon rail regardless of the
     * user's stored preference; null means no such band exists.
     */
    queries: { drawer: "(max-width: 1023.98px)", rail: null },

    _matches: function (query) {
      return !!query && window.matchMedia(query).matches;
    },

    /** The user's stored expand/collapse preference, not the effective state. */
    _preferred: function () {
      try {
        return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === "true";
      } catch (e) {
        return false;
      }
    },

    /**
     * The effective mode plus whether the viewport, rather than the user,
     * decided it: { mode: "expanded"|"rail"|"drawer", forced: boolean }.
     *
     * The preference only decides between expanded and rail, and only
     * where the viewport leaves that choice open — a width that only
     * fits the drawer shows the drawer expanded even when the stored
     * preference says collapsed.
     *
     * `forced` exists so CSS can tell the two ways of being a rail apart
     * without knowing any breakpoint. A host's rail band takes the choice
     * away, and the collapse control then has nothing left to decide;
     * reflecting that as an attribute is what lets sidebar.css hide the
     * control without re-stating the host's media query — which would put
     * the same threshold in two places that then drift apart.
     */
    _resolve: function () {
      if (navTree._matches(navTree.queries.drawer)) {
        return { mode: "drawer", forced: true };
      }
      if (navTree._matches(navTree.queries.rail)) {
        return { mode: "rail", forced: true };
      }
      return { mode: navTree._preferred() ? "rail" : "expanded", forced: false };
    },

    /** The effective mode: "expanded" | "rail" | "drawer". */
    mode: function () {
      return navTree._resolve().mode;
    },

    /**
     * Reflects the effective mode on :root.
     *
     * Sets three attributes: data-lbee-sidebar-mode drives the layout,
     * data-lbee-sidebar-collapsed stays as the effective rail state that
     * navigation-item.css keys its icon-only and flyout rules on, and
     * data-lbee-sidebar-rail-forced marks a rail the viewport imposed.
     */
    apply: function () {
      var root = document.documentElement;
      var previous = root.getAttribute("data-lbee-sidebar-mode");
      var resolved = navTree._resolve();
      var mode = resolved.mode;

      root.setAttribute("data-lbee-sidebar-mode", mode);

      if (mode === "rail") {
        root.setAttribute("data-lbee-sidebar-collapsed", "true");
      } else {
        root.removeAttribute("data-lbee-sidebar-collapsed");
      }

      if (mode === "rail" && resolved.forced) {
        root.setAttribute("data-lbee-sidebar-rail-forced", "");
      } else {
        root.removeAttribute("data-lbee-sidebar-rail-forced");
      }

      var toggle = document.querySelector("[data-lbee-sidebar-toggle]");
      if (toggle) toggle.setAttribute("aria-pressed", mode === "rail" ? "true" : "false");

      if (previous !== mode) dispatch("lbee:sidebar-mode", { mode: mode });

      return mode;
    },

    /** Collapse or expand the whole sidebar to its icon-only rail. */
    setCollapsed: function (collapsed) {
      try {
        window.localStorage.setItem(SIDEBAR_STORAGE_KEY, collapsed ? "true" : "false");
      } catch (e) {
        /* Storage unavailable (private mode); state still applies this load. */
      }
      var mode = navTree.apply();
      dispatch("lbee:sidebar-collapse", { collapsed: mode === "rail" });
    },

    /** Set this host's thresholds (optional) and apply the effective mode.
     *  Mirrors lazybee.mode.restore(); also called inline in <head> on
     *  every page (document.documentElement already exists there, unlike
     *  .lbee-app-shell).
     *
     *  This is the only entry point for the thresholds — there is
     *  deliberately no second "configure" function. A host that needs
     *  non-default ones should declare window.lazybeeNavThresholds before
     *  this file is parsed rather than call restore() afterwards; see the
     *  bottom of this file for why. */
    restore: function (queries) {
      if (queries) {
        if ("drawer" in queries) navTree.queries.drawer = queries.drawer;
        if ("rail" in queries) navTree.queries.rail = queries.rail;
        navTree._watch();
      }
      return navTree.apply();
    },

    /*
     * Re-apply when a threshold is actually crossed.
     *
     * Listening to the media queries themselves rather than to resize: a
     * resize handler runs on every frame of a drag and has to be throttled,
     * and even throttled it re-reads localStorage and re-evaluates both
     * queries sixty times a second to discover that nothing changed. A
     * change event fires exactly when the mode can differ. It also covers
     * the cases resize misses — zoom and orientation changes that alter
     * which query matches without a resize event in every browser.
     *
     * Re-callable: the listeners are torn down and rebuilt, so a host that
     * sets its thresholds late still ends up watching the right queries.
     */
    _watch: function () {
      var i;

      if (navTree._watched) {
        for (i = 0; i < navTree._watched.length; i++) {
          var w = navTree._watched[i];
          if (w.list.removeEventListener) w.list.removeEventListener("change", w.fn);
          else if (w.list.removeListener) w.list.removeListener(w.fn);
        }
      }

      navTree._watched = [];

      var queries = [navTree.queries.drawer, navTree.queries.rail];
      var onChange = function () {
        navTree.apply();
      };

      for (i = 0; i < queries.length; i++) {
        if (!queries[i]) continue;
        var list = window.matchMedia(queries[i]);
        /* addListener is the pre-2021 Safari spelling; still cheap to keep. */
        if (list.addEventListener) list.addEventListener("change", onChange);
        else if (list.addListener) list.addListener(onChange);
        navTree._watched.push({ list: list, fn: onChange });
      }
    },

    init: function (root) {
      var scope = root || document;

      if (!navTree._watched) navTree._watch();

      navTree.apply();

      var groupToggles = scope.querySelectorAll("[data-lbee-nav-toggle-group]");
      for (var i = 0; i < groupToggles.length; i++) {
        if (groupToggles[i].hasAttribute("data-lbee-bound")) continue;
        groupToggles[i].setAttribute("data-lbee-bound", "");
        (function (toggle) {
          toggle.addEventListener("click", function () {
            var target = document.getElementById(toggle.getAttribute("aria-controls"));
            var open = toggle.getAttribute("aria-expanded") !== "true";
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
            if (target) target.hidden = !open;
            dispatch("lbee:nav-group-toggle", {
              id: toggle.getAttribute("aria-controls"),
              open: open
            });
          });
        })(groupToggles[i]);
      }

      var collapseToggle = scope.querySelector("[data-lbee-sidebar-toggle]");
      if (collapseToggle && !collapseToggle.hasAttribute("data-lbee-bound")) {
        collapseToggle.setAttribute("data-lbee-bound", "");
        collapseToggle.setAttribute(
          "aria-pressed",
          document.documentElement.hasAttribute("data-lbee-sidebar-collapsed") ? "true" : "false"
        );
        collapseToggle.addEventListener("click", function () {
          navTree.setCollapsed(!document.documentElement.hasAttribute("data-lbee-sidebar-collapsed"));
        });
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.slider — live fill + range (two-thumb) coordination.
   * Specification: /specifications/v1.0/components/forms/slider.md
   *
   * A lone <input type="range" class="lbee-slider"> already works fully
   * without JavaScript (native role, value, keyboard support); this
   * module only keeps the CSS fill (--lbee-slider-percent) live while
   * dragging and, for the range variant (two overlaid inputs sharing one
   * [data-lbee-slider-range] wrapper), clamps min <= max and positions the
   * connecting .lbee-slider-fill between them.
   * ---------------------------------------------------------------- */

  var slider = {
    init: function (root) {
      var scope = root || document;

      var singles = scope.querySelectorAll(
        ".lbee-slider-track:not(.lbee-slider-track--range) > .lbee-slider"
      );
      for (var i = 0; i < singles.length; i++) {
        slider._bindSingle(singles[i]);
      }

      var ranges = scope.querySelectorAll("[data-lbee-slider-range]");
      for (var j = 0; j < ranges.length; j++) {
        if (ranges[j].hasAttribute("data-lbee-bound")) continue;
        ranges[j].setAttribute("data-lbee-bound", "");
        slider._bindRange(ranges[j]);
      }
    },

    _percent: function (input) {
      var min = parseFloat(input.min || "0");
      var max = parseFloat(input.max || "100");
      var value = parseFloat(input.value);
      if (max === min) return 0;
      return ((value - min) / (max - min)) * 100;
    },

    _bindSingle: function (input) {
      if (input.hasAttribute("data-lbee-bound")) return;
      input.setAttribute("data-lbee-bound", "");
      input.style.setProperty("--lbee-slider-percent", slider._percent(input) + "%");
      input.addEventListener("input", function () {
        input.style.setProperty("--lbee-slider-percent", slider._percent(input) + "%");
        var container = input.closest(".lbee-field") || input.parentElement;
        var output = container && container.querySelector("output");
        if (output) output.textContent = input.value;
        dispatch("lbee:slider-change", { id: input.id, value: input.valueAsNumber });
      });
    },

    _bindRange: function (group) {
      var inputs = Array.prototype.slice.call(group.querySelectorAll(".lbee-slider"));
      var fill = group.querySelector(".lbee-slider-fill");
      if (inputs.length !== 2) return;
      var lower = inputs[0];
      var upper = inputs[1];

      function update() {
        if (parseFloat(lower.value) > parseFloat(upper.value)) {
          if (document.activeElement === lower) {
            lower.value = upper.value;
          } else if (document.activeElement === upper) {
            upper.value = lower.value;
          }
        }
        if (fill) {
          fill.style.insetInlineStart = slider._percent(lower) + "%";
          fill.style.insetInlineEnd = (100 - slider._percent(upper)) + "%";
        }
        dispatch("lbee:slider-change", {
          id: group.id,
          value: [lower.valueAsNumber, upper.valueAsNumber]
        });
      }

      /* Two native inputs fully overlap; only the topmost (by z-index)
       * receives pointer events at a given point. Keep whichever thumb
       * the pointer is nearer to on top *before* the click happens, so
       * clicking/dragging always grabs the intended thumb. (An earlier
       * pointer-events: none-on-track / auto-on-thumb approach looked
       * plausible but doesn't work: pointer-events on a native range
       * input's ::-webkit-slider-thumb pseudo-element isn't hit-tested
       * independently of the host's own pointer-events value.) */
      function prioritizeNearest(clientX) {
        var rect = group.getBoundingClientRect();
        if (!rect.width) return;
        var pct = ((clientX - rect.left) / rect.width) * 100;
        var closerToLower = Math.abs(pct - slider._percent(lower)) <= Math.abs(pct - slider._percent(upper));
        lower.style.zIndex = closerToLower ? "2" : "1";
        upper.style.zIndex = closerToLower ? "1" : "2";
      }

      group.addEventListener("mousemove", function (event) {
        prioritizeNearest(event.clientX);
      });
      group.addEventListener(
        "touchstart",
        function (event) {
          if (event.touches[0]) prioritizeNearest(event.touches[0].clientX);
        },
        { passive: true }
      );

      lower.addEventListener("input", update);
      upper.addEventListener("input", update);
    }
  };

  /* ---------------------------------------------------------------- *
   * Search — filters things already on the page
   * Specification: /specifications/v1.0/components/forms/search.md
   *
   * Markup contract:
   *   <div class="lbee-search" data-lbee-search
   *        data-lbee-search-target="#sections"
   *        data-lbee-search-item=".lbee-card"
   *        data-lbee-search-group=".lbee-settings__section">
   *     <svg class="lbee-icon lbee-search__icon">…</svg>
   *     <input type="search" class="lbee-input" aria-describedby="…-status">
   *     <button class="lbee-search__clear" hidden aria-label="Clear search">
   *   </div>
   *   <p class="lbee-search__status" id="…-status" role="status" aria-live="polite">
   *
   * The component owns matching and hiding; it does not own what counts
   * as an item. `data-lbee-search-item` names the unit that is shown or
   * hidden, `data-lbee-search-group` an optional wrapper hidden once none
   * of its own items survive — which is what lets one field filter
   * across sections rather than within the visible one.
   * ---------------------------------------------------------------- */

  var search = {
    init: function (root) {
      var scope = root || document;
      var fields = scope.querySelectorAll("[data-lbee-search]");

      for (var i = 0; i < fields.length; i++) {
        if (fields[i].hasAttribute("data-lbee-bound")) continue;
        fields[i].setAttribute("data-lbee-bound", "");
        search._bind(fields[i]);
      }
    },

    _bind: function (field) {
      var input = field.querySelector("input");
      if (!input) return;

      var clear = field.querySelector("[data-lbee-search-clear]");
      var run = function () {
        if (clear) clear.hidden = !input.value;
        search.filter(field);
      };

      input.addEventListener("input", run);

      /* Escape clears without leaving the field — the shortcut a filter
         needs most, and the one browsers only give to type="search". */
      input.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && input.value) {
          event.stopPropagation();
          input.value = "";
          run();
        }
      });

      if (clear) {
        clear.addEventListener("click", function () {
          input.value = "";
          run();
          input.focus();
        });
      }

      search._collapsible(field, input);

      run();
    },

    /**
     * The collapsible variant: one icon button until it is asked for.
     *
     * Opt-in through `data-lbee-search-collapsible`, so the default field
     * costs nothing and nothing existing changes behaviour. The open
     * state lives in `data-lbee-search-expanded` on the root, which is
     * also what the stylesheet keys off — one source of truth, readable
     * from the DOM while debugging.
     *
     * It never collapses while a term is active. Collapsing hides the
     * field but not its effect: the content stays filtered, and the
     * control explaining why is gone. Every path back to closed
     * therefore runs through an empty field.
     */
    _collapsible: function (field, input) {
      if (!field.hasAttribute("data-lbee-search-collapsible")) return;

      var toggle = field.querySelector("[data-lbee-search-toggle]");
      if (!toggle) return;

      var setExpanded = function (open) {
        if (open) {
          field.setAttribute("data-lbee-search-expanded", "");
        } else {
          field.removeAttribute("data-lbee-search-expanded");
        }
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      };

      setExpanded(field.hasAttribute("data-lbee-search-expanded"));

      toggle.addEventListener("click", function () {
        if (field.hasAttribute("data-lbee-search-expanded")) {
          /* A term in the box means the toggle is not a way out; leave
             it open and put the caret back where the text is. */
          if (input.value) {
            input.focus();
            return;
          }
          setExpanded(false);
          toggle.focus();
          return;
        }
        setExpanded(true);
        input.focus();
      });

      /*
       * Escape on an empty field closes it and hands focus back to the
       * button that opened it. With a term, the field's own Escape
       * clears first — two presses to leave, never one that does both.
       *
       * Bound on the root in the capture phase, not on the input: two
       * listeners on the same element run in the order they were added
       * regardless of their capture flag, so a listener added here would
       * run *after* _bind's and would always see a field the other one
       * had just emptied — and close on the same keypress that cleared.
       * Capturing on the parent is what puts this decision first.
       */
      field.addEventListener("keydown", function (event) {
        if (event.key !== "Escape" || event.target !== input) return;
        if (input.value) return;
        if (!field.hasAttribute("data-lbee-search-expanded")) return;
        event.stopPropagation();
        setExpanded(false);
        toggle.focus();
      }, true);

      /* Focus leaving an empty field closes it. Without this it stays
         open for the rest of the session after one stray click, which
         is the state the variant exists to avoid. */
      field.addEventListener("focusout", function (event) {
        if (input.value) return;
        if (event.relatedTarget && field.contains(event.relatedTarget)) return;
        setExpanded(false);
      });
    },

    /**
     * Apply a field's current term. Public so a host can re-run it after
     * changing the searchable content underneath.
     */
    filter: function (field) {
      var input = field.querySelector("input");
      if (!input) return 0;

      var targetSel = field.getAttribute("data-lbee-search-target");
      var target = targetSel ? document.querySelector(targetSel) : document;
      if (!target) return 0;

      var itemSel = field.getAttribute("data-lbee-search-item");
      var groupSel = field.getAttribute("data-lbee-search-group");
      if (!itemSel) return 0;

      var term = input.value.trim().toLowerCase();
      var items = target.querySelectorAll(itemSel);
      var matches = 0;
      var i;

      for (i = 0; i < items.length; i++) {
        /* Match on rendered text, so a setting is found by its label, its
           description or anything else a user can actually read. */
        var hit = !term || (items[i].textContent || "").toLowerCase().indexOf(term) !== -1;
        items[i].hidden = !hit;
        if (hit) matches++;
      }

      /* A group with nothing left is noise: hiding it is what makes the
         result read as "here is where this setting lives". */
      if (groupSel) {
        var groups = target.querySelectorAll(groupSel);
        for (i = 0; i < groups.length; i++) {
          var visible = groups[i].querySelectorAll(itemSel + ":not([hidden])");
          groups[i].hidden = visible.length === 0;
        }
      }

      /*
       * Navigation that points into the filtered content has to follow it.
       * A link to a section the filter just hid leads nowhere, and a
       * navigation still listing nine entries beside a single result
       * contradicts the count the status region announces.
       *
       * The link's own <li> is hidden where there is one, so a list does
       * not keep an empty row.
       */
      var navSel = field.getAttribute("data-lbee-search-nav");
      if (navSel) {
        var links = document.querySelectorAll(navSel);
        for (i = 0; i < links.length; i++) {
          var href = links[i].getAttribute("href") || "";
          if (href.charAt(0) !== "#") continue;
          var section = document.getElementById(href.slice(1));
          var row = links[i].closest ? links[i].closest("li") : null;
          (row || links[i]).hidden = !!(section && section.hidden);
        }
      }

      /*
       * Empty state. The component does not render one — what an empty
       * result should say depends on what was filtered — but it owns the
       * only moment at which the answer is known, so it toggles an element
       * the host supplies. Only while a term is active: an unfiltered page
       * showing nothing is a different situation entirely.
       */
      var emptySel = field.getAttribute("data-lbee-search-empty");
      if (emptySel) {
        var empty = document.querySelector(emptySel);
        if (empty) empty.hidden = !(term && matches === 0);
      }

      search._announce(field, term, matches, items.length);
      dispatch("lbee:search", { term: term, matches: matches, total: items.length });

      return matches;
    },

    _announce: function (field, term, matches, total) {
      var input = field.querySelector("input");
      var statusId = input && input.getAttribute("aria-describedby");
      var status = statusId ? document.getElementById(statusId) : null;
      if (!status) return;

      /* What is being counted is the host's word, not ours: this same
         component filters settings on one screen and cards on another,
         and "3 settings match" is wrong on the second. */
      var label = field.getAttribute("data-lbee-search-label") || "results";

      /* The sentence around it is the host's too, where it says so. A
         noun alone is enough only while the sentence stays English;
         "3 von 20 Einstellungen match" is worse than either language on
         its own. Same contract as the Data Grid's status region — see
         07_CODE_RULES.md, "Text a component emits". data-lbee-search-label
         keeps working and fills {label} in the default template, so
         nothing that already sets it has to change. */
      var template =
        field.getAttribute("data-lbee-search-status-text") ||
        "{matches} of {total} {label} match “{term}”";

      /* Empty term means "no filter", not "everything matched" — saying
         nothing is correct there and keeps the region quiet on load. */
      status.textContent = !term
        ? ""
        : template
            .replace("{matches}", String(matches))
            .replace("{total}", String(total))
            .replace("{label}", label)
            .replace("{term}", term);
    }
  };

  /* ---------------------------------------------------------------- *
   * Dependent form controls
   * Specification: /specifications/v1.0/components/forms/field.md
   *
   *   <input type="checkbox" id="disable-all" role="switch" class="lbee-switch">
   *   <input type="checkbox" data-lbee-disabled-by="disable-all" …>
   *
   * When one setting makes another moot, patterns/settings.md requires
   * that the relationship is visible in the interface and re-applied the
   * moment the master changes, without a reload — prose alone is not
   * sufficient, because a user who reads two contradictory switches and
   * sees no relationship assumes both apply.
   *
   * Server-side disabling stays the source of truth; this only keeps the
   * page honest between loads. Add `data-lbee-disabled-by-value` to depend
   * on the master being *un*checked instead ("false") or on a specific
   * value of a select.
   * ---------------------------------------------------------------- */

  var dependentFields = {

    /* Every dependent found, so a change on any master can re-evaluate all of
       them. Kept here rather than per master, because a dependent may now
       listen to several. */
    all: [],

    init: function (root) {
      var scope = root || document;
      var dependents = scope.querySelectorAll("[data-lbee-disabled-by]");
      var i, j;

      for (i = 0; i < dependents.length; i++) {
        if (dependentFields.all.indexOf(dependents[i]) === -1) {
          dependentFields.all.push(dependents[i]);
        }

        var ids = dependentFields.masterIds(dependents[i]);

        for (j = 0; j < ids.length; j++) {
          var master = document.getElementById(ids[j]);
          if (!master) continue;

          if (!master.hasAttribute("data-lbee-bound-master")) {
            master.setAttribute("data-lbee-bound-master", "");
            master.addEventListener("change", function () {
              dependentFields.applyAll(this.id);
            });
          }
        }
      }

      dependentFields.applyAll();
    },

    /** The master ids a dependent listens to. Several are combined with OR. */
    masterIds: function (el) {
      return (el.getAttribute("data-lbee-disabled-by") || "")
        .split(/\s+/)
        .filter(function (x) { return x !== ""; });
    },

    /**
     * Is this dependent switched off right now?
     *
     * Several masters are an OR: the settings screens that needed this have a
     * section that goes moot when either the card-wide switch or the section's
     * own switch is set, and expressing that with a single master meant keeping
     * the rule in two places - the markup and a hand-written script.
     *
     * data-lbee-disabled-by-value may name one value for all masters, or one per
     * master separated by spaces, matched positionally.
     */
    isOff: function (el) {
      var ids = dependentFields.masterIds(el);
      var raw = el.getAttribute("data-lbee-disabled-by-value");
      var wanted = raw === null ? ["true"] : raw.split(/\s+/).filter(function (x) { return x !== ""; });

      for (var i = 0; i < ids.length; i++) {
        var master = document.getElementById(ids[i]);
        if (!master) continue;

        var isCheckbox = master.type === "checkbox" || master.type === "radio";
        var actual = isCheckbox ? String(master.checked) : String(master.value);
        var expected = wanted.length === 1 ? wanted[0] : (wanted[i] || "true");

        if (actual === expected) return true;
      }

      return false;
    },

    /** Re-evaluate every dependent. */
    applyAll: function (masterId) {
      for (var i = 0; i < dependentFields.all.length; i++) {
        dependentFields.set(dependentFields.all[i], dependentFields.isOff(dependentFields.all[i]));
      }
      dispatch("lbee:dependent-fields", { master: masterId || null });
    },

    /**
     * Reflect one dependent's state.
     *
     * A dependent used to be a single control. It may now also be a container -
     * a card header, a table, a whole section - in which case every control
     * inside it is disabled and the container itself carries the dimming. That
     * is what settings screens actually need: a master switch usually makes a
     * region moot, not one field, and dimming only the inputs leaves the
     * headings and explanations at full contrast, still claiming to matter.
     */
    set: function (el, off) {
      var isControl = /^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(el.tagName);

      if (isControl) {
        el.disabled = off;
        var field = el.closest ? el.closest(".lbee-field, .lbee-choice") : null;
        if (field) field.classList.toggle("lbee-field--dependent-off", off);
        return;
      }

      var controls = el.querySelectorAll("input, select, textarea, button");

      for (var i = 0; i < controls.length; i++) {
        /*
         * A control disabled for a reason of its own must not be switched on
         * by this - but "was disabled when we first saw it" is the wrong test.
         * These pages render the dependent state on the server too (the spec
         * asks them to), so on first load the controls arrive disabled exactly
         * when the region is off, and that heuristic marked all of them as
         * having their own reason. Nothing ever moved again.
         *
         * The precise question is whether it is disabled *while the region is
         * on*. Only then is it something other than this dependency.
         */
        if (!controls[i].hasAttribute("data-lbee-dependent-seen")) {
          controls[i].setAttribute("data-lbee-dependent-seen", "");
          if (controls[i].disabled && !off) {
            controls[i].setAttribute("data-lbee-disabled-own", "");
          }
        }

        if (controls[i].hasAttribute("data-lbee-disabled-own")) continue;

        controls[i].disabled = off;
      }

      el.classList.toggle("lbee-dependent-off", off);
    },

    /** Kept for callers written against the previous signature. */
    apply: function (master, dependents) {
      for (var i = 0; i < dependents.length; i++) {
        dependentFields.set(dependents[i], dependentFields.isOff(dependents[i]));
      }
      dispatch("lbee:dependent-fields", { master: master && master.id });
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.switchAll — a master Switch in a column header that turns
   * every Switch in that column on or off.
   * Specification: /specifications/v1.0/components/data-display/table.md
   *
   * Markup contract:
   *   <th class="lbee-table__cell--switch" scope="col">
   *     <label class="lbee-choice">
   *       <input type="checkbox" role="switch" class="lbee-switch"
   *              data-lbee-switch-all>
   *       <span class="lbee-visually-hidden">Enable every option</span>
   *     </label>
   *   </th>
   *
   * The column is found by cell index, not by a shared name: an options
   * matrix has exactly one Switch per row in that column, and the index is
   * the only thing that stays true when rows are added by the server.
   * ---------------------------------------------------------------- */

  var switchAll = {
    init: function (root) {
      var scope = root || document;
      var masters = scope.querySelectorAll("[data-lbee-switch-all]");

      for (var i = 0; i < masters.length; i++) {
        if (masters[i].hasAttribute("data-lbee-bound-switch-all")) continue;
        masters[i].setAttribute("data-lbee-bound-switch-all", "");
        switchAll.bind(masters[i]);
      }
    },

    bind: function (master) {
      var table = master.closest ? master.closest("table") : null;
      if (!table) return;

      master.addEventListener("change", function () {
        var targets = switchAll.targets(master);
        /* Read once, before the first row moves. Each row's `change`
           bubbles back to the delegated listener below, which recomputes
           the master - so reading master.checked inside the loop would
           see it flip to "not all on" after the first row and turn the
           rest of the batch into a no-op. */
        var wanted = master.checked;
        var i;

        master._rlBatch = true;

        for (i = 0; i < targets.length; i++) {
          if (targets[i].checked === wanted) continue;
          targets[i].checked = wanted;
          /* Dispatched so anything already listening on the individual
             switches - dependent fields, a host's own save handler - sees
             the same event it would see from a real click. `change` does
             not fire for a programmatic assignment. */
          targets[i].dispatchEvent(new Event("change", { bubbles: true }));
        }

        master._rlBatch = false;
        switchAll.reflect(master);

        dispatch("lbee:switch-all", {
          id: master.id,
          checked: master.checked,
          count: targets.length
        });
      });

      /* One listener on the table rather than one per row: rows can be
         re-rendered by the host, and delegation survives that. */
      table.addEventListener("change", function (event) {
        if (event.target === master || master._rlBatch) return;
        if (switchAll.targets(master).indexOf(event.target) === -1) return;
        switchAll.reflect(master);
      });

      switchAll.reflect(master);
    },

    /** Every enabled Switch sitting in the master's own column. */
    targets: function (master) {
      var cell = master.closest ? master.closest("th, td") : null;
      var table = master.closest ? master.closest("table") : null;
      if (!cell || !table) return [];

      var index = cell.cellIndex;
      var rows = table.tBodies.length ? table.tBodies[0].rows : [];
      var found = [];

      for (var i = 0; i < rows.length; i++) {
        var target = rows[i].cells[index];
        if (!target) continue;
        var input = target.querySelector("input[type=checkbox]");
        /* A row disabled for a reason of its own is not the master's to
           flip - and counting it would make "all on" unreachable. */
        if (input && !input.disabled) found.push(input);
      }

      return found;
    },

    /**
     * Push the column's state back onto the master.
     *
     * Mixed is styling only: role="switch" has no mixed value, so the
     * master stays honestly unchecked and one press turns everything on.
     * See switch.css.
     */
    reflect: function (master) {
      var targets = switchAll.targets(master);
      var on = 0;
      var i;

      for (i = 0; i < targets.length; i++) {
        if (targets[i].checked) on++;
      }

      master.checked = targets.length > 0 && on === targets.length;
      master.classList.toggle("lbee-switch--mixed", on > 0 && on < targets.length);
      master.disabled = targets.length === 0;
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.tableSort — client-side column sorting.
   * Specification: /specifications/v1.0/components/data-display/table.md
   *
   * Markup contract:
   *   <table class="lbee-table" data-lbee-sortable>
   *     <thead>
   *       <tr>
   *         <th scope="col" aria-sort="none" data-lbee-sort="text">
   *           <button class="lbee-table__sort" type="button">
   *             Server
   *             <svg class="lbee-icon lbee-table__sort-icon" aria-hidden="true">
   *               <use href="…/heroicons-outline.svg#chevron-up-down"></use>
   *             </svg>
   *           </button>
   *         </th>
   *
   * The markup is the contract, not this module. `aria-sort` on the <th> is
   * the whole state: a page that sorts on the server renders the attribute
   * and the matching chevron and needs no script, and this module - opt-in
   * via data-lbee-sortable - writes exactly the same two things. That is why
   * sorting lives on Table at all rather than waiting for Data Grid: the
   * presentation is a header treatment, and only the reordering is behavior.
   * ---------------------------------------------------------------- */

  /* Sprite symbol ids, for markup that points a <use> at the sprite. */
  var SPRITE_SORT_ICON = {
    none: "chevron-up-down",
    ascending: "chevron-up",
    descending: "chevron-down"
  };

  /*
   * The same three as path data, for markup that inlines the icon rather
   * than referencing the sprite — which is what lazybee_icon(), this
   * system's PHP helper, produces.
   *
   * Carried here rather than fetched through lazybee.icons on purpose. A
   * server-rendered consumer inlines its icons precisely so that it does
   * not have to publish the icon directory to the browser; in this
   * system's own reference consumer that directory sits under a path the
   * web server must never expose. Reaching for the registry in this
   * branch would fail in exactly the setup the branch exists for.
   *
   * Three paths, from heroicons:outline. They are duplicated from the
   * sprite, which is a real cost — but a chevron is structural to a
   * sortable header rather than decorative, and these three have not
   * changed in the library's lifetime.
   */
  var INLINE_SORT_ICON = {
    none: "M8.25 15 12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9",
    ascending: "m4.5 15.75 7.5-7.5 7.5 7.5",
    descending: "m19.5 8.25-7.5 7.5-7.5-7.5"
  };

  var tableSort = {
    init: function (root) {
      var scope = root || document;
      var tables = scope.querySelectorAll("[data-lbee-sortable]");

      for (var i = 0; i < tables.length; i++) {
        if (tables[i].hasAttribute("data-lbee-bound-sortable")) continue;
        tables[i].setAttribute("data-lbee-bound-sortable", "");
        tableSort.bind(tables[i]);
      }
    },

    bind: function (table) {
      var buttons = table.querySelectorAll("thead .lbee-table__sort");

      for (var i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener("click", function () {
          var header = this.closest("th");
          if (!header) return;
          var current = header.getAttribute("aria-sort");
          tableSort.sort(table, header, current === "ascending" ? "descending" : "ascending");
        });
      }
    },

    /**
     * Sort `table` by `header`'s column.
     *
     * A cell's sort key is `data-lbee-sort-value` when present, its text
     * otherwise — the two differ constantly in practice: a cell reading
     * "2 days ago" or carrying a Badge sorts by neither its own text nor
     * anything the DOM can infer.
     */
    sort: function (table, header, direction) {
      var body = table.tBodies.length ? table.tBodies[0] : null;
      if (!body) return;

      var index = header.cellIndex;
      var type = header.getAttribute("data-lbee-sort") || "text";
      var rows = Array.prototype.slice.call(body.rows);
      var factor = direction === "descending" ? -1 : 1;
      var headers = table.querySelectorAll("thead th");
      var i;

      rows.sort(function (a, b) {
        var left = tableSort.key(a.cells[index], type);
        var right = tableSort.key(b.cells[index], type);

        if (left === right) return 0;
        if (type === "number" || type === "date") return (left - right) * factor;
        return left.localeCompare(right, undefined, { numeric: true }) * factor;
      });

      for (i = 0; i < rows.length; i++) body.appendChild(rows[i]);

      for (i = 0; i < headers.length; i++) {
        var state = headers[i] === header ? direction : "none";
        /* Only columns that offer sorting carry the attribute at all —
           aria-sort="none" on a plain header claims it is sortable. */
        if (!headers[i].querySelector(".lbee-table__sort")) continue;
        headers[i].setAttribute("aria-sort", state);
        tableSort.icon(headers[i], state);
      }

      dispatch("lbee:table-sort", {
        id: table.id,
        column: index,
        direction: direction
      });
    },

    key: function (cell, type) {
      if (!cell) return type === "text" ? "" : 0;

      var raw = cell.hasAttribute("data-lbee-sort-value")
        ? cell.getAttribute("data-lbee-sort-value")
        : cell.textContent.trim();

      if (type === "number") {
        var number = parseFloat(String(raw).replace(/[^0-9.eE+-]/g, ""));
        return isNaN(number) ? 0 : number;
      }
      if (type === "date") {
        var time = Date.parse(raw);
        return isNaN(time) ? 0 : time;
      }
      return String(raw);
    },

    /**
     * Show the chevron matching the header's state, in either icon markup.
     *
     * There are two, and the design system emits both: a <use> pointing at
     * the sprite, and the icon inlined — which is what lazybee_icon(), the
     * system's own PHP helper, produces. This used to handle only the
     * first and return early otherwise, so in every server-rendered
     * consumer the direction chevron silently never changed. Sorting and
     * aria-sort worked; the only visible feedback did not.
     *
     * Both branches are synchronous and neither touches the network.
     * Only the drawing changes — the element keeps the classes and
     * viewBox the host gave it.
     */
    icon: function (header, state) {
      var target = header.querySelector(".lbee-table__sort-icon");
      if (!target) return;

      var use = target.querySelector("use");
      if (use) {
        var href = use.getAttribute("href") || use.getAttribute("xlink:href") || "";
        use.setAttribute("href", href.replace(/#.*$/, "#" + SPRITE_SORT_ICON[state]));
        return;
      }

      var path = target.querySelector("path");
      if (!path) return;

      /* One path, its `d` rewritten. Replacing the element would drop
         the stroke attributes the host rendered onto it. */
      path.setAttribute("d", INLINE_SORT_ICON[state]);
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.splitButton — a default action joined to a menu of related
   * alternatives.
   * Specification: /specifications/v1.0/components/actions/split-button.md
   *
   * Markup contract:
   *   <div class="lbee-button-group lbee-split-button" data-lbee-split-button>
   *     <button class="lbee-button">Save</button>
   *     <button class="lbee-button lbee-split-button__toggle"
   *             aria-haspopup="true" aria-expanded="false"
   *             aria-controls="save-menu">…</button>
   *     <div class="lbee-split-button__menu" id="save-menu" role="menu" hidden>
   *       <button class="lbee-split-button__item" role="menuitem">…</button>
   *     </div>
   *   </div>
   *
   * The action segment is deliberately untouched by this module: it is an
   * ordinary button and must keep working with the script absent.
   * ---------------------------------------------------------------- */

  var splitButton = {
    _open: null,

    _resolve: function (ref) {
      if (typeof ref === "string") return document.getElementById(ref);
      return ref || null;
    },

    _parts: function (root) {
      return {
        toggle: root.querySelector(".lbee-split-button__toggle"),
        menu: root.querySelector(".lbee-split-button__menu")
      };
    },

    /** Enabled items only — a disabled item is skipped by arrow keys.
        The rule is menuNav's, shared with Dropdown Menu and Context Menu. */
    _items: function (menu) {
      return menuNav.items(menu, ".lbee-split-button__item");
    },

    /* The menu hangs off the toggle, the trailing half of the pair, so it
       aligns to the group's end edge rather than its start. */
    _place: function (root) {
      var parts = splitButton._parts(root);
      if (parts.toggle && parts.menu) {
        topLayer.place(parts.menu, root, { alignEnd: true });
      }
    },

    _track: function () {
      if (splitButton._open) splitButton._place(splitButton._open);
    },

    open: function (ref, focus) {
      var root = splitButton._resolve(ref);
      if (!root) return;
      var parts = splitButton._parts(root);
      if (!parts.toggle || !parts.menu || topLayer.isOpen(parts.menu)) return;

      /* Only one menu on the page at a time. */
      if (splitButton._open && splitButton._open !== root) {
        splitButton.close(splitButton._open);
      }

      topLayer.show(parts.menu);
      parts.toggle.setAttribute("aria-expanded", "true");
      splitButton._open = root;
      splitButton._place(root);
      topLayer.track(splitButton._track, true);

      var items = splitButton._items(parts.menu);
      if (focus === "last" && items.length) {
        items[items.length - 1].focus();
      } else if (focus !== false && items.length) {
        items[0].focus();
      }

      dispatch("lbee:split-button-open", { id: root.id || parts.menu.id });
    },

    close: function (ref, restoreFocus) {
      var root = splitButton._resolve(ref);
      if (!root) return;
      var parts = splitButton._parts(root);
      if (!parts.toggle || !parts.menu || !topLayer.isOpen(parts.menu)) return;

      topLayer.hide(parts.menu);
      parts.toggle.setAttribute("aria-expanded", "false");
      parts.menu.style.left = "";
      parts.menu.style.top = "";
      topLayer.track(splitButton._track, false);
      if (splitButton._open === root) splitButton._open = null;
      if (restoreFocus) parts.toggle.focus();

      dispatch("lbee:split-button-close", { id: root.id || parts.menu.id });
    },

    closeAll: function () {
      if (splitButton._open) splitButton.close(splitButton._open);
    },

    bind: function (root) {
      var parts = splitButton._parts(root);
      if (!parts.toggle || !parts.menu) return;

      topLayer.enable(parts.menu);

      /* Items are one tab stop as a group: arrows navigate inside. */
      var all = parts.menu.querySelectorAll(".lbee-split-button__item");
      for (var i = 0; i < all.length; i++) {
        all[i].setAttribute("tabindex", "-1");
      }

      parts.toggle.addEventListener("click", function (event) {
        event.preventDefault();
        if (!topLayer.isOpen(parts.menu)) {
          splitButton.open(root);
        } else {
          splitButton.close(root, true);
        }
      });

      parts.toggle.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          splitButton.open(root);
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          splitButton.open(root, "last");
        }
      });

      /* Arrows, Home/End, type-ahead and Escape are menuNav's — one
         keyboard contract for every role="menu". Tab is deliberately not
         handled there; see menuNav.keydown and the focusout below. */
      parts.menu.addEventListener("keydown", function (event) {
        menuNav.keydown(event, parts.menu, ".lbee-split-button__item", function () {
          splitButton.close(root, true);
        });
      });

      /* Deferred: focusout fires before the incoming element is focused,
         and relatedTarget is null for most mouse interactions. Checking
         activeElement on the next tick is the reliable form, and it also
         orders correctly against the item click handler below, which
         focuses the toggle (inside root) and so does not re-close. */
      root.addEventListener("focusout", function () {
        window.setTimeout(function () {
          if (!topLayer.isOpen(parts.menu)) return;
          if (!root.contains(document.activeElement)) {
            splitButton.close(root);
          }
        }, 0);
      });

      parts.menu.addEventListener("click", function (event) {
        var item = event.target.closest(".lbee-split-button__item");
        if (!item || item.disabled) return;

        var items = splitButton._items(parts.menu);
        dispatch("lbee:split-button-select", {
          id: root.id || parts.menu.id,
          index: items.indexOf(item),
          label: item.textContent.trim()
        });
        splitButton.close(root, true);
      });
    },

    init: function (root) {
      var scope = root || document;
      var controls = scope.querySelectorAll("[data-lbee-split-button]");

      for (var i = 0; i < controls.length; i++) {
        if (controls[i].hasAttribute("data-lbee-bound-split")) continue;
        controls[i].setAttribute("data-lbee-bound-split", "");
        splitButton.bind(controls[i]);
      }

      /* Document-level dismissal, bound once regardless of how many
         controls exist or how often init() runs. */
      if (!splitButton._documentBound) {
        splitButton._documentBound = true;

        document.addEventListener("click", function (event) {
          if (!splitButton._open) return;
          if (!event.target.closest(".lbee-split-button")) {
            splitButton.close(splitButton._open);
          }
        });

        /* Escape while focus sits on the toggle (or anywhere outside the
           menu's own keydown handler) still closes. */
        document.addEventListener("keydown", function (event) {
          if (event.key === "Escape" && splitButton._open) {
            splitButton.close(splitButton._open, true);
          }
        });
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.confirmDialog — one question, two answers.
   * Specification: /specifications/v1.0/components/feedback/confirm-dialog.md
   *
   * Markup contract:
   *   <dialog class="lbee-modal lbee-confirm-dialog" id="c1" data-lbee-confirm
   *           aria-labelledby="c1-title" aria-describedby="c1-message">
   *     … title, message …
   *     <div class="lbee-confirm-dialog__actions">
   *       <button data-lbee-confirm-cancel>Cancel</button>
   *       <button data-lbee-confirm-accept>Delete</button>
   *     </div>
   *   </dialog>
   *
   * The dialog is a Modal, so lazybee.modal opens, closes and transitions
   * it. This module adds only the answer: which of the exits was taken.
   *
   * Every route out except the accept button resolves false — cancel,
   * Escape, and a backdrop click. An outside click is an ambiguous
   * gesture and the only defensible reading of it is the safe answer.
   * ---------------------------------------------------------------- */

  var confirmDialog = {
    _pending: new WeakMap(),

    _resolve: function (ref) {
      if (typeof ref === "string") return document.getElementById(ref);
      return ref || null;
    },

    /** Settle the dialog's answer exactly once, then close it. */
    _settle: function (dialog, confirmed) {
      var pending = confirmDialog._pending.get(dialog);
      if (pending) {
        confirmDialog._pending.delete(dialog);
        pending(confirmed);
      }
      dispatch("lbee:confirm", { id: dialog.id, confirmed: confirmed });
      modal.close(dialog);
    },

    /** Open and resolve true on confirm, false on every cancel route. */
    ask: function (ref) {
      var dialog = confirmDialog._resolve(ref);
      if (!dialog) return Promise.resolve(false);

      /*
       * Already asking. There is one resolver per dialog, so a second
       * ask() would overwrite the first and leave that caller's promise
       * pending forever with no route left to settle it. One dialog can
       * only pose one question at a time; the late caller gets the safe
       * answer rather than a promise that never returns.
       */
      if (confirmDialog._pending.has(dialog)) return Promise.resolve(false);

      return new Promise(function (resolve) {
        modal.open(dialog);

        /*
         * modal.open() is a no-op when the dialog is already open — which
         * includes the window while a previous answer is still playing its
         * exit transition. Registering the resolver first and discovering
         * that afterwards leaves a promise pending forever with nothing on
         * screen able to settle it, so check that it actually opened.
         */
        if (!dialog.open) {
          resolve(false);
          return;
        }

        confirmDialog._pending.set(dialog, resolve);
      });
    },

    bind: function (dialog) {
      var accept = dialog.querySelector("[data-lbee-confirm-accept]");
      var cancel = dialog.querySelector("[data-lbee-confirm-cancel]");

      if (accept) {
        accept.addEventListener("click", function () {
          confirmDialog._settle(dialog, true);
        });
      }

      if (cancel) {
        cancel.addEventListener("click", function () {
          confirmDialog._settle(dialog, false);
        });
      }

      /*
       * Anything that closes the dialog without going through the accept
       * button is a cancel: the cancel button, Escape, a backdrop click,
       * or an application calling lazybee.modal.close() directly. All of
       * them have exactly one thing in common — the platform removes the
       * `open` attribute — so that attribute, not the `close` event, is
       * what this watches.
       *
       * The `close` event would be the obvious hook and is deliberately
       * not used: it is a single point of failure for a promise that
       * otherwise never settles, and it was observed not to fire at all
       * in a Chrome automation context (taking lazybee.modal's own
       * lbee:modal-close and focus restoration down with it). An attribute
       * mutation cannot be missed the same way.
       *
       * Guarded by _pending, so the accept path — which deletes its entry
       * before closing — cannot double-resolve through here.
       */
      var watcher = new MutationObserver(function () {
        if (dialog.open) return;
        if (!confirmDialog._pending.has(dialog)) return;
        var pending = confirmDialog._pending.get(dialog);
        confirmDialog._pending.delete(dialog);
        pending(false);
        dispatch("lbee:confirm", { id: dialog.id, confirmed: false });
      });
      watcher.observe(dialog, { attributes: true, attributeFilter: ["open"] });
    },

    /**
     * Bind a form that must be confirmed before it submits.
     *
     * The same argument that justifies ask() applies one level up: the
     * alternative is every host wiring a submit handler, a preventDefault,
     * a re-submit and the dialog's own copy to the same outcome, and
     * getting one of them wrong. Every consumer was writing this.
     *
     * Progressive enhancement, deliberately: without JavaScript no dialog
     * opens and the form submits as it always would. The confirmation
     * guards against a slip, it is not a security control — the server's
     * own checks are.
     */
    bindForm: function (form) {
      form.addEventListener("submit", function (event) {
        /* Second pass, after the question was answered: let it through —
           and consume the flag, so a form that stays on the page (a
           submit some other handler intercepts, a re-used form) asks
           again next time instead of never asking again. */
        if (form.dataset.lbeeConfirmed === "yes") {
          delete form.dataset.lbeeConfirmed;
          return;
        }

        var dialog = confirmDialog._resolve(
          (form.getAttribute("data-lbee-confirm-dialog") || "").replace(/^#/, "")
        ) || document.querySelector("[data-lbee-confirm]");
        if (!dialog) return;

        event.preventDefault();

        /* The question goes in the title and the consequence below it
           (see confirm-dialog.md: "Delete invoice 2043?" / "The invoice
           and its payment history are removed permanently."). An empty
           detail is hidden rather than left as a describing element with
           nothing in it. */
        var title = dialog.querySelector(".lbee-confirm-dialog__title");
        var message = dialog.querySelector(".lbee-confirm-dialog__message");
        var accept = dialog.querySelector("[data-lbee-confirm-accept]");
        var detail = form.getAttribute("data-lbee-confirm-detail") || "";

        /* Variant per form, not fixed on the dialog. --danger is the
           common case but not the only one; confirm-dialog.md is explicit
           that it "exists as a modifier rather than the default so that a
           confirmation which is merely important does not shout". */
        dialog.classList.toggle(
          "lbee-confirm-dialog--danger",
          (form.getAttribute("data-lbee-confirm-variant") || "danger") === "danger"
        );

        if (title) title.textContent = form.getAttribute("data-lbee-confirm-submit");
        if (message) {
          message.textContent = detail;
          message.hidden = detail === "";
        }
        /* Only when the form says so. Falling back to an English default
           here would overwrite the label the host wrote into its own
           dialog markup — and silently put English into a product that
           is not in English. Absent means "keep what is there". */
        var acceptLabel = form.getAttribute("data-lbee-confirm-accept-label");
        if (accept && acceptLabel !== null) accept.textContent = acceptLabel;

        confirmDialog.ask(dialog).then(function (confirmed) {
          if (!confirmed) return;
          form.dataset.lbeeConfirmed = "yes";
          if (form.requestSubmit) {
            form.requestSubmit();
          } else {
            form.submit();
          }
        });
      });
    },

    init: function (root) {
      var scope = root || document;
      var dialogs = scope.querySelectorAll("[data-lbee-confirm]");

      for (var i = 0; i < dialogs.length; i++) {
        if (dialogs[i].hasAttribute("data-lbee-bound-confirm")) continue;
        dialogs[i].setAttribute("data-lbee-bound-confirm", "");
        confirmDialog.bind(dialogs[i]);
      }

      var forms = scope.querySelectorAll("[data-lbee-confirm-submit]");
      for (var f = 0; f < forms.length; f++) {
        if (forms[f].hasAttribute("data-lbee-bound-confirm")) continue;
        forms[f].setAttribute("data-lbee-bound-confirm", "");
        confirmDialog.bindForm(forms[f]);
      }

      if (!confirmDialog._documentBound) {
        confirmDialog._documentBound = true;

        /* showModal() focuses the first focusable element, which is the
           cancel button only because it is first in the DOM. Re-asserting
           it here keeps the guarantee even if a dialog puts something
           focusable above the actions. */
        document.addEventListener("lbee:modal-open", function (event) {
          var dialog = document.getElementById(event.detail.id);
          if (!dialog || !dialog.hasAttribute("data-lbee-confirm")) return;
          var cancel = dialog.querySelector("[data-lbee-confirm-cancel]");
          if (cancel) cancel.focus();
        });
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.tooltip — Escape dismissal for a CSS-driven tooltip.
   * Specification: /specifications/v1.0/components/feedback/tooltip.md
   *
   * Show/hide is :hover and :focus-within in tooltip.css. This module
   * adds only what CSS cannot express: WCAG 1.4.13 requires content
   * shown on hover or focus to be dismissible without moving the pointer
   * or focus. Escape sets an attribute the stylesheet honours, and the
   * attribute is cleared when hover or focus next leaves so the tooltip
   * can be shown again.
   * ---------------------------------------------------------------- */

  var tooltip = {
    DISMISSED: "data-lbee-tooltip-dismissed",

    bind: function (root) {
      var clear = function () {
        root.removeAttribute(tooltip.DISMISSED);
      };

      root.addEventListener("keydown", function (event) {
        if (event.key !== "Escape") return;
        if (root.hasAttribute(tooltip.DISMISSED)) return;
        /* Not prevented and not stopped: Escape may mean something to an
           enclosing control too, and the tooltip is the least of it. */
        root.setAttribute(tooltip.DISMISSED, "");
      });

      root.addEventListener("mouseleave", clear);

      /* Deferred, and checked against activeElement rather than
         relatedTarget: relatedTarget is null for several ways focus can
         leave (a click on non-focusable chrome, a programmatic blur), and
         those are exactly the cases where the tooltip would otherwise stay
         dismissed forever and never show again. */
      root.addEventListener("focusout", function () {
        window.setTimeout(function () {
          if (!root.contains(document.activeElement)) clear();
        }, 0);
      });
    },

    init: function (root) {
      var scope = root || document;
      var tips = scope.querySelectorAll("[data-lbee-tooltip]");

      for (var i = 0; i < tips.length; i++) {
        if (tips[i].hasAttribute("data-lbee-bound-tooltip")) continue;
        tips[i].setAttribute("data-lbee-bound-tooltip", "");
        tooltip.bind(tips[i]);
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.popover — a non-modal panel anchored to its trigger.
   * Specification: /specifications/v1.0/components/feedback/popover.md
   *
   * Markup contract:
   *   <div class="lbee-popover" data-lbee-popover>
   *     <button aria-haspopup="dialog" aria-expanded="false"
   *             aria-controls="p1">Filters</button>
   *     <div class="lbee-popover__panel" id="p1" role="dialog"
   *          aria-labelledby="p1-title" hidden> … </div>
   *   </div>
   *
   * Focus moves in on open and back to the trigger on close, but is NOT
   * trapped: a non-modal panel the user can dismiss by looking away must
   * not become a keyboard trap. Tab out closes it.
   * ---------------------------------------------------------------- */

  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]),' +
    ' select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  var popover = {
    _open: null,

    _resolve: function (ref) {
      if (typeof ref === "string") return document.getElementById(ref);
      return ref || null;
    },

    _parts: function (root) {
      return {
        trigger: root.querySelector("[aria-haspopup]"),
        panel: root.querySelector(".lbee-popover__panel")
      };
    },

    /* The four placement modifiers are the author's preference; place()
       honours them and flips only when the room is not there. Without this
       a panel marked --top opened below its trigger whenever there happened
       to be room, which is not what the class says. */
    _place: function (root) {
      var parts = popover._parts(root);
      if (!parts.trigger || !parts.panel) return;
      var side = "bottom";
      if (root.classList.contains("lbee-popover--top")) side = "top";
      else if (root.classList.contains("lbee-popover--start")) side = "start";
      else if (root.classList.contains("lbee-popover--end")) side = "end";
      topLayer.place(parts.panel, parts.trigger, {
        side: side,
        alignEnd: root.classList.contains("lbee-popover--align-end")
      });
    },

    _track: function () {
      if (popover._open) popover._place(popover._open);
    },

    open: function (ref) {
      var root = popover._resolve(ref);
      if (!root) return;
      var parts = popover._parts(root);
      if (!parts.trigger || !parts.panel || topLayer.isOpen(parts.panel)) return;

      if (popover._open && popover._open !== root) popover.close(popover._open);

      topLayer.show(parts.panel);
      parts.trigger.setAttribute("aria-expanded", "true");
      popover._open = root;
      /* --top places the panel above its trigger; the class is the author's
         preference, and place() still flips when the room is not there. */
      popover._place(root);
      topLayer.track(popover._track, true);

      /* Focus the first control inside, or the panel itself when it has
         none — a dialog the keyboard cannot reach is not open. */
      var first = parts.panel.querySelector(FOCUSABLE);
      if (first) {
        first.focus();
      } else {
        if (!parts.panel.hasAttribute("tabindex")) parts.panel.setAttribute("tabindex", "-1");
        parts.panel.focus();
      }

      dispatch("lbee:popover-open", { id: parts.panel.id || root.id });
    },

    close: function (ref, restoreFocus) {
      var root = popover._resolve(ref);
      if (!root) return;
      var parts = popover._parts(root);
      if (!parts.trigger || !parts.panel || !topLayer.isOpen(parts.panel)) return;

      topLayer.hide(parts.panel);
      parts.trigger.setAttribute("aria-expanded", "false");
      parts.panel.style.left = "";
      parts.panel.style.top = "";
      topLayer.track(popover._track, false);
      if (popover._open === root) popover._open = null;
      if (restoreFocus) parts.trigger.focus();

      dispatch("lbee:popover-close", { id: parts.panel.id || root.id });
    },

    closeAll: function () {
      if (popover._open) popover.close(popover._open);
    },

    bind: function (root) {
      var parts = popover._parts(root);
      if (!parts.trigger || !parts.panel) return;

      topLayer.enable(parts.panel);

      parts.trigger.addEventListener("click", function (event) {
        event.preventDefault();
        if (!topLayer.isOpen(parts.panel)) {
          popover.open(root);
        } else {
          popover.close(root, true);
        }
      });

      parts.panel.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          event.preventDefault();
          popover.close(root, true);
        }
      });

      var close = root.querySelector(".lbee-popover__close");
      if (close) {
        close.addEventListener("click", function () {
          popover.close(root, true);
        });
      }

      /* Tab out closes. Deferred for the same reason as Split Button:
         hiding the panel while focus is still inside it drops focus to
         <body>, after which the browser advances from the top of the
         document instead of from the control. */
      root.addEventListener("focusout", function () {
        window.setTimeout(function () {
          if (!topLayer.isOpen(parts.panel)) return;
          if (!root.contains(document.activeElement)) popover.close(root);
        }, 0);
      });
    },

    init: function (root) {
      var scope = root || document;
      var pops = scope.querySelectorAll("[data-lbee-popover]");

      for (var i = 0; i < pops.length; i++) {
        if (pops[i].hasAttribute("data-lbee-bound-popover")) continue;
        pops[i].setAttribute("data-lbee-bound-popover", "");
        popover.bind(pops[i]);
      }

      if (!popover._documentBound) {
        popover._documentBound = true;

        document.addEventListener("click", function (event) {
          if (!popover._open) return;
          if (!event.target.closest(".lbee-popover")) popover.close(popover._open);
        });
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.panel — collapsible page section.
   * Specification: /specifications/v1.0/components/data-display/panel.md
   *
   * Markup contract:
   *   <section class="lbee-panel lbee-panel--collapsible" data-lbee-panel>
   *     <div class="lbee-panel__header">
   *       <h2 class="lbee-panel__title">
   *         <button class="lbee-panel__toggle" aria-expanded="true"
   *                 aria-controls="p1-body">Advanced</button>
   *       </h2>
   *     </div>
   *     <div class="lbee-panel__body" id="p1-body"> … </div>
   *   </section>
   *
   * Only collapsible panels need this. Without the script a collapsible
   * panel renders expanded and stays that way, which is the correct
   * degradation: the content remains reachable.
   * ---------------------------------------------------------------- */

  var panel = {
    _resolve: function (ref) {
      if (typeof ref === "string") return document.getElementById(ref);
      return ref || null;
    },

    _parts: function (root) {
      var toggle = root.querySelector(".lbee-panel__toggle");
      if (!toggle) return null;
      var id = toggle.getAttribute("aria-controls");
      return { toggle: toggle, body: id ? document.getElementById(id) : null };
    },

    _set: function (root, open) {
      var parts = panel._parts(root);
      if (!parts || !parts.body) return;
      parts.toggle.setAttribute("aria-expanded", open ? "true" : "false");
      parts.body.hidden = !open;
      dispatch("lbee:panel-toggle", { id: parts.body.id, open: open });
    },

    open: function (ref) {
      var root = panel._resolve(ref);
      if (root) panel._set(root, true);
    },

    close: function (ref) {
      var root = panel._resolve(ref);
      if (root) panel._set(root, false);
    },

    toggle: function (ref) {
      var root = panel._resolve(ref);
      if (!root) return;
      var parts = panel._parts(root);
      if (!parts) return;
      panel._set(root, parts.toggle.getAttribute("aria-expanded") !== "true");
    },

    init: function (root) {
      var scope = root || document;
      var panels = scope.querySelectorAll("[data-lbee-panel]");

      for (var i = 0; i < panels.length; i++) {
        if (panels[i].hasAttribute("data-lbee-bound-panel")) continue;
        panels[i].setAttribute("data-lbee-bound-panel", "");

        (function (root) {
          var parts = panel._parts(root);
          if (!parts || !parts.body) return;

          /* Sync the body to whatever the markup already declares, so a
             server-rendered collapsed panel does not render expanded for
             a frame before the script catches up. */
          parts.body.hidden = parts.toggle.getAttribute("aria-expanded") !== "true";

          parts.toggle.addEventListener("click", function () {
            panel.toggle(root);
          });
        })(panels[i]);
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.dataGrid — row selection for a Table.
   * Specification: /specifications/v1.0/components/data-display/data-grid.md
   *
   * Markup contract:
   *   <table class="lbee-table lbee-data-grid" data-lbee-data-grid id="g1">
   *     <thead><tr><th class="lbee-data-grid__select">
   *       <input type="checkbox" class="lbee-checkbox" data-lbee-grid-select-all
   *              aria-label="Select all rows on this page"></th>…</tr></thead>
   *     <tbody><tr><td class="lbee-data-grid__select">
   *       <input type="checkbox" class="lbee-checkbox" data-lbee-grid-select-row
   *              aria-label="Select lazybee Backup"></td>…</tr></tbody>
   *   </table>
   *
   * Sorting is lazybee.tableSort and is untouched. Without this module the
   * checkboxes still work as checkboxes and a server-rendered form can
   * post them; only the tri-state select-all and the bulk bar need it.
   *
   * No role="grid" and no aria-selected are written anywhere here — the
   * checkbox's checked state is the selection state. See the spec.
   * ---------------------------------------------------------------- */

  var dataGrid = {
    _resolve: function (ref) {
      if (typeof ref === "string") return document.getElementById(ref);
      return ref || null;
    },

    _rows: function (grid) {
      var boxes = grid.querySelectorAll("tbody [data-lbee-grid-select-row]");
      var out = [];
      for (var i = 0; i < boxes.length; i++) {
        if (!boxes[i].disabled) out.push(boxes[i]);
      }
      return out;
    },

    /** Selected rows as <tr> elements, in document order. */
    selected: function (ref) {
      var grid = dataGrid._resolve(ref);
      if (!grid) return [];
      var boxes = dataGrid._rows(grid);
      var out = [];
      for (var i = 0; i < boxes.length; i++) {
        if (boxes[i].checked) out.push(boxes[i].closest("tr"));
      }
      return out;
    },

    /**
     * Reflect the rows onto the select-all box, the row highlight, the
     * bulk bar and the status region. One function so the four can never
     * disagree about how many rows are selected.
     */
    _sync: function (grid) {
      var boxes = dataGrid._rows(grid);
      var count = 0;
      var i;

      for (i = 0; i < boxes.length; i++) {
        var row = boxes[i].closest("tr");
        if (boxes[i].checked) {
          count++;
          if (row) row.setAttribute("data-lbee-selected", "");
        } else if (row) {
          row.removeAttribute("data-lbee-selected");
        }
      }

      var all = grid.querySelector("[data-lbee-grid-select-all]");
      if (all) {
        /* Order matters: `indeterminate` is a property, not an attribute,
           and setting `checked` clears it in some engines — so checked
           first, mixed state second. */
        all.checked = boxes.length > 0 && count === boxes.length;
        all.indeterminate = count > 0 && count < boxes.length;
      }

      var scope = grid.closest(".lbee-app-shell__main") || document;

      var bulk = scope.querySelector("[data-lbee-grid-bulk]");
      if (bulk) bulk.hidden = count === 0;

      var counter = scope.querySelector("[data-lbee-grid-count]");
      if (counter) counter.textContent = String(count);

      /* A separate polite region rather than making the bulk bar live:
         the bar contains buttons, and announcing the whole thing on every
         tick is noise. */
      /* The wording is the host's, not ours. Search takes a noun
         (data-lbee-search-label) and keeps the sentence English, which is
         enough while the sentence is "N of M <noun> match" — but a
         selection count reads differently in every language, and
         "2 of 20 Zeilen selected" is not German. So the host supplies the
         whole string and we only substitute the numbers. Both default to
         English, so nothing changes for a grid that sets neither. */
      var status = scope.querySelector("[data-lbee-grid-status]");
      if (status) {
        status.textContent = count === 0
          ? grid.getAttribute("data-lbee-grid-status-empty") || "No rows selected"
          : (grid.getAttribute("data-lbee-grid-status-text") || "{count} of {total} rows selected")
              .replace("{count}", String(count))
              .replace("{total}", String(boxes.length));
      }

      dispatch("lbee:grid-selection", {
        id: grid.id,
        count: count,
        total: boxes.length
      });
    },

    selectAll: function (ref) {
      var grid = dataGrid._resolve(ref);
      if (!grid) return;
      var boxes = dataGrid._rows(grid);
      for (var i = 0; i < boxes.length; i++) boxes[i].checked = true;
      dataGrid._sync(grid);
    },

    clear: function (ref) {
      var grid = dataGrid._resolve(ref);
      if (!grid) return;
      var boxes = dataGrid._rows(grid);
      for (var i = 0; i < boxes.length; i++) boxes[i].checked = false;
      dataGrid._sync(grid);
    },

    bind: function (grid) {
      /* Delegated, so rows replaced by the application after a sort or a
         page change need no rebinding. */
      grid.addEventListener("change", function (event) {
        var target = event.target;

        if (target.hasAttribute && target.hasAttribute("data-lbee-grid-select-all")) {
          /* Read once, before the first row changes: each row's own
             `change` does not re-enter here (rows are not the select-all)
             but reading it in the loop would still be needlessly fragile. */
          var wanted = target.checked;
          var boxes = dataGrid._rows(grid);
          for (var i = 0; i < boxes.length; i++) boxes[i].checked = wanted;
          dataGrid._sync(grid);
          return;
        }

        if (target.hasAttribute && target.hasAttribute("data-lbee-grid-select-row")) {
          dataGrid._sync(grid);
        }
      });

      /* Reflect whatever the server rendered, so a grid arriving with rows
         already ticked shows its bulk bar and mixed select-all without the
         user touching anything. */
      dataGrid._sync(grid);
    },

    init: function (root) {
      var scope = root || document;
      var grids = scope.querySelectorAll("[data-lbee-data-grid]");

      for (var i = 0; i < grids.length; i++) {
        if (grids[i].hasAttribute("data-lbee-bound-grid")) continue;
        grids[i].setAttribute("data-lbee-bound-grid", "");
        dataGrid.bind(grids[i]);
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.tree — the role="tree" keyboard contract.
   * Specification: /specifications/v1.0/components/data-display/tree.md
   *
   * Markup contract:
   *   <ul class="lbee-tree" role="tree" aria-label="…" data-lbee-tree>
   *     <li role="none">
   *       <span class="lbee-tree__item" role="treeitem" aria-expanded="true">
   *         <svg class="lbee-tree__twisty" aria-hidden="true">…</svg>
   *         <span class="lbee-tree__label">src</span>
   *       </span>
   *       <ul role="group"> … </ul>
   *     </li>
   *   </ul>
   *
   * aria-level, aria-setsize, aria-posinset and tabindex are written by
   * this module from the DOM. Requiring the markup to keep them in sync by
   * hand is the commonest way a hand-built tree goes wrong.
   *
   * The tree is ONE tab stop. Exactly one item carries tabindex="0" and
   * the arrows move focus between items — that roving tabindex is what
   * makes it a tree rather than a list of links.
   * ---------------------------------------------------------------- */

  var TREE_ITEM = '[role="treeitem"]';

  var tree = {
    _typeahead: "",
    _typeaheadAt: 0,

    _resolve: function (ref) {
      if (typeof ref === "string") return document.getElementById(ref);
      return ref || null;
    },

    _root: function (item) {
      return item.closest('[role="tree"]');
    },

    /** The <ul role="group"> owned by this item, if it has one. */
    _group: function (item) {
      var li = item.parentElement;
      return li ? li.querySelector(':scope > [role="group"]') : null;
    },

    _isBranch: function (item) {
      return item.hasAttribute("aria-expanded");
    },

    _isExpanded: function (item) {
      return item.getAttribute("aria-expanded") === "true";
    },

    _isDisabled: function (item) {
      return item.getAttribute("aria-disabled") === "true";
    },

    /**
     * Every item the user can currently see, in visual order — i.e. not
     * inside a collapsed branch. Navigation walks what is visible, never
     * the underlying data.
     */
    _visible: function (root) {
      var all = root.querySelectorAll(TREE_ITEM);
      var out = [];
      for (var i = 0; i < all.length; i++) {
        var item = all[i];
        var hidden = false;
        var group = item.closest('[role="group"]');
        while (group) {
          if (group.hidden) { hidden = true; break; }
          group = group.parentElement ? group.parentElement.closest('[role="group"]') : null;
        }
        if (!hidden && !tree._isDisabled(item)) out.push(item);
      }
      return out;
    },

    _parentItem: function (item) {
      var group = item.closest('[role="group"]');
      if (!group) return null;
      var li = group.parentElement;
      return li ? li.querySelector(':scope > ' + TREE_ITEM) : null;
    },

    /** Move the single tabindex="0" onto `item` and focus it. */
    _focus: function (root, item) {
      if (!item) return;
      var all = root.querySelectorAll(TREE_ITEM);
      for (var i = 0; i < all.length; i++) all[i].setAttribute("tabindex", "-1");
      item.setAttribute("tabindex", "0");
      item.focus();
    },

    expand: function (item) {
      if (!item || !tree._isBranch(item) || tree._isExpanded(item)) return;
      item.setAttribute("aria-expanded", "true");
      var group = tree._group(item);
      if (group) group.hidden = false;
      dispatch("lbee:tree-toggle", { label: tree._label(item), expanded: true });
    },

    collapse: function (item) {
      if (!item || !tree._isBranch(item) || !tree._isExpanded(item)) return;
      var group = tree._group(item);

      /* Move focus out before hiding. Collapsing a branch that contains
         focus would otherwise drop focus to <body>, and the tree would
         lose its single tab stop entirely. */
      if (group && group.contains(document.activeElement)) {
        tree._focus(tree._root(item), item);
      }

      item.setAttribute("aria-expanded", "false");
      if (group) group.hidden = true;
      dispatch("lbee:tree-toggle", { label: tree._label(item), expanded: false });
    },

    toggle: function (item) {
      if (tree._isExpanded(item)) tree.collapse(item); else tree.expand(item);
    },

    _label: function (item) {
      var label = item.querySelector(".lbee-tree__label");
      return (label ? label.textContent : item.textContent).trim();
    },

    select: function (item) {
      if (!item || tree._isDisabled(item)) return;
      var root = tree._root(item);
      if (!root) return;
      var all = root.querySelectorAll(TREE_ITEM);
      for (var i = 0; i < all.length; i++) all[i].removeAttribute("aria-selected");
      item.setAttribute("aria-selected", "true");
      dispatch("lbee:tree-select", { label: tree._label(item) });
    },

    selected: function (ref) {
      var root = tree._resolve(ref);
      return root ? root.querySelector('[aria-selected="true"]') : null;
    },

    /** Move to the next visible item whose label starts with `chars`. */
    _typeaheadMove: function (root, current, chars) {
      var items = tree._visible(root);
      var start = items.indexOf(current);
      for (var i = 1; i <= items.length; i++) {
        var candidate = items[(start + i) % items.length];
        if (tree._label(candidate).toLowerCase().indexOf(chars) === 0) {
          tree._focus(root, candidate);
          return;
        }
      }
    },

    _onKeydown: function (root, event) {
      var item = event.target.closest(TREE_ITEM);
      if (!item) return;

      var items = tree._visible(root);
      var index = items.indexOf(item);
      var key = event.key;

      if (key === "ArrowDown") {
        event.preventDefault();
        tree._focus(root, items[Math.min(index + 1, items.length - 1)]);

      } else if (key === "ArrowUp") {
        event.preventDefault();
        tree._focus(root, items[Math.max(index - 1, 0)]);

      } else if (key === "ArrowRight") {
        event.preventDefault();
        if (tree._isBranch(item)) {
          if (tree._isExpanded(item)) {
            /* Already open: step into it. */
            var group = tree._group(item);
            var first = group ? group.querySelector(TREE_ITEM) : null;
            if (first) tree._focus(root, first);
          } else {
            tree.expand(item);
          }
        }
        /* A leaf does nothing — deliberately, not by omission. */

      } else if (key === "ArrowLeft") {
        event.preventDefault();
        if (tree._isBranch(item) && tree._isExpanded(item)) {
          tree.collapse(item);
        } else {
          var parent = tree._parentItem(item);
          if (parent) tree._focus(root, parent);
        }

      } else if (key === "Home") {
        event.preventDefault();
        tree._focus(root, items[0]);

      } else if (key === "End") {
        event.preventDefault();
        tree._focus(root, items[items.length - 1]);

      } else if (key === "Enter") {
        event.preventDefault();
        tree.select(item);
        if (tree._isBranch(item)) tree.toggle(item);

      } else if (key === " " || key === "Spacebar") {
        event.preventDefault();
        tree.select(item);

      } else if (key === "*") {
        event.preventDefault();
        /* Expand every sibling at this level — the one shortcut that is
           about the level rather than the item. */
        var container = item.closest('[role="group"]') || root;
        var siblings = container.querySelectorAll(':scope > li > ' + TREE_ITEM);
        for (var s = 0; s < siblings.length; s++) tree.expand(siblings[s]);

      } else if (key.length === 1 && /\S/.test(key) && !event.ctrlKey && !event.metaKey && !event.altKey) {
        /* Type-ahead. Accumulates while typing and resets after ~1s, so
           "ser" finds "servers" rather than jumping s, then e, then r. */
        var now = Date.now();
        if (now - tree._typeaheadAt > 1000) tree._typeahead = "";
        tree._typeaheadAt = now;
        tree._typeahead += key.toLowerCase();
        tree._typeaheadMove(root, item, tree._typeahead);
      }
    },

    bind: function (root) {
      /* Write the structural ARIA the markup should not have to maintain. */
      tree._describe(root);

      root.addEventListener("keydown", function (event) {
        tree._onKeydown(root, event);
      });

      root.addEventListener("click", function (event) {
        var item = event.target.closest(TREE_ITEM);
        if (!item || tree._isDisabled(item)) return;

        /* The twisty toggles without selecting; the label selects and, on
           a branch, also opens. */
        if (event.target.closest(".lbee-tree__twisty")) {
          tree.toggle(item);
        } else {
          tree.select(item);
          if (tree._isBranch(item) && !tree._isExpanded(item)) tree.expand(item);
        }
        tree._focus(root, item);
      });

      /* The initial tab stop: the selected item, else the first one. */
      var all = root.querySelectorAll(TREE_ITEM);
      for (var i = 0; i < all.length; i++) all[i].setAttribute("tabindex", "-1");
      var start = root.querySelector('[aria-selected="true"]') || all[0];
      if (start) start.setAttribute("tabindex", "0");

      /* Collapsed branches start with their group hidden, so the markup
         only has to state aria-expanded. */
      for (var j = 0; j < all.length; j++) {
        if (tree._isBranch(all[j]) && !tree._isExpanded(all[j])) {
          var g = tree._group(all[j]);
          if (g) g.hidden = true;
        }
      }
    },

    /** Set aria-level / setsize / posinset from the DOM. */
    _describe: function (root) {
      var walk = function (container, level) {
        var items = container.querySelectorAll(':scope > li > ' + TREE_ITEM);
        for (var i = 0; i < items.length; i++) {
          items[i].setAttribute("aria-level", String(level));
          items[i].setAttribute("aria-setsize", String(items.length));
          items[i].setAttribute("aria-posinset", String(i + 1));
          var group = tree._group(items[i]);
          if (group) walk(group, level + 1);
        }
      };
      walk(root, 1);
    },

    init: function (root) {
      var scope = root || document;
      var trees = scope.querySelectorAll("[data-lbee-tree]");

      for (var i = 0; i < trees.length; i++) {
        if (trees[i].hasAttribute("data-lbee-bound-tree")) continue;
        trees[i].setAttribute("data-lbee-bound-tree", "");
        tree.bind(trees[i]);
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.charts — data graphics
   *
   * Hook: data-lbee-chart="bar|bar-horizontal|bar-stacked|line|area|donut|gauge|sparkline|dots"
   * Options: data-lbee-chart-highlight, data-lbee-chart-bar-width="wide",
   * data-lbee-chart-target (+ -target-label), data-lbee-chart-actual,
   * data-lbee-chart-unit (dots) — see data-graphics/chart.md.
   *
   * The <table> inside the figure is the source, not a duplicate of it:
   * this module reads the table and draws the SVG from those values, so
   * what a reader sees and what a screen reader gets cannot drift apart.
   * Without JavaScript the table is simply what the page shows.
   *
   * The chart is not a tab stop and its marks are not focusable. The
   * hover tooltip is a convenience for pointer users; the keyboard and
   * assistive-technology route to every value is the table, which is
   * always present and always complete (data-graphics/chart.md).
   * ---------------------------------------------------------------- */

  var charts = {
    SVG_NS: "http://www.w3.org/2000/svg",
    /* Mark specs (data-graphics/chart.md): a bar is capped rather than
       filling its band, the rounded data end is 4px, marks are separated
       by a 2px gap in the surface colour. */
    MAX_BAR: 24,
    /* A single vertical column takes ~60% of its band, up to 40px: wide
       enough to read as a column rather than a rule once there is room,
       and still separated from its neighbours. Horizontal and grouped
       bars keep the 24px cap — a 40px row or a group of 40px columns is a
       slab. */
    MAX_COLUMN: 40,
    COLUMN_SHARE: 0.62,
    BAR_RADIUS: 4,
    MARK_GAP: 2,
    SERIES_MAX: 7,
    /* Axis-tick metrics, in pixels at font-size.label. Tick text is
       estimated from these rather than measured: the SVG is still
       detached while the axes are laid out, and getComputedTextLength()
       would force it into the document for a number the estimate already
       gets right. TICK_CHAR_W sizes the y-gutter and decides how many
       category labels fit; TICK_LINE_H is one line of tick text, the
       vertical equivalent; TICK_GAP is the clearance that keeps two
       neighbouring labels from touching. */
    TICK_CHAR_W: 7,
    TICK_LINE_H: 14,
    TICK_GAP: 8,

    el: function (name, attrs) {
      var node = document.createElementNS(charts.SVG_NS, name);
      for (var key in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, key)) {
          node.setAttribute(key, attrs[key]);
        }
      }
      return node;
    },

    /** Read the figure's table into { categories, series }. */
    parse: function (table) {
      var headRow = table.querySelector("thead tr");
      var bodyRows = table.querySelectorAll("tbody tr");
      if (!headRow || !bodyRows.length) return null;

      var headCells = headRow.children;
      var series = [];
      var i, j;

      for (i = 1; i < headCells.length; i++) {
        series.push({ name: headCells[i].textContent.trim(), values: [], labels: [] });
      }
      if (!series.length) return null;

      var categories = [];
      for (i = 0; i < bodyRows.length; i++) {
        var cells = bodyRows[i].children;
        if (!cells.length) continue;
        categories.push(cells[0].textContent.trim());
        for (j = 1; j < cells.length && j - 1 < series.length; j++) {
          var cell = cells[j];
          /* data-lbee-value is the escape hatch for anything the cell
             renders in a form parseFloat would get wrong — a thousands
             separator, a currency symbol, a unit suffix. The cell's own
             text is what the tooltip shows, so the reader always sees the
             value in the form the author wrote it. */
          var raw = cell.getAttribute("data-lbee-value");
          var num = raw === null
            ? parseFloat(cell.textContent.replace(/[^0-9.\-]/g, ""))
            : parseFloat(raw);
          series[j - 1].values.push(isNaN(num) ? 0 : num);
          series[j - 1].labels.push(cell.textContent.trim());
        }
      }
      if (!categories.length) return null;

      /* Slots are assigned in order and never cycled: an eighth series
         would repeat a colour and silently claim to be the first one. */
      if (series.length > charts.SERIES_MAX) series = series.slice(0, charts.SERIES_MAX);
      return { categories: categories, series: series };
    },

    /** Round a domain up to a readable step, so ticks land on 0/50/100. */
    niceMax: function (max, count) {
      if (max <= 0) return 1;
      var rough = max / (count || 4);
      var mag = Math.pow(10, Math.floor(Math.log(rough) / Math.LN10));
      var norm = rough / mag;
      var step = mag * (norm >= 5 ? 10 : norm >= 2 ? 5 : norm >= 1 ? 2 : 1);
      return Math.ceil(max / step) * step;
    },

    ticks: function (max, count) {
      var out = [];
      var step = max / count;
      for (var i = 0; i <= count; i++) out.push(i * step);
      return out;
    },

    format: function (value) {
      try {
        return new Intl.NumberFormat(document.documentElement.lang || undefined).format(value);
      } catch (e) {
        return String(value);
      }
    },

    /** Path for a bar rounded at the data end and square at the baseline. */
    barPath: function (x, y, w, h, r, horizontal) {
      if (h <= 0 || w <= 0) return "";
      var rad = Math.min(r, horizontal ? w : h, (horizontal ? h : w) / 2);
      if (horizontal) {
        return "M" + x + "," + y +
          "H" + (x + w - rad) + "a" + rad + "," + rad + " 0 0 1 " + rad + "," + rad +
          "V" + (y + h - rad) + "a" + rad + "," + rad + " 0 0 1 " + (-rad) + "," + rad +
          "H" + x + "Z";
      }
      return "M" + x + "," + (y + h) +
        "V" + (y + rad) + "a" + rad + "," + rad + " 0 0 1 " + rad + "," + (-rad) +
        "H" + (x + w - rad) + "a" + rad + "," + rad + " 0 0 1 " + rad + "," + rad +
        "V" + (y + h) + "Z";
    },

    /* -------------------------------------------------------------- *
     * Tooltip
     * -------------------------------------------------------------- */

    tooltip: {
      build: function (fig) {
        var node = document.createElement("div");
        node.className = "lbee-chart__tooltip";
        node.hidden = true;
        /* Not aria-live and not referenced by the plot: it duplicates
           what the table already exposes, and announcing it on every
           pointer move would talk over the reader. */
        node.setAttribute("aria-hidden", "true");
        fig.appendChild(node);
        return node;
      },

      /** rows: [{ slot, name, label }] — labels are untrusted table text. */
      show: function (fig, node, title, rows, x, y) {
        while (node.firstChild) node.removeChild(node.firstChild);

        var heading = document.createElement("span");
        heading.className = "lbee-chart__tooltip-title";
        heading.textContent = title;
        node.appendChild(heading);

        for (var i = 0; i < rows.length; i++) {
          var row = document.createElement("div");
          row.className = "lbee-chart__tooltip-row";
          row.setAttribute("data-lbee-series", rows[i].slot);

          var key = document.createElement("span");
          key.className = "lbee-chart__tooltip-key";
          row.appendChild(key);

          var name = document.createElement("span");
          name.textContent = rows[i].name;
          row.appendChild(name);

          var value = document.createElement("span");
          value.className = "lbee-chart__tooltip-value";
          value.textContent = rows[i].label;
          row.appendChild(value);

          node.appendChild(row);
        }

        node.hidden = false;
        charts.tooltip.place(fig, node, x, y);
      },

      place: function (fig, node, x, y) {
        var bounds = fig.getBoundingClientRect();
        var width = node.offsetWidth;
        var height = node.offsetHeight;
        var left = x - width / 2;
        /* Kept inside the figure rather than allowed to overflow it: the
           figure may sit in a card with `overflow: clip`, which would
           crop a tooltip that leaves its box. */
        if (left < 0) left = 0;
        if (left + width > bounds.width) left = bounds.width - width;
        var top = y - height - 12;
        if (top < 0) top = y + 16;
        node.style.transform = "translate(" + Math.round(left) + "px," + Math.round(top) + "px)";
      },

      hide: function (fig, node) {
        node.hidden = true;
        fig.removeAttribute("data-lbee-chart-active");
        var active = fig.querySelectorAll("[data-lbee-active]");
        for (var i = 0; i < active.length; i++) active[i].removeAttribute("data-lbee-active");
      }
    },

    /* -------------------------------------------------------------- *
     * Rendering
     * -------------------------------------------------------------- */

    render: function (fig) {
      var table = fig.querySelector("table");
      if (!table) return;

      var data = charts.parse(table);
      var previous = fig.querySelector(".lbee-chart__plot, .lbee-chart__empty");
      if (previous) previous.parentNode.removeChild(previous);
      var oldLegend = fig.querySelector(".lbee-chart__legend");
      if (oldLegend) oldLegend.parentNode.removeChild(oldLegend);

      var anchor = fig.querySelector(".lbee-chart__data") || null;

      if (!data) {
        var empty = document.createElement("p");
        empty.className = "lbee-chart__empty";
        empty.textContent = fig.getAttribute("data-lbee-chart-empty") || "No data to display.";
        fig.insertBefore(empty, anchor);
        return;
      }

      /* A legend from two colours on. A single series needs none — the
         caption already names what is plotted, and a box with one swatch
         restates it. In a donut the *categories* carry the colours, not
         the columns, so that is what its legend is built from. Gauge and
         sparkline never get one: a gauge has one value and a sparkline is
         a shape, not a set of identities. */
      var chartType = fig.getAttribute("data-lbee-chart") || "bar";
      var wantsLegend = chartType === "donut"
        ? data.categories.length > 1
        : chartType !== "gauge" && chartType !== "sparkline" && chartType !== "dots" && data.series.length > 1;
      if (wantsLegend) {
        fig.insertBefore(charts.legend(fig, data), anchor);
      }

      var width = Math.max(fig.clientWidth || 0, 240);
      var svg = charts.plot(fig, data, width);
      fig.insertBefore(svg, anchor);
    },

    legend: function (fig, data) {
      var type = fig.getAttribute("data-lbee-chart");
      var isLine = type === "line" || type === "area";
      var list = document.createElement("ul");
      list.className = "lbee-chart__legend";

      /* A donut's slices are its categories, so the legend names those —
         and it is the only place their names appear, which is why a donut
         without a legend is unreadable rather than merely plain. */
      var names = type === "donut"
        ? data.categories
        : null;
      if (names) {
        var restAt = charts.highlightIndex(fig, data, "data-lbee-chart-rest");
        for (var k = 0; k < names.length; k++) {
          var slice = document.createElement("li");
          slice.className = "lbee-chart__legend-item";
          slice.setAttribute("data-lbee-series", (k % charts.SERIES_MAX) + 1);
          if (k === restAt) slice.setAttribute("data-lbee-rest", "");

          var sliceKey = document.createElement("span");
          sliceKey.className = "lbee-chart__key";
          sliceKey.setAttribute("aria-hidden", "true");
          slice.appendChild(sliceKey);

          var sliceLabel = document.createElement("span");
          sliceLabel.className = "lbee-chart__legend-label";
          sliceLabel.textContent = names[k];
          slice.appendChild(sliceLabel);

          list.appendChild(slice);
        }
        return list;
      }

      for (var i = 0; i < data.series.length; i++) {
        var item = document.createElement("li");
        item.className = "lbee-chart__legend-item";
        item.setAttribute("data-lbee-series", i + 1);

        var key = document.createElement("span");
        key.className = "lbee-chart__key" + (isLine ? " lbee-chart__key--line" : "");
        key.setAttribute("aria-hidden", "true");
        item.appendChild(key);

        var label = document.createElement("span");
        label.className = "lbee-chart__legend-label";
        label.textContent = data.series[i].name;
        item.appendChild(label);

        list.appendChild(item);
      }
      return list;
    },

    /** Label the plot from the figure's own caption title. */
    nameSvg: function (fig, svg) {
      var caption = fig.querySelector(".lbee-chart__title");
      if (caption) {
        if (!caption.id) caption.id = "lbee-chart-title-" + (++charts.uid);
        svg.setAttribute("aria-labelledby", caption.id);
      } else {
        svg.setAttribute("aria-label", "Chart");
      }
    },

    /* -------------------------------------------------------------- *
     * Radial forms — donut, gauge
     *
     * Angles run clockwise from twelve o'clock, which is where a reader
     * starts. -PI/2 is that origin in SVG's coordinate system.
     * -------------------------------------------------------------- */

    polar: function (cx, cy, r, angle) {
      return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
    },

    /** Path for one ring segment between two angles. */
    /** A ring segment between two angles with slightly rounded corners
        (rc px), as quadratic curves at each of the four corners. Used where
        a theme draws charts "rounded": segments stay segments, only their
        corners soften. */
    roundedRingPath: function (cx, cy, rOuter, rInner, a0, a1, rc) {
      if (a1 - a0 <= 0) return "";
      var span = a1 - a0;
      rc = Math.max(0, Math.min(rc, (rOuter - rInner) / 2, span * rInner / 2));
      var dO = rc / rOuter, dI = rc / rInner;
      var P = function (r, a) { var q = charts.polar(cx, cy, r, a); return q[0] + "," + q[1]; };
      var large = span - 2 * dO > Math.PI ? 1 : 0;
      var largeI = span - 2 * dI > Math.PI ? 1 : 0;
      return "M" + P(rOuter, a0 + dO) +
        " A" + rOuter + "," + rOuter + " 0 " + large + " 1 " + P(rOuter, a1 - dO) +
        " Q" + P(rOuter, a1) + " " + P(rOuter - rc, a1) +
        " L" + P(rInner + rc, a1) +
        " Q" + P(rInner, a1) + " " + P(rInner, a1 - dI) +
        " A" + rInner + "," + rInner + " 0 " + largeI + " 0 " + P(rInner, a0 + dI) +
        " Q" + P(rInner, a0) + " " + P(rInner + rc, a0) +
        " L" + P(rOuter - rc, a0) +
        " Q" + P(rOuter, a0) + " " + P(rOuter, a0 + dO) + " Z";
    },

    ringPath: function (cx, cy, rOuter, rInner, a0, a1) {
      if (a1 - a0 <= 0) return "";
      /* A full ring cannot be drawn as one arc — start and end coincide,
         so the renderer draws nothing. Split it at the halfway point. */
      if (a1 - a0 >= Math.PI * 2 - 0.0001) {
        var half = a0 + Math.PI;
        return charts.ringPath(cx, cy, rOuter, rInner, a0, half) + " " +
          charts.ringPath(cx, cy, rOuter, rInner, half, a0 + Math.PI * 2);
      }
      var large = a1 - a0 > Math.PI ? 1 : 0;
      var o0 = charts.polar(cx, cy, rOuter, a0);
      var o1 = charts.polar(cx, cy, rOuter, a1);
      var i1 = charts.polar(cx, cy, rInner, a1);
      var i0 = charts.polar(cx, cy, rInner, a0);
      return "M" + o0[0] + "," + o0[1] +
        "A" + rOuter + "," + rOuter + " 0 " + large + " 1 " + o1[0] + "," + o1[1] +
        "L" + i1[0] + "," + i1[1] +
        "A" + rInner + "," + rInner + " 0 " + large + " 0 " + i0[0] + "," + i0[1] +
        "Z";
    },

    /** Centre figure: the value large, its label small and muted below. */
    centreFigure: function (svg, cx, cy, value, label) {
      var valueNode = charts.el("text", {
        class: "lbee-chart__centre-value", x: cx, y: cy, "text-anchor": "middle"
      });
      valueNode.textContent = value;
      svg.appendChild(valueNode);

      if (label) {
        var labelNode = charts.el("text", {
          /* Close under the value (chart.css lifts the value by 0.35em), so
             the two read as one figure centred in the ring. */
          class: "lbee-chart__centre-label", x: cx, y: cy + 14, "text-anchor": "middle"
        });
        labelNode.textContent = label;
        svg.appendChild(labelNode);
      }
    },

    drawDonut: function (svg, fig, data, width, height) {
      /* A donut reads one series: the categories are the slices. Further
         columns would need a second ring, which is a different chart and
         a worse one. */
      var series = data.series[0];
      var total = 0;
      var i;
      for (i = 0; i < series.values.length; i++) total += series.values[i] || 0;
      if (total <= 0) return;

      var cx = width / 2;
      var cy = height / 2;
      var rOuter = Math.max(Math.min(width, height) / 2 - 4, 8);
      var rInner = rOuter * 0.62;
      var rMid = (rOuter + rInner) / 2;
      /* The 2px separator is an angular gap of the same arc length at the
         middle of the ring, so it looks like the gap between two bars
         rather than growing with the radius. */
      var gap = charts.MARK_GAP / rMid;
      var tooltipNode = fig.querySelector(".lbee-chart__tooltip") || charts.tooltip.build(fig);

      /* Theme choices, read once per draw (a theme switch redraws). */
      var ds = window.getComputedStyle(fig);
      var rounded = ds.getPropertyValue("--lbee-chart-donut-style").trim() === "rounded";
      var restAt = charts.highlightIndex(fig, data, "data-lbee-chart-rest");
      var restFill = restAt > -1 && ds.getPropertyValue("--lbee-chart-muted-pattern").trim() === "hatch"
        ? charts.hatch(svg) : null;

      var angle = -Math.PI / 2;
      for (i = 0; i < series.values.length; i++) {
        var value = series.values[i] || 0;
        var sweep = (value / total) * Math.PI * 2;
        var path;
        if (rounded) {
          /* Segments with softened corners and an even 6px gap. A slice
             smaller than its gap still shows as a sliver of 1px. */
          var g = 6 / rMid;
          var s0 = angle + g / 2, s1 = angle + sweep - g / 2;
          if (s1 - s0 < 1 / rMid) { s0 = angle + sweep / 2 - 0.5 / rMid; s1 = s0 + 1 / rMid; }
          path = charts.el("path", {
            class: "lbee-chart__slice",
            d: charts.roundedRingPath(cx, cy, rOuter, rInner, s0, s1, 6),
            "data-lbee-series": (i % charts.SERIES_MAX) + 1
          });
          if (i === restAt && restFill) path.style.fill = restFill;
        } else {
          /* Only inset the gap when the slice can spare it; a sliver would
             otherwise disappear entirely and the reader would count one
             category too few. */
          var inset = sweep > gap * 2 ? gap / 2 : 0;
          path = charts.el("path", {
            class: "lbee-chart__slice",
            d: charts.ringPath(cx, cy, rOuter, rInner, angle + inset, angle + sweep - inset),
            "data-lbee-series": (i % charts.SERIES_MAX) + 1
          });
          if (i === restAt && restFill) path.style.fill = restFill;
        }
        if (i === restAt) path.setAttribute("data-lbee-rest", "");
        svg.appendChild(path);

        charts.bindMark(fig, svg, path, {
          node: path,
          title: data.categories[i],
          rows: [{
            slot: (i % charts.SERIES_MAX) + 1,
            name: series.name,
            label: series.labels[i] || ""
          }],
          tooltip: tooltipNode
        });

        angle += sweep;
      }

      charts.centreFigure(
        svg, cx, cy,
        fig.getAttribute("data-lbee-chart-centre-value") || charts.format(total),
        fig.getAttribute("data-lbee-chart-centre-label") || ""
      );
    },

    drawGauge: function (svg, fig, data, width, height) {
      /* One value against a maximum. The arc is open at the bottom —
         270 degrees, not a full ring — so a gauge is never mistaken for a
         donut whose remainder happens to be uncoloured. */
      var series = data.series[0];
      var value = series.values[0] || 0;
      var maxAttr = parseFloat(fig.getAttribute("data-lbee-chart-max"));
      var max = isNaN(maxAttr) ? charts.niceMax(value, 4) : maxAttr;
      if (max <= 0) max = 1;

      var START = Math.PI * 0.75;
      var SWEEP = Math.PI * 1.5;
      var fraction = Math.min(Math.max(value / max, 0), 1);

      /* Blocks variant (data-lbee-chart-gauge="blocks"): a half circle of
         separate segments, as massive as the chart's columns. Filled
         segments run through the signature gradient where the theme has
         one (Hive), else they take --lbee-chart-gauge-clr. */
      if (fig.getAttribute("data-lbee-chart-gauge") === "blocks") {
        var COUNT = parseInt(fig.getAttribute("data-lbee-chart-blocks"), 10) || 14;
        var bcx = width / 2;
        var bOuter = Math.max(Math.min(width / 2, height - 12) - 4, 8);
        var bInner = bOuter * 0.66;
        /* Room below the horizon for the round ends of the first and last block. */
        var bcy = Math.min(height - 6, bOuter + 8);
        /* Segments with softened corners — the block form, in the same
           rounded language as the donut — separated by an even 5px gap. */
        var bMid = (bOuter + bInner) / 2;
        var step = Math.PI / COUNT;
        var gapB = 5 / bMid;
        var on = Math.round(COUNT * fraction);
        var gs = window.getComputedStyle(fig);
        var graded = gs.getPropertyValue("--lbee-clr-signature-start").trim() !== gs.getPropertyValue("--lbee-clr-signature-end").trim();
        for (var b = 0; b < COUNT; b++) {
          var block = charts.el("path", {
            class: b < on ? "lbee-chart__gauge-fill" : "lbee-chart__gauge-track",
            d: charts.roundedRingPath(bcx, bcy, bOuter, bInner, Math.PI + b * step + gapB / 2, Math.PI + (b + 1) * step - gapB / 2, 4)
          });
          if (b < on && graded) block.style.fill = charts.signatureAt(on > 1 ? b / (on - 1) : 0);
          svg.appendChild(block);
        }
        charts.centreFigure(
          svg, bcx, bcy - bInner * 0.42,
          fig.getAttribute("data-lbee-chart-centre-value") || (series.labels[0] || charts.format(value)),
          fig.getAttribute("data-lbee-chart-centre-label") || data.categories[0] || ""
        );
        return;
      }

      var cx = width / 2;
      var cy = height / 2 + 8;
      var rOuter = Math.max(Math.min(width, height) / 2 - 4, 8);
      var rInner = rOuter * 0.72;

      /* Rounded themes (--lbee-chart-donut-style: rounded) draw the gauge
         like the donut: stroked arcs with round ends, the donut's ring
         weight, so the two read as one family on a dashboard. */
      if (window.getComputedStyle(fig).getPropertyValue("--lbee-chart-donut-style").trim() === "rounded") {
        var rO = rOuter, rI = rOuter * 0.62;
        var rs = window.getComputedStyle(fig);
        /* Hive: the fill runs through the signature gradient and the
           unfilled track is hatched, like a chart's context bars and the
           unfilled part of a Progress. Each only where the theme asks. */
        var trackNode = charts.el("path", {
          class: "lbee-chart__gauge-track",
          d: charts.roundedRingPath(cx, cy, rO, rI, START, START + SWEEP, 6)
        });
        if (rs.getPropertyValue("--lbee-chart-muted-pattern").trim() === "hatch") {
          trackNode.style.fill = charts.hatch(svg);
        }
        svg.appendChild(trackNode);
        if (fraction > 0) {
          var fillNode = charts.el("path", {
            class: "lbee-chart__gauge-fill",
            d: charts.roundedRingPath(cx, cy, rO, rI, START, START + Math.max(SWEEP * fraction, 1 / rO), 6),
            "data-lbee-series": 1
          });
          if (rs.getPropertyValue("--lbee-clr-signature-start").trim() !== rs.getPropertyValue("--lbee-clr-signature-end").trim()) {
            svg.appendChild(charts.arcGradient(svg, fillNode, cx, cy, rO, rI, START, START + Math.max(SWEEP * fraction, 1 / rO)));
          } else {
            svg.appendChild(fillNode);
          }
        }
        charts.centreFigure(
          svg, cx, cy,
          fig.getAttribute("data-lbee-chart-centre-value") || (series.labels[0] || charts.format(value)),
          fig.getAttribute("data-lbee-chart-centre-label") || data.categories[0] || ""
        );
        return;
      }

      svg.appendChild(charts.el("path", {
        class: "lbee-chart__gauge-track",
        d: charts.ringPath(cx, cy, rOuter, rInner, START, START + SWEEP)
      }));

      if (fraction > 0) {
        svg.appendChild(charts.el("path", {
          class: "lbee-chart__gauge-fill",
          d: charts.ringPath(cx, cy, rOuter, rInner, START, START + SWEEP * fraction),
          "data-lbee-series": 1
        }));
      }

      charts.centreFigure(
        svg, cx, cy,
        fig.getAttribute("data-lbee-chart-centre-value") || (series.labels[0] || charts.format(value)),
        fig.getAttribute("data-lbee-chart-centre-label") || data.categories[0] || ""
      );
    },

    drawSparkline: function (svg, fig, data, width, height) {
      /* No axes, no ticks, no legend: a sparkline is a shape beside a
         number, and every piece of chrome it grows makes it a small bad
         line chart instead. The number it accompanies carries the value;
         the table carries the rest. */
      var series = data.series[0];
      var values = series.values;
      if (!values.length) return;

      var pad = 4;
      var min = values[0];
      var max = values[0];
      var i;
      for (i = 1; i < values.length; i++) {
        if (values[i] < min) min = values[i];
        if (values[i] > max) max = values[i];
      }
      /* Scaled to its own range, not to zero — the whole point is the
         shape of the movement, and a flat line at the top of a
         zero-based plot shows none of it. This is the one place the
         zero-baseline rule does not apply, and it is safe here only
         because a sparkline carries no axis to misread. */
      var span = max - min || 1;
      var plotW = Math.max(width - pad * 2, 1);
      var plotH = Math.max(height - pad * 2, 1);
      var step = values.length > 1 ? plotW / (values.length - 1) : 0;

      var pointX = function (n) { return pad + step * n; };
      var pointY = function (v) { return pad + plotH - ((v - min) / span) * plotH; };

      var d = "";
      for (i = 0; i < values.length; i++) {
        d += (i ? "L" : "M") + pointX(i) + "," + pointY(values[i]);
      }

      /* data-lbee-chart-line="gradient": the line graph's gradient variant,
         left to right in user space so a flat series still gets it. */
      var grad = null;
      if (fig.getAttribute("data-lbee-chart-line") === "gradient") {
        var gid = "lbee-chart-sig-" + (++charts.uid);
        var gdefs = charts.el("defs", {});
        var lg = charts.el("linearGradient", {
          id: gid, gradientUnits: "userSpaceOnUse",
          x1: pointX(0), y1: 0, x2: pointX(values.length - 1), y2: 0
        });
        lg.appendChild(charts.el("stop", { offset: "0", class: "lbee-chart__stop--start" }));
        lg.appendChild(charts.el("stop", { offset: "0.55", class: "lbee-chart__stop--mid" }));
        lg.appendChild(charts.el("stop", { offset: "1", class: "lbee-chart__stop--end" }));
        gdefs.appendChild(lg);
        svg.appendChild(gdefs);
        grad = "url(#" + gid + ")";
      }

      if (fig.getAttribute("data-lbee-chart-fill") !== null) {
        var area = charts.el("path", {
          class: "lbee-chart__area" + (grad ? " lbee-chart__area--gradient" : ""),
          d: d + "L" + pointX(values.length - 1) + "," + (pad + plotH) +
            "L" + pointX(0) + "," + (pad + plotH) + "Z",
          "data-lbee-series": 1
        });
        if (grad) area.style.fill = grad;
        svg.appendChild(area);
      }

      var line = charts.el("path", {
        class: "lbee-chart__line", d: d, "data-lbee-series": 1
      });
      if (grad) line.style.stroke = grad;
      svg.appendChild(line);

      /* One dot, on the last point: where the series has got to is the
         only position a sparkline is asked about. */
      var dot = charts.el("circle", {
        class: "lbee-chart__dot",
        cx: pointX(values.length - 1), cy: pointY(values[values.length - 1]), r: 3,
        "data-lbee-series": 1
      });
      if (grad) dot.style.fill = "var(--lbee-clr-signature-end)";
      svg.appendChild(dot);
    },

    plot: function (fig, data, width) {
      var type = fig.getAttribute("data-lbee-chart") || "bar";
      var horizontal = type === "bar-horizontal";
      var stacked = type === "bar-stacked";
      var isLine = type === "line" || type === "area";

      var styles = window.getComputedStyle(fig);
      var height = parseFloat(styles.getPropertyValue("--lbee-chart-plot-h")) || 0;
      /* --lbee-chart-plot-h is authored in rem; resolve it against the root
         font size rather than assuming 16px, so a host that scales type
         gets a proportionally taller plot. */
      if (height && styles.getPropertyValue("--lbee-chart-plot-h").indexOf("rem") > -1) {
        height *= parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
      }
      if (!height) height = 256;

      var svgRadial = charts.el("svg", {
        class: "lbee-chart__plot",
        viewBox: "0 0 " + width + " " + height,
        role: "img",
        preserveAspectRatio: "xMidYMid meet"
      });
      charts.nameSvg(fig, svgRadial);

      /* Radial forms size themselves to the narrower side; in a card the
         plot spans the full width, so a wide gauge would run into the
         border. The card's gutter is kept clear on both sides by drawing
         into a shifted group with that much less width. */
      if (type === "donut" || type === "gauge") {
        var rGutter = parseFloat(styles.getPropertyValue("--lbee-chart-gutter-inline")) || 0;
        if (rGutter && styles.getPropertyValue("--lbee-chart-gutter-inline").indexOf("rem") > -1) {
          rGutter *= parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
        }
        rGutter = Math.min(rGutter, width / 4);
        var radialRoot = svgRadial;
        if (rGutter > 0) {
          radialRoot = charts.el("g", { transform: "translate(" + rGutter + " 0)" });
          svgRadial.appendChild(radialRoot);
        }
        if (type === "donut") {
          charts.drawDonut(radialRoot, fig, data, width - 2 * rGutter, height);
        } else {
          charts.drawGauge(radialRoot, fig, data, width - 2 * rGutter, height);
        }
        return svgRadial;
      }
      if (type === "sparkline") {
        charts.drawSparkline(svgRadial, fig, data, width, height);
        return svgRadial;
      }
      if (type === "dots") {
        charts.drawDots(svgRadial, fig, data, width);
        return svgRadial;
      }

      /* Options for the axis forms (data-graphics/chart.md):
         highlight — one category in colour, every other one muted;
         bar-width="wide" — bars fill their band instead of capping at 24px;
         target — a dashed goal line, included in the value domain;
         actual — how many points are measured, the rest is a forecast. */
      var highlight = charts.highlightSet(fig, data);
      var wide = fig.getAttribute("data-lbee-chart-bar-width") === "wide";
      var target = parseFloat(fig.getAttribute("data-lbee-chart-target"));
      if (isNaN(target)) target = null;
      var actual = parseInt(fig.getAttribute("data-lbee-chart-actual"), 10);
      if (isNaN(actual) || actual < 1 || actual >= data.categories.length) actual = null;

      var max = 0;
      var i, j, sum;
      for (i = 0; i < data.categories.length; i++) {
        sum = 0;
        for (j = 0; j < data.series.length; j++) {
          var v = data.series[j].values[i] || 0;
          sum += v;
          if (!stacked && v > max) max = v;
        }
        if (stacked && sum > max) max = sum;
      }
      if (target !== null && target > max) max = target;
      var tickCount = 4;
      var domain = charts.niceMax(max, tickCount);
      var tickValues = charts.ticks(domain, tickCount);

      /* Gutters are measured from the longest label rather than fixed:
         a five-digit axis needs more room than a one-digit one, and a
         guessed constant is what makes ticks collide with the plot. */
      var longest = 0;
      for (i = 0; i < tickValues.length; i++) {
        longest = Math.max(longest, charts.format(tickValues[i]).length);
      }
      if (horizontal) {
        for (i = 0; i < data.categories.length; i++) {
          longest = Math.max(longest, data.categories[i].length);
        }
      }
      /* Clearance the context asks for on top of the measured gutter:
         zero on a page, the card's inline padding inside a card, where
         the SVG spans the full width and a y-axis label would otherwise
         sit against the card's border. */
      var gutter = parseFloat(styles.getPropertyValue("--lbee-chart-gutter-inline")) || 0;
      if (gutter && styles.getPropertyValue("--lbee-chart-gutter-inline").indexOf("rem") > -1) {
        gutter *= parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
      }

      var padLeft = Math.round(longest * charts.TICK_CHAR_W + 12) + gutter;
      var padBottom = 28;
      /* Room above the plot for a highlight pill (data-lbee-chart-highlight-label). */
      var padTop = fig.hasAttribute("data-lbee-chart-highlight-label") || fig.hasAttribute("data-lbee-chart-actual") ? 40 : 8;
      var padRight = 12 + gutter;

      var plotW = Math.max(width - padLeft - padRight, 40);
      var plotH = Math.max(height - padTop - padBottom, 40);

      var svg = charts.el("svg", {
        class: "lbee-chart__plot",
        viewBox: "0 0 " + width + " " + height,
        role: "img",
        preserveAspectRatio: "xMidYMid meet"
      });

      charts.nameSvg(fig, svg);

      var scaleValue = function (value) {
        return (horizontal ? plotW : plotH) * (value / domain);
      };

      /* Gridlines and ticks --------------------------------------- */
      for (i = 0; i < tickValues.length; i++) {
        var offset = scaleValue(tickValues[i]);
        if (horizontal) {
          var gx = padLeft + offset;
          svg.appendChild(charts.el("line", {
            class: "lbee-chart__grid-line",
            x1: gx, y1: padTop, x2: gx, y2: padTop + plotH
          }));
          var xLabel = charts.el("text", {
            class: "lbee-chart__tick lbee-chart__tick--x",
            x: gx, y: padTop + plotH + 18
          });
          xLabel.textContent = charts.format(tickValues[i]);
          svg.appendChild(xLabel);
        } else {
          var gy = padTop + plotH - offset;
          svg.appendChild(charts.el("line", {
            class: "lbee-chart__grid-line",
            x1: padLeft, y1: gy, x2: padLeft + plotW, y2: gy
          }));
          var yLabel = charts.el("text", {
            class: "lbee-chart__tick lbee-chart__tick--y",
            x: padLeft - 8, y: gy + 4
          });
          yLabel.textContent = charts.format(tickValues[i]);
          svg.appendChild(yLabel);
        }
      }

      var bandCount = data.categories.length;
      var band = (horizontal ? plotH : plotW) / bandCount;

      /* Category labels ------------------------------------------- */

      /* Thinned to what fits: every nth label is drawn, where n is the
         smallest stride whose labels clear each other. Drawing all of
         them is what turns a month of daily categories into a smear, and
         a smeared axis is not more informative than a sparse one — it is
         less, because none of it can be read.

         Thinning removes no information. Every category keeps its mark,
         its tooltip and its row in the table, and the table is the
         complete equivalent this group builds every graphic on. The axis
         is furniture: this is the same trade the value axis already
         makes with four ticks instead of one per value.

         The stride is anchored on the LAST category and counted
         backwards, so the most recent band in a time series always keeps
         its label — that is the one a reader looks to first, and the
         series that need thinning at all are overwhelmingly time series.
         A uniform stride keeps the drawn labels evenly spaced, so the
         axis still reads as a regular scale rather than an arbitrary
         selection of days. */
      var labelSpan;
      if (horizontal) {
        /* Stacked down the y-axis: one line of tick text has to fit. */
        labelSpan = charts.TICK_LINE_H + charts.TICK_GAP;
      } else {
        labelSpan = 0;
        for (i = 0; i < bandCount; i++) {
          labelSpan = Math.max(labelSpan, data.categories[i].length * charts.TICK_CHAR_W);
        }
        labelSpan += charts.TICK_GAP;
      }
      var stride = Math.max(1, Math.ceil(labelSpan / band));

      for (i = 0; i < bandCount; i++) {
        if ((bandCount - 1 - i) % stride !== 0) continue;
        var centre = (horizontal ? padTop : padLeft) + band * i + band / 2;
        var label;
        if (horizontal) {
          label = charts.el("text", {
            class: "lbee-chart__tick lbee-chart__tick--y",
            x: padLeft - 8, y: centre + 4
          });
        } else {
          label = charts.el("text", {
            class: "lbee-chart__tick lbee-chart__tick--x",
            x: centre, y: padTop + plotH + 18
          });
        }
        label.textContent = data.categories[i];
        svg.appendChild(label);
      }

      var tooltipNode = fig.querySelector(".lbee-chart__tooltip") || charts.tooltip.build(fig);

      if (isLine) {
        charts.drawLines(svg, fig, data, {
          type: type, padLeft: padLeft, padTop: padTop, plotW: plotW, plotH: plotH,
          band: band, domain: domain, tooltip: tooltipNode, actual: actual
        });
      } else {
        charts.drawBars(svg, fig, data, {
          horizontal: horizontal, stacked: stacked, padLeft: padLeft, padTop: padTop,
          plotW: plotW, plotH: plotH, band: band, domain: domain, tooltip: tooltipNode,
          highlight: highlight, wide: wide
        });
      }

      /* Target line, over the marks: it is read against them. */
      if (target !== null && !horizontal) {
        var ty = padTop + plotH - plotH * (target / domain);
        svg.appendChild(charts.el("line", {
          class: "lbee-chart__target", x1: padLeft, x2: padLeft + plotW, y1: ty, y2: ty
        }));
        var targetLabel = charts.el("text", {
          class: "lbee-chart__target-label", x: padLeft + plotW, y: ty - 6
        });
        targetLabel.textContent = fig.getAttribute("data-lbee-chart-target-label") || charts.format(target);
        svg.appendChild(targetLabel);
      }

      /* The zero line last, so it sits over the marks that touch it. */
      svg.appendChild(charts.el("line", {
        class: "lbee-chart__baseline",
        x1: padLeft,
        y1: horizontal ? padTop : padTop + plotH,
        x2: horizontal ? padLeft : padLeft + plotW,
        y2: padTop + plotH
      }));

      return svg;
    },

    drawBars: function (svg, fig, data, ctx) {
      var seriesCount = data.series.length;
      var thickness, groupThickness;

      if (ctx.wide && !ctx.stacked && seriesCount === 1) {
        /* Wide bars fill the band and keep a gap the size of a mark gap
           times three between neighbours. Opt-in: the default cap is what
           keeps a two-category chart from turning into two slabs. */
        thickness = ctx.band - charts.MARK_GAP * 3;
      } else if (!ctx.horizontal && (ctx.stacked || seriesCount === 1)) {
        thickness = Math.min(charts.MAX_COLUMN, Math.max(ctx.band * charts.COLUMN_SHARE, Math.min(charts.MAX_BAR, ctx.band - 8)));
      } else if (ctx.stacked || seriesCount === 1) {
        thickness = Math.min(charts.MAX_BAR, ctx.band - 8);
      } else {
        groupThickness = Math.min(charts.MAX_BAR * seriesCount, ctx.band - 8);
        thickness = (groupThickness - charts.MARK_GAP * (seriesCount - 1)) / seriesCount;
      }
      if (thickness < 1) thickness = 1;

      /* Highlight fills: the signature gradient (flat series 1 in the base
         theme), and — where the theme asks for it — hatched context bars.
         Both inline, because the bar rule sets fill from the series colour
         and a stylesheet rule outranks a presentation attribute. */
      var hlFill = null, mutedFill = null;
      var afterBars = [];
      var hlCount = 0;
      if (ctx.highlight) for (var hc = 0; hc < ctx.highlight.length; hc++) if (ctx.highlight[hc]) hlCount++;
      var labelOne = hlCount === 1 && fig.hasAttribute("data-lbee-chart-highlight-label");
      /* The first series is the signature gradient, not only when
         highlighted — flat series 1 in base, where the signature is series
         1. Not in a stack: a gradient segment reads as a fourth value. */
      var mainFill = charts.signature(svg, ctx.horizontal);
      if (ctx.highlight) {
        hlFill = charts.signature(svg);
        if (window.getComputedStyle(fig).getPropertyValue("--lbee-chart-muted-pattern").trim() === "hatch") {
          mutedFill = charts.hatch(svg);
        }
      }

      for (var i = 0; i < data.categories.length; i++) {
        var bandStart = (ctx.horizontal ? ctx.padTop : ctx.padLeft) + ctx.band * i;
        var stackOffset = 0;

        /* Only the outermost segment of a stack has a free end to round;
           a radius on a segment with another one on top of it cuts notches
           into the bar at every join. Zero values draw nothing, so the
           outermost segment is the last one with a value. */
        var stackEnd = -1;
        if (ctx.stacked) {
          for (var k = 0; k < seriesCount; k++) {
            if ((data.series[k].values[i] || 0) > 0) stackEnd = k;
          }
        }

        var stackMarks = ctx.stacked ? [] : null;
        for (var j = 0; j < seriesCount; j++) {
          var value = data.series[j].values[i] || 0;
          var extent = (ctx.horizontal ? ctx.plotW : ctx.plotH) * (value / ctx.domain);
          var x, y, w, h;

          if (ctx.stacked) {
            /* The 2px gap comes out of the segment, not out of the stack:
               the total still reads against the axis. */
            var gap = j === 0 ? 0 : charts.MARK_GAP;
            if (ctx.horizontal) {
              x = ctx.padLeft + stackOffset + gap;
              y = bandStart + (ctx.band - thickness) / 2;
              w = Math.max(extent - gap, 0);
              h = thickness;
            } else {
              x = bandStart + (ctx.band - thickness) / 2;
              y = ctx.padTop + ctx.plotH - stackOffset - extent;
              w = thickness;
              h = Math.max(extent - gap, 0);
            }
            stackOffset += extent;
          } else if (ctx.horizontal) {
            x = ctx.padLeft;
            y = bandStart + (ctx.band - (seriesCount === 1 ? thickness : groupThickness)) / 2 +
              j * (thickness + charts.MARK_GAP);
            w = extent;
            h = thickness;
          } else {
            x = bandStart + (ctx.band - (seriesCount === 1 ? thickness : groupThickness)) / 2 +
              j * (thickness + charts.MARK_GAP);
            y = ctx.padTop + ctx.plotH - extent;
            w = thickness;
            h = extent;
          }

          var path = charts.el("path", {
            class: "lbee-chart__bar",
            d: charts.barPath(x, y, w, h, ctx.stacked && j !== stackEnd ? 0 : (ctx.wide || thickness > 28 ? charts.BAR_RADIUS * 2 : charts.BAR_RADIUS), ctx.horizontal),
            "data-lbee-series": j + 1
          });
          if (ctx.highlight && ctx.highlight[i]) {
            path.setAttribute("data-lbee-highlight", "");
            if (seriesCount === 1) path.style.fill = hlFill;
            /* The value of a single highlighted bar, as a pill above it with
               a dot on the bar's end (data-lbee-chart-highlight-label). */
            if (labelOne && seriesCount === 1 && !ctx.horizontal && h > 0) {
              var bx = x + w / 2;
              var text = data.series[0].labels[i] || charts.format(value);
              var pw = text.length * charts.TICK_CHAR_W + 18;
              var pill = charts.el("g", { class: "lbee-chart__hl-label" });
              pill.appendChild(charts.el("rect", {
                class: "lbee-chart__hl-pill", x: bx - pw / 2, y: y - 34, width: pw, height: 22, rx: 11
              }));
              var ptxt = charts.el("text", { class: "lbee-chart__hl-pill-txt", x: bx, y: y - 19 });
              ptxt.textContent = text;
              pill.appendChild(ptxt);
              pill.appendChild(charts.el("circle", { class: "lbee-chart__hl-dot", cx: bx, cy: y, r: 4 }));
              afterBars.push(pill);
            }
          } else if (mutedFill) {
            path.style.fill = mutedFill;
            path.setAttribute("class", "lbee-chart__bar lbee-chart__bar--hatched");
          } else if (j === 0 && !ctx.highlight && !ctx.stacked) {
            path.style.fill = mainFill;
          }
          svg.appendChild(path);

          /* The hit target is the whole band, never only the painted
             pixels — a one-pixel bar is otherwise unhoverable. */
          charts.bindMark(fig, svg, path, {
            hit: ctx.horizontal
              ? { x: ctx.padLeft, y: bandStart, width: ctx.plotW, height: ctx.band }
              : { x: bandStart, y: ctx.padTop, width: ctx.band, height: ctx.plotH },
            title: data.categories[i],
            rows: charts.rowsAt(data, i),
            single: !ctx.stacked && seriesCount > 1 ? j : -1,
            group: stackMarks,
            tooltip: ctx.tooltip
          });
          if (stackMarks) stackMarks.push(path);
        }
      }
      /* Labels last, so no neighbouring bar paints over them. */
      for (var ab = 0; ab < afterBars.length; ab++) svg.appendChild(afterBars[ab]);
    },

    drawLines: function (svg, fig, data, ctx) {
      var pointX = function (i) { return ctx.padLeft + ctx.band * i + ctx.band / 2; };
      var pointY = function (value) {
        return ctx.padTop + ctx.plotH - ctx.plotH * (value / ctx.domain);
      };
      var i, j;

      /* With data-lbee-chart-actual the series splits at the last measured
         point: measured on the left as usual, forecast on the right as a
         dashed line over a hatched area, and a marker at the split. The
         forecast area is hatched rather than tinted so it reads as "not
         yet" without a second colour. */
      var last = ctx.actual ? ctx.actual - 1 : data.categories.length - 1;

      /* Gradient variant (data-lbee-chart-line="gradient"): the first series
         is drawn in the signature gradient across the plot's width — in
         user space, so a flat line (a zero-height bounding box) still gets
         it. Flat series 1 red in the base theme. */
      var lineGrad = null;
      if (fig.getAttribute("data-lbee-chart-line") === "gradient") {
        var gid = "lbee-chart-sig-" + (++charts.uid);
        var gdefs = charts.el("defs", {});
        var lg = charts.el("linearGradient", {
          id: gid, gradientUnits: "userSpaceOnUse",
          /* Over the measured part only, when there is a forecast: the
             gradient ends on the last measured value, not somewhere in
             the future. */
          x1: pointX(0), y1: 0, x2: ctx.actual ? pointX(last) : pointX(data.categories.length - 1), y2: 0
        });
        lg.appendChild(charts.el("stop", { offset: "0", class: "lbee-chart__stop--start" }));
        lg.appendChild(charts.el("stop", { offset: "0.55", class: "lbee-chart__stop--mid" }));
        lg.appendChild(charts.el("stop", { offset: "1", class: "lbee-chart__stop--end" }));
        gdefs.appendChild(lg);
        svg.appendChild(gdefs);
        lineGrad = "url(#" + gid + ")";
      }
      var baseY = ctx.padTop + ctx.plotH;
      var hatchId = null;
      if (ctx.actual) hatchId = charts.hatch(svg);

      for (j = 0; j < data.series.length; j++) {
        var d = "";
        for (i = 0; i <= last; i++) {
          d += (i ? "L" : "M") + pointX(i) + "," + pointY(data.series[j].values[i] || 0);
        }

        if (ctx.actual) {
          var fd = "M" + pointX(last) + "," + pointY(data.series[j].values[last] || 0);
          for (i = last + 1; i < data.categories.length; i++) {
            fd += "L" + pointX(i) + "," + pointY(data.series[j].values[i] || 0);
          }
          var farea = charts.el("path", {
            class: "lbee-chart__area lbee-chart__area--forecast",
            d: fd + "L" + pointX(data.categories.length - 1) + "," + baseY + "L" + pointX(last) + "," + baseY + "Z",
            "data-lbee-series": j + 1
          });
          /* Inline, because .lbee-chart__area sets fill from the series
             colour and a stylesheet rule outranks a presentation attribute. */
          farea.style.fill = hatchId;
          svg.appendChild(farea);
          svg.appendChild(charts.el("path", {
            class: "lbee-chart__line lbee-chart__line--forecast", d: fd, "data-lbee-series": j + 1
          }));
        }

        if (ctx.type === "area") {
          var area = d +
            "L" + pointX(last) + "," + baseY +
            "L" + pointX(0) + "," + baseY + "Z";
          var areaPath = charts.el("path", {
            class: "lbee-chart__area" + (lineGrad && j === 0 ? " lbee-chart__area--gradient" : ""),
            d: area, "data-lbee-series": j + 1
          });
          if (lineGrad && j === 0) areaPath.style.fill = lineGrad;
          svg.appendChild(areaPath);
        }

        var linePath = charts.el("path", {
          class: "lbee-chart__line", d: d, "data-lbee-series": j + 1
        });
        if (lineGrad && j === 0) linePath.style.stroke = lineGrad;
        svg.appendChild(linePath);
      }

      if (ctx.actual) {
        svg.appendChild(charts.el("line", {
          class: "lbee-chart__marker", x1: pointX(last), x2: pointX(last), y1: ctx.padTop + 22, y2: baseY
        }));
      }

      /* Dots are the reader's anchor on a sparse series and clutter on a
         dense one; past two dozen points the line carries it alone. */
      /* The gradient variant is a shape, not a set of points: no dots,
         only the marker's at the split. */
      if (data.categories.length <= 24 && !lineGrad) {
        for (j = 0; j < data.series.length; j++) {
          for (i = 0; i < data.categories.length; i++) {
            var dotNode = charts.el("circle", {
              class: "lbee-chart__dot" + (ctx.actual && i > last ? " lbee-chart__dot--forecast" : ""),
              cx: pointX(i), cy: pointY(data.series[j].values[i] || 0), r: 4,
              "data-lbee-series": j + 1
            });
            if (lineGrad && j === 0 && !(ctx.actual && i > last)) {
              dotNode.style.fill = charts.signatureAt(data.categories.length > 1 ? i / (data.categories.length - 1) : 0);
            }
            svg.appendChild(dotNode);
          }
        }
      }

      /* At the split: a dot on the last measured value and its value in an
         ink pill above the marker — "Oct · 10,400" — the one number a
         forecast chart is read for. */
      if (ctx.actual) {
        var mx = pointX(last);
        var my = pointY(data.series[0].values[last] || 0);
        var mtext = data.categories[last] + " · " + (data.series[0].labels[last] || charts.format(data.series[0].values[last] || 0));
        var mw = mtext.length * charts.TICK_CHAR_W + 18;
        var mg = charts.el("g", { class: "lbee-chart__hl-label" });
        mg.appendChild(charts.el("rect", { class: "lbee-chart__hl-pill", x: mx - mw / 2, y: ctx.padTop, width: mw, height: 22, rx: 11 }));
        var mt = charts.el("text", { class: "lbee-chart__hl-pill-txt", x: mx, y: ctx.padTop + 15 });
        mt.textContent = mtext;
        mg.appendChild(mt);
        mg.appendChild(charts.el("circle", { class: "lbee-chart__hl-dot", cx: mx, cy: my, r: 5 }));
        svg.appendChild(mg);
      }

      var crosshair = charts.el("line", {
        class: "lbee-chart__crosshair",
        y1: ctx.padTop, y2: ctx.padTop + ctx.plotH, x1: 0, x2: 0
      });
      crosshair.setAttribute("hidden", "");
      svg.appendChild(crosshair);

      /* One band-wide hit area per category: the reader aims at a date,
         never at a 2px line. */
      for (i = 0; i < data.categories.length; i++) {
        var hit = charts.el("rect", {
          class: "lbee-chart__mark-hit",
          x: ctx.padLeft + ctx.band * i, y: ctx.padTop,
          width: ctx.band, height: ctx.plotH
        });
        charts.bindMark(fig, svg, null, {
          node: hit,
          title: data.categories[i],
          rows: charts.rowsAt(data, i),
          crosshair: crosshair,
          crosshairX: pointX(i),
          tooltip: ctx.tooltip
        });
        svg.appendChild(hit);
      }
    },

    /** A vertical signature gradient (start → mid → end) in this svg; returns its url(). */
    signature: function (svg, horizontal) {
      var id = "lbee-chart-sig-" + (++charts.uid);
      var defs = charts.el("defs", {});
      var grad = charts.el("linearGradient", horizontal
        ? { id: id, x1: 0, y1: 0, x2: 1, y2: 0 }
        : { id: id, x1: 0, y1: 0, x2: 0, y2: 1 });
      grad.appendChild(charts.el("stop", { offset: "0", class: "lbee-chart__stop--start" }));
      grad.appendChild(charts.el("stop", { offset: "0.55", class: "lbee-chart__stop--mid" }));
      grad.appendChild(charts.el("stop", { offset: "1", class: "lbee-chart__stop--end" }));
      defs.appendChild(grad);
      svg.appendChild(defs);
      return "url(#" + id + ")";
    },

    /**
     * The signature gradient along an arc, which SVG cannot do: a linear
     * gradient runs across the arc's box, not along its curve. The shape
     * (with its rounded corners) becomes a clip path, and under it the arc
     * is filled with thin wedges, each in the gradient's colour at its
     * angle. Each wedge overlaps the next a little so no seam shows.
     */
    arcGradient: function (svg, shape, cx, cy, rO, rI, a0, a1) {
      var id = "lbee-chart-arc-" + (++charts.uid);
      var defs = charts.el("defs", {});
      var clip = charts.el("clipPath", { id: id });
      clip.appendChild(charts.el("path", { d: shape.getAttribute("d") }));
      defs.appendChild(clip);
      svg.appendChild(defs);

      var g = charts.el("g", { "clip-path": "url(#" + id + ")" });
      /* Pointer and tooltip bindings still find the shape. */
      shape.style.fill = "transparent";
      var n = Math.max(Math.ceil((a1 - a0) / 0.03), 2);
      var step = (a1 - a0) / n;
      for (var k = 0; k < n; k++) {
        var wedge = charts.el("path", {
          d: charts.ringPath(cx, cy, rO + 1, rI - 1, a0 + k * step, Math.min(a0 + (k + 1) * step + step * 0.6, a1)),
          "aria-hidden": "true"
        });
        wedge.style.fill = charts.signatureAt(n > 1 ? k / (n - 1) : 0);
        g.appendChild(wedge);
      }
      g.appendChild(shape);
      return g;
    },

    /** The signature gradient's colour at t (0 = start, 1 = end), as a CSS value. */
    signatureAt: function (t) {
      return t < 0.5
        ? "color-mix(in oklab, var(--lbee-clr-signature-mid) " + Math.round(t * 200) + "%, var(--lbee-clr-signature-start))"
        : "color-mix(in oklab, var(--lbee-clr-signature-end) " + Math.round((t - 0.5) * 200) + "%, var(--lbee-clr-signature-mid))";
    },

    /** A diagonal hatch in --lbee-chart-muted-clr in this svg; returns its url(). */
    hatch: function (svg) {
      var id = "lbee-chart-hatch-" + (++charts.uid);
      var defs = charts.el("defs", {});
      var pattern = charts.el("pattern", {
        id: id, width: 7, height: 7, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)"
      });
      pattern.appendChild(charts.el("rect", { class: "lbee-chart__hatch-line", width: 2.5, height: 7 }));
      defs.appendChild(pattern);
      svg.appendChild(defs);
      return "url(#" + id + ")";
    },

    /** The highlighted categories as a list of booleans, or null. Accepts
        everything highlightIndex does, plus ranges and lists of 1-based
        positions: "22-28", "3,5,9-11". */
    highlightSet: function (fig, data) {
      var raw = fig.getAttribute("data-lbee-chart-highlight");
      if (raw === null || raw === "") return null;
      var n = data.categories.length;
      var set = [];
      var any = false;
      for (var k = 0; k < n; k++) set.push(false);
      var parts = /^[0-9,\s-]+$/.test(raw) ? raw.split(",") : [raw];
      for (var p = 0; p < parts.length; p++) {
        var part = parts[p].trim();
        var range = /^(\d+)\s*-\s*(\d+)$/.exec(part);
        if (range) {
          for (var r = parseInt(range[1], 10); r <= parseInt(range[2], 10); r++) {
            if (r >= 1 && r <= n) { set[r - 1] = true; any = true; }
          }
        } else {
          fig.setAttribute("data-lbee-chart-highlight-probe", part);
          var idx = charts.highlightIndex(fig, data, "data-lbee-chart-highlight-probe");
          fig.removeAttribute("data-lbee-chart-highlight-probe");
          if (idx > -1) { set[idx] = true; any = true; }
        }
      }
      return any ? set : null;
    },

    /** data-lbee-chart-highlight: "last", a 1-based position, or a category name. */
    highlightIndex: function (fig, data, attr) {
      var raw = fig.getAttribute(attr || "data-lbee-chart-highlight");
      if (raw === null || raw === "") return -1;
      if (raw === "last") return data.categories.length - 1;
      var n = parseInt(raw, 10);
      if (String(n) === raw.trim()) return n >= 1 && n <= data.categories.length ? n - 1 : -1;
      return data.categories.indexOf(raw.trim());
    },

    /* Dot matrix: one column per category, each value counted out in
       dots filled from the bottom, six across and eight high. A dot stands
       for data-lbee-chart-unit (default: the smallest whole number that fits
       the largest value into the 48 cells). Reads as "how many", which a
       bar answers less vividly once the counts are small and discrete.
       The first series is the one counted. */
    drawDots: function (svg, fig, data, width) {
      var values = data.series[0].values;
      var labels = data.series[0].labels;
      var n = data.categories.length;
      var COLS = 6, ROWS = 8, CAP = COLS * ROWS;
      var max = 0;
      for (var m = 0; m < values.length; m++) if (values[m] > max) max = values[m];
      var unit = parseFloat(fig.getAttribute("data-lbee-chart-unit"));
      if (!(unit > 0)) unit = Math.max(1, Math.ceil(max / CAP));
      var hlSet = charts.highlightSet(fig, data);
      var gradient = fig.getAttribute("data-lbee-chart-dots") === "gradient";

      var colW = width / n;
      var pad = 10;
      var cell = Math.min((colW - pad * 2) / COLS, 16);
      var top = 52;
      var height = top + ROWS * cell + 4;
      svg.setAttribute("viewBox", "0 0 " + width + " " + height);

      var tooltipNode = fig.querySelector(".lbee-chart__tooltip") || charts.tooltip.build(fig);

      for (var i = 0; i < n; i++) {
        var x0 = colW * i + (i ? pad : 0);
        var group = charts.el("g", { class: "lbee-chart__dots-col" });
        if (hlSet && hlSet[i]) group.setAttribute("data-lbee-highlight", "");
        if (i) {
          group.appendChild(charts.el("line", {
            class: "lbee-chart__grid-line", x1: colW * i, x2: colW * i, y1: 0, y2: height
          }));
        }
        var name = charts.el("text", { class: "lbee-chart__dots-label", x: x0, y: 12 });
        name.textContent = data.categories[i];
        group.appendChild(name);
        var value = charts.el("text", { class: "lbee-chart__dots-value", x: x0, y: 38 });
        value.textContent = labels[i];
        group.appendChild(value);

        var filled = Math.min(CAP, Math.round((values[i] || 0) / unit));
        for (var k = 0; k < CAP; k++) {
          var row = ROWS - 1 - Math.floor(k / COLS);
          var dot = charts.el("circle", {
            class: "lbee-chart__dot-cell" + (k < filled ? " is-on" : ""),
            cx: x0 + (k % COLS) * cell + cell / 2,
            cy: top + row * cell + cell / 2,
            r: cell * 0.36
          });
          /* Gradient variant: each filled row takes its step of the
             signature gradient, start at the top, end at the bottom —
             flat red in the base theme, plum → red → sand in Hive. */
          if (gradient && k < filled) dot.style.fill = charts.signatureAt(row / (ROWS - 1));
          group.appendChild(dot);
        }
        svg.appendChild(group);

        charts.bindMark(fig, svg, null, {
          hit: { x: colW * i, y: 0, width: colW, height: height },
          title: data.categories[i],
          rows: charts.rowsAt(data, i),
          single: -1,
          tooltip: tooltipNode
        });
      }
    },

    rowsAt: function (data, index) {
      var rows = [];
      for (var j = 0; j < data.series.length; j++) {
        rows.push({
          slot: j + 1,
          name: data.series[j].name,
          label: data.series[j].labels[index] || ""
        });
      }
      return rows;
    },

    bindMark: function (fig, svg, mark, opts) {
      var node = opts.node;
      if (!node) {
        node = charts.el("rect", {
          class: "lbee-chart__mark-hit",
          x: opts.hit.x, y: opts.hit.y, width: opts.hit.width, height: opts.hit.height
        });
        svg.appendChild(node);
      }

      var enter = function (event) {
        var bounds = fig.getBoundingClientRect();
        var rows = opts.rows;
        if (opts.single > -1) rows = [opts.rows[opts.single]];
        fig.setAttribute("data-lbee-chart-active", "");
        if (mark) mark.setAttribute("data-lbee-active", "");
        /* A stack is one category: its hit target is the whole band, so
           every segment in it is the thing pointed at, not only the top
           one whose target happens to lie above the others. */
        if (opts.group) for (var g = 0; g < opts.group.length; g++) opts.group[g].setAttribute("data-lbee-active", "");
        if (opts.crosshair) {
          opts.crosshair.removeAttribute("hidden");
          opts.crosshair.setAttribute("x1", opts.crosshairX);
          opts.crosshair.setAttribute("x2", opts.crosshairX);
        }
        charts.tooltip.show(
          fig, opts.tooltip, opts.title, rows,
          event.clientX - bounds.left,
          event.clientY - bounds.top
        );
      };

      var leave = function () {
        if (opts.crosshair) opts.crosshair.setAttribute("hidden", "");
        charts.tooltip.hide(fig, opts.tooltip);
      };

      node.addEventListener("pointerenter", enter);
      node.addEventListener("pointermove", enter);
      node.addEventListener("pointerleave", leave);
    },

    uid: 0,

    /** Re-render on width change; a chart drawn in pixels cannot reflow. */
    observe: function (fig) {
      if (typeof window.ResizeObserver === "undefined") return;
      var last = fig.clientWidth;
      var pending = null;
      var observer = new ResizeObserver(function () {
        if (fig.clientWidth === last) return;
        last = fig.clientWidth;
        if (pending) window.clearTimeout(pending);
        pending = window.setTimeout(function () { charts.render(fig); }, 120);
      });
      observer.observe(fig);
    },

    /** Enhance every [data-lbee-chart] inside root (default: document). */
    init: function (root) {
      var scope = root || document;
      var figs = scope.querySelectorAll("[data-lbee-chart]");

      for (var i = 0; i < figs.length; i++) {
        if (figs[i].hasAttribute("data-lbee-bound-chart")) continue;
        figs[i].setAttribute("data-lbee-bound-chart", "");
        charts.render(figs[i]);
        charts.observe(figs[i]);
      }

      /* A theme decides how context marks are drawn (flat or hatched),
         which the renderer reads once per draw — so a theme switch
         redraws. Colours alone follow the tokens without a redraw. */
      if (!charts.lookBound) {
        charts.lookBound = true;
        document.addEventListener("lbee:look-change", function () {
          var bound = document.querySelectorAll("[data-lbee-bound-chart]");
          for (var k = 0; k < bound.length; k++) charts.render(bound[k]);
        });
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * Top layer — where every floating surface has to live.
   *
   * A menu, tooltip or popover is positioned against something inside the
   * page, and is then clipped by whatever the page happens to be built
   * from. Two clippers do it on this system, and they stack:
   *
   *   .lbee-table-wrapper sets overflow-x: auto so a wide table can scroll.
   *   CSS Overflow 3 does not allow `visible` beside a scrolling axis, so
   *   overflow-y computes to auto as well — the wrapper clips vertically
   *   although only horizontal scrolling was ever meant. That takes out
   *   any position: absolute surface.
   *
   *   .lbee-card carries backdrop-filter, because a Card is glass. A
   *   backdrop-filter makes the element a containing block for
   *   position: fixed descendants, so fixed does not reach the viewport
   *   either — the card catches it and its own overflow: clip cuts it.
   *
   * No z-index escapes a clip, and no positioning scheme escapes both
   * clippers. The top layer does: an element with the popover attribute
   * paints above the whole document, outside every ancestor's overflow,
   * transform and stacking context. It keeps its place in the DOM, so
   * custom properties still inherit and events still bubble — which is
   * what makes this different from moving the node to <body>, the trick
   * that costs Select2 its tokens.
   *
   * `manual` and not `auto`: these components already own Escape,
   * outside-click and one-open-at-a-time. Auto would add a second,
   * competing light-dismiss.
   *
   * Detection is a real check rather than a version test, and everything
   * falls back to the `hidden` attribute the markup already carries — so
   * a browser without the API keeps a working, if clippable, menu.
   * Not a module of its own; nothing is exported.
   * ---------------------------------------------------------------- */

  var topLayer = {
    supported: typeof HTMLElement !== "undefined" &&
      Object.prototype.hasOwnProperty.call(HTMLElement.prototype, "popover") &&
      typeof HTMLElement.prototype.showPopover === "function",

    /* Called once per surface, at bind time. The markup ships the element
       `hidden` so a page without JavaScript shows nothing; from here on the
       popover state does that job, and the two must not both be in play —
       `hidden` would win and the surface would never appear. */
    enable: function (el) {
      if (!el || !topLayer.supported || el.hasAttribute("popover")) return;
      el.setAttribute("popover", "manual");
      el.hidden = false;
    },

    isOpen: function (el) {
      if (!el) return false;
      if (topLayer.supported && el.hasAttribute("popover")) {
        return el.matches(":popover-open");
      }
      return !el.hidden;
    },

    show: function (el) {
      if (!el) return;
      if (topLayer.supported && el.hasAttribute("popover")) {
        if (!el.matches(":popover-open")) el.showPopover();
        return;
      }
      el.hidden = false;
    },

    hide: function (el) {
      if (!el) return;
      if (topLayer.supported && el.hasAttribute("popover")) {
        if (el.matches(":popover-open")) el.hidePopover();
        return;
      }
      el.hidden = true;
    },

    /*
     * Place a surface against its anchor, in viewport coordinates.
     *
     * `side` is the caller's preferred edge — "bottom" (the default),
     * "top", "start" or "end". It is a preference and not an instruction:
     * the surface flips to the opposite edge when the preferred one cannot
     * hold it and the opposite one can, which is the whole reason the
     * placement is computed rather than declared. Whatever it settles on is
     * written to data-lbee-placement, so CSS can point an arrow the right way
     * and a caller can read where the surface actually went.
     *
     * `alignEnd` aligns the surface's trailing edge with the anchor's on
     * the cross axis; both axes are then clamped into the viewport, because
     * a surface that opens half offscreen is no better than a clipped one.
     *
     * Call it only while the surface is showing — a display:none box has no
     * dimensions to measure, and every value here comes from measurement
     * rather than from what the CSS was expected to produce.
     */
    place: function (surface, anchor, options) {
      if (!surface || !anchor) return;
      var opt = options || {};
      var margin = 8;
      var gap = opt.gap === undefined ? 4 : opt.gap;
      var side = opt.side || "bottom";
      var a = anchor.getBoundingClientRect();
      /* matchWidth: the surface takes the anchor's width — a list under a
         field. Set before measuring, or the height is the one at the old
         width. A fixed surface's 100% is the viewport, never the field. */
      if (opt.matchWidth) surface.style.inlineSize = a.width + "px";
      var s = surface.getBoundingClientRect();
      var left, top, placement;

      if (side === "start" || side === "end") {
        /* Beside the anchor. `start`/`end` are writing-mode names; the
           document direction decides which physical side they mean. */
        var rtl = getComputedStyle(surface).direction === "rtl";
        var wantLeft = (side === "start") !== rtl;
        var roomLeft = a.left - gap - margin;
        var roomRight = window.innerWidth - a.right - gap - margin;
        var room = wantLeft ? roomLeft : roomRight;
        var other = wantLeft ? roomRight : roomLeft;
        if (s.width > room && other > room) wantLeft = !wantLeft;
        left = wantLeft ? a.left - gap - s.width : a.right + gap;
        top = opt.alignEnd ? a.bottom - s.height : a.top;
        placement = wantLeft ? "start" : "end";
      } else {
        var wantTop = side === "top";
        var roomBelow = window.innerHeight - a.bottom - gap - margin;
        var roomAbove = a.top - gap - margin;
        var have = wantTop ? roomAbove : roomBelow;
        var alt = wantTop ? roomBelow : roomAbove;
        if (s.height > have && alt > have) wantTop = !wantTop;
        top = wantTop ? a.top - gap - s.height : a.bottom + gap;
        left = opt.alignEnd ? a.right - s.width : a.left;
        if (opt.center) left = a.left + a.width / 2 - s.width / 2;
        placement = wantTop ? "top" : "bottom";
      }

      left = Math.max(margin, Math.min(left, window.innerWidth - s.width - margin));
      top = Math.max(margin, Math.min(top, window.innerHeight - s.height - margin));

      surface.style.left = left + "px";
      surface.style.top = top + "px";
      surface.setAttribute("data-lbee-placement", placement);
    },

    /* Fixed coordinates go stale the moment anything scrolls, and a surface
       left behind while its anchor moves is worse than a clipped one. The
       listeners live only while something is open. */
    track: function (handler, on) {
      var method = on ? "addEventListener" : "removeEventListener";
      window[method]("scroll", handler, true);
      window[method]("resize", handler);
    }
  };

  /* ---------------------------------------------------------------- *
   * Menu navigation — the keyboard contract every role="menu" shares:
   * Split Button, Dropdown Menu and Context Menu all move focus the same
   * way, so the rules live once. Items are one tab stop as a group;
   * arrows move between enabled items and wrap at both ends; Home/End
   * jump; a printable character jumps to the next item starting with it.
   * Not a module of its own — nothing is exported. Each menu component
   * passes its item selector, because the classes differ while the
   * behaviour does not.
   * ---------------------------------------------------------------- */

  var menuNav = {
    /** Enabled, visible items only — a disabled item is skipped by arrows. */
    items: function (menu, selector) {
      var all = menu.querySelectorAll(selector);
      var out = [];
      for (var i = 0; i < all.length; i++) {
        if (all[i].disabled || all[i].hidden) continue;
        if (all[i].getAttribute("aria-disabled") === "true") continue;
        out.push(all[i]);
      }
      return out;
    },

    /** Move focus within the menu, wrapping at both ends. */
    move: function (menu, selector, from, delta) {
      var items = menuNav.items(menu, selector);
      if (!items.length) return;
      var index = items.indexOf(from);
      var next;
      if (index === -1) {
        next = delta > 0 ? 0 : items.length - 1;
      } else {
        next = (index + delta + items.length) % items.length;
      }
      items[next].focus();
    },

    /** Focus the next item after `from` whose label starts with `ch`. */
    typeahead: function (menu, selector, from, ch) {
      var items = menuNav.items(menu, selector);
      if (!items.length) return;
      var start = items.indexOf(from);
      ch = ch.toLowerCase();
      for (var i = 1; i <= items.length; i++) {
        var item = items[(start + i) % items.length];
        if (item.textContent.trim().toLowerCase().charAt(0) === ch) {
          item.focus();
          return;
        }
      }
    },

    /**
     * The keydown handler for a menu element. `close` is what the owning
     * component does on Escape. Tab is deliberately not handled: hiding
     * the menu while the focused item is still inside it drops focus to
     * <body>, and the browser then advances from the top of the document
     * instead of from the control. The owner's focusout handler closes it
     * once focus has actually landed somewhere else.
     */
    keydown: function (event, menu, selector, close) {
      var item = event.target.closest(selector);

      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        menuNav.move(menu, selector, item, 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        menuNav.move(menu, selector, item, -1);
      } else if (event.key === "Home") {
        event.preventDefault();
        menuNav.move(menu, selector, null, 1);
      } else if (event.key === "End") {
        event.preventDefault();
        menuNav.move(menu, selector, null, -1);
      } else if (event.key.length === 1 && !event.altKey && !event.ctrlKey && !event.metaKey) {
        menuNav.typeahead(menu, selector, item, event.key);
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.dropdownMenu — one button that opens a list of actions.
   * Specification: /specifications/v1.0/components/navigation/dropdown-menu.md
   *
   * Markup contract:
   *   <div class="lbee-dropdown-menu" data-lbee-dropdown-menu>
   *     <button class="lbee-button" aria-haspopup="menu" aria-expanded="false"
   *             aria-controls="m1">Actions</button>
   *     <div class="lbee-menu" id="m1" role="menu" hidden>
   *       <button class="lbee-menu__item" role="menuitem">Rename</button>
   *       <hr class="lbee-menu__separator" role="separator">
   *       <button class="lbee-menu__item lbee-menu__item--danger" role="menuitem">Delete</button>
   *     </div>
   *   </div>
   *
   * Split Button's menu with the split removed: the same keyboard contract
   * (menuNav), the same dismissal, a menu surface of its own (.lbee-menu)
   * that Context Menu shares. A menu is a list of actions, not a place to
   * put content — Popover is for content.
   * ---------------------------------------------------------------- */

  var MENU_ITEM = ".lbee-menu__item";

  var dropdownMenu = {
    _open: null,

    _resolve: function (ref) {
      if (typeof ref === "string") return document.getElementById(ref);
      return ref || null;
    },

    _parts: function (root) {
      return {
        trigger: root.querySelector('[aria-haspopup="menu"]'),
        menu: root.querySelector(".lbee-menu")
      };
    },

    /*
     * Place the menu against its trigger, in viewport coordinates.
     *
     * The menu is position: fixed for one reason: an absolutely positioned
     * menu is clipped by any ancestor that scrolls, and the most common
     * place for a row-action menu is a .lbee-table-wrapper — which sets
     * overflow-x: auto and therefore, per CSS Overflow 3, computes
     * overflow-y to auto as well. A menu opened on a lower row lost most of
     * itself to that edge (measured: 89px of 131px gone), and no z-index
     * can escape a clip. Context Menu already solved this by living in
     * viewport coordinates; this is the same _place, anchored to a trigger
     * instead of to the pointer.
     *
     * Flips above the trigger when the space below cannot hold it, and
     * clamps into the viewport either way, so a menu never opens partly
     * offscreen.
     */
    _place: function (parts, root) {
      topLayer.place(parts.menu, parts.trigger, {
        alignEnd: root.classList.contains("lbee-dropdown-menu--align-end")
      });
    },

    /* Fixed coordinates go stale the moment anything scrolls, and a menu
       that stays behind while its trigger moves is worse than one that is
       clipped. Recomputing is cheap; the listeners live only while a menu
       is open. */
    _track: function () {
      if (!dropdownMenu._open) return;
      var root = dropdownMenu._open;
      dropdownMenu._place(dropdownMenu._parts(root), root);
    },

    open: function (ref, focus) {
      var root = dropdownMenu._resolve(ref);
      if (!root) return;
      var parts = dropdownMenu._parts(root);
      if (!parts.trigger || !parts.menu || topLayer.isOpen(parts.menu)) return;

      /* Only one menu on the page at a time. */
      if (dropdownMenu._open && dropdownMenu._open !== root) {
        dropdownMenu.close(dropdownMenu._open);
      }

      topLayer.show(parts.menu);
      parts.trigger.setAttribute("aria-expanded", "true");
      dropdownMenu._open = root;
      /* After showing: a display:none element has no box to measure. */
      dropdownMenu._place(parts, root);
      topLayer.track(dropdownMenu._track, true);

      var items = menuNav.items(parts.menu, MENU_ITEM);
      if (focus === "last" && items.length) {
        items[items.length - 1].focus();
      } else if (focus !== false && items.length) {
        items[0].focus();
      }

      dispatch("lbee:menu-open", { id: parts.menu.id || root.id });
    },

    close: function (ref, restoreFocus) {
      var root = dropdownMenu._resolve(ref);
      if (!root) return;
      var parts = dropdownMenu._parts(root);
      if (!parts.trigger || !parts.menu || !topLayer.isOpen(parts.menu)) return;

      topLayer.hide(parts.menu);
      parts.trigger.setAttribute("aria-expanded", "false");
      parts.menu.style.left = "";
      parts.menu.style.top = "";
      topLayer.track(dropdownMenu._track, false);
      if (dropdownMenu._open === root) dropdownMenu._open = null;
      if (restoreFocus) parts.trigger.focus();

      dispatch("lbee:menu-close", { id: parts.menu.id || root.id });
    },

    closeAll: function () {
      if (dropdownMenu._open) dropdownMenu.close(dropdownMenu._open);
    },

    bind: function (root) {
      var parts = dropdownMenu._parts(root);
      if (!parts.trigger || !parts.menu) return;

      /* Items are one tab stop as a group: arrows navigate inside. */
      topLayer.enable(parts.menu);

      var all = parts.menu.querySelectorAll(MENU_ITEM);
      for (var i = 0; i < all.length; i++) {
        all[i].setAttribute("tabindex", "-1");
      }

      parts.trigger.addEventListener("click", function (event) {
        event.preventDefault();
        if (!topLayer.isOpen(parts.menu)) {
          dropdownMenu.open(root);
        } else {
          dropdownMenu.close(root, true);
        }
      });

      parts.trigger.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          dropdownMenu.open(root);
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          dropdownMenu.open(root, "last");
        }
      });

      parts.menu.addEventListener("keydown", function (event) {
        menuNav.keydown(event, parts.menu, MENU_ITEM, function () {
          dropdownMenu.close(root, true);
        });
      });

      /* Deferred: focusout fires before the incoming element is focused,
         and relatedTarget is null for most mouse interactions. Checking
         activeElement on the next tick is the reliable form. */
      root.addEventListener("focusout", function () {
        window.setTimeout(function () {
          if (!topLayer.isOpen(parts.menu)) return;
          /* The menu paints in the top layer but stays in the DOM here, so
             `root.contains` still finds focus inside it. */
          if (!root.contains(document.activeElement)) dropdownMenu.close(root);
        }, 0);
      });

      parts.menu.addEventListener("click", function (event) {
        var item = event.target.closest(MENU_ITEM);
        if (!item || item.disabled || item.getAttribute("aria-disabled") === "true") return;

        var items = menuNav.items(parts.menu, MENU_ITEM);
        dispatch("lbee:menu-select", {
          id: parts.menu.id || root.id,
          index: items.indexOf(item),
          label: item.textContent.trim(),
          value: item.getAttribute("data-value")
        });
        dropdownMenu.close(root, true);
      });
    },

    init: function (root) {
      var scope = root || document;
      var menus = scope.querySelectorAll("[data-lbee-dropdown-menu]");

      for (var i = 0; i < menus.length; i++) {
        if (menus[i].hasAttribute("data-lbee-bound-menu")) continue;
        menus[i].setAttribute("data-lbee-bound-menu", "");
        dropdownMenu.bind(menus[i]);
      }

      if (!dropdownMenu._documentBound) {
        dropdownMenu._documentBound = true;

        document.addEventListener("click", function (event) {
          if (!dropdownMenu._open) return;
          if (!event.target.closest(".lbee-dropdown-menu")) {
            dropdownMenu.close(dropdownMenu._open);
          }
        });

        document.addEventListener("keydown", function (event) {
          if (event.key === "Escape" && dropdownMenu._open) {
            dropdownMenu.close(dropdownMenu._open, true);
          }
        });
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.contextMenu — a menu at the pointer, on right-click.
   * Specification: /specifications/v1.0/components/navigation/context-menu.md
   *
   * Markup contract:
   *   <tr data-lbee-context-menu="row-menu" tabindex="0"> … </tr>
   *   …
   *   <div class="lbee-menu lbee-context-menu" id="row-menu" role="menu" hidden>
   *     <button class="lbee-menu__item" role="menuitem">Open</button>
   *   </div>
   *
   * The target names the menu; the menu lives anywhere in the document
   * and is positioned at the pointer (or at the target, when opened from
   * the keyboard with Shift+F10 or the Menu key). The menu itself is a
   * Dropdown Menu's .lbee-menu — same items, same keys — so the only thing
   * this module owns is where it appears and what opened it.
   *
   * A context menu is a shortcut, never the only route: touch has no
   * right-click, and a screen-reader user has no reason to expect one.
   * ---------------------------------------------------------------- */

  var contextMenu = {
    _open: null,
    _target: null,

    _resolve: function (ref) {
      if (typeof ref === "string") return document.getElementById(ref);
      return ref || null;
    },

    /** Keep the menu inside the viewport; it is fixed-positioned. */
    _place: function (menu, x, y) {
      var margin = 8;
      var rect = menu.getBoundingClientRect();
      var left = Math.max(margin, Math.min(x, window.innerWidth - rect.width - margin));
      var top = Math.max(margin, Math.min(y, window.innerHeight - rect.height - margin));
      menu.style.insetInlineStart = "auto";
      menu.style.left = left + "px";
      menu.style.top = top + "px";
    },

    open: function (ref, x, y, target) {
      var menu = contextMenu._resolve(ref);
      if (!menu || topLayer.isOpen(menu)) return;
      /* Enabled on first open rather than at bind time: a context menu has
         no bind step of its own — the host element is the hook, and the
         menu it names may be anywhere on the page. */
      topLayer.enable(menu);

      if (contextMenu._open && contextMenu._open !== menu) contextMenu.close();
      dropdownMenu.closeAll();

      contextMenu._target = target || document.activeElement;
      contextMenu._open = menu;
      topLayer.show(menu);
      contextMenu._place(menu, x, y);

      var items = menuNav.items(menu, MENU_ITEM);
      if (items.length) items[0].focus();

      dispatch("lbee:menu-open", { id: menu.id });
    },

    close: function (restoreFocus) {
      var menu = contextMenu._open;
      if (!menu) return;

      topLayer.hide(menu);
      contextMenu._open = null;
      var target = contextMenu._target;
      contextMenu._target = null;
      if (restoreFocus && target && typeof target.focus === "function") target.focus();

      dispatch("lbee:menu-close", { id: menu.id });
    },

    _bindMenu: function (menu) {
      var all = menu.querySelectorAll(MENU_ITEM);
      for (var i = 0; i < all.length; i++) {
        all[i].setAttribute("tabindex", "-1");
      }

      menu.addEventListener("keydown", function (event) {
        menuNav.keydown(event, menu, MENU_ITEM, function () {
          contextMenu.close(true);
        });
      });

      menu.addEventListener("focusout", function () {
        window.setTimeout(function () {
          if (!topLayer.isOpen(menu)) return;
          if (!menu.contains(document.activeElement)) contextMenu.close();
        }, 0);
      });

      menu.addEventListener("click", function (event) {
        var item = event.target.closest(MENU_ITEM);
        if (!item || item.disabled || item.getAttribute("aria-disabled") === "true") return;

        var items = menuNav.items(menu, MENU_ITEM);
        dispatch("lbee:menu-select", {
          id: menu.id,
          index: items.indexOf(item),
          label: item.textContent.trim(),
          value: item.getAttribute("data-value")
        });
        contextMenu.close(true);
      });
    },

    _bindTarget: function (target) {
      var id = target.getAttribute("data-lbee-context-menu");

      target.addEventListener("contextmenu", function (event) {
        var menu = document.getElementById(id);
        if (!menu) return; /* no menu, native behaviour */
        event.preventDefault();

        /* A keyboard-initiated contextmenu event reports 0,0 in some
           browsers; anchor to the target instead of the corner. */
        var x = event.clientX;
        var y = event.clientY;
        if (event.button !== 2 || (x === 0 && y === 0)) {
          var rect = target.getBoundingClientRect();
          x = rect.left;
          y = rect.bottom;
        }
        contextMenu.open(menu, x, y, target);
      });

      target.addEventListener("keydown", function (event) {
        var wanted = event.key === "ContextMenu" || (event.key === "F10" && event.shiftKey);
        if (!wanted) return;
        var menu = document.getElementById(id);
        if (!menu) return;
        event.preventDefault();
        var rect = target.getBoundingClientRect();
        contextMenu.open(menu, rect.left, rect.bottom, target);
      });
    },

    init: function (root) {
      var scope = root || document;

      var menus = scope.querySelectorAll(".lbee-context-menu");
      for (var i = 0; i < menus.length; i++) {
        if (menus[i].hasAttribute("data-lbee-bound-menu")) continue;
        menus[i].setAttribute("data-lbee-bound-menu", "");
        contextMenu._bindMenu(menus[i]);
      }

      var targets = scope.querySelectorAll("[data-lbee-context-menu]");
      for (var j = 0; j < targets.length; j++) {
        if (targets[j].hasAttribute("data-lbee-bound-context")) continue;
        targets[j].setAttribute("data-lbee-bound-context", "");
        contextMenu._bindTarget(targets[j]);
      }

      if (!contextMenu._documentBound) {
        contextMenu._documentBound = true;

        document.addEventListener("click", function (event) {
          if (!contextMenu._open) return;
          if (!contextMenu._open.contains(event.target)) contextMenu.close();
        });

        document.addEventListener("keydown", function (event) {
          if (event.key === "Escape" && contextMenu._open) contextMenu.close(true);
        });

        /* The pointer position it was placed at stops meaning anything
           once the page moves under it. */
        window.addEventListener("scroll", function () {
          if (contextMenu._open) contextMenu.close();
        }, true);
        window.addEventListener("resize", function () {
          if (contextMenu._open) contextMenu.close();
        });
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * List autocomplete — what Combobox and Command Palette share: a text
   * input with role="combobox" driving a role="listbox" of options, the
   * options filtered by what is typed, one of them highlighted with
   * aria-activedescendant while focus stays in the input.
   * Not exported.
   * ---------------------------------------------------------------- */

  var listbox = {
    /** Every option gets an id — aria-activedescendant needs one. */
    ensureIds: function (input, box) {
      var options = box.querySelectorAll('[role="option"]');
      var base = input.id || box.id || "lbee-listbox";
      for (var i = 0; i < options.length; i++) {
        if (!options[i].id) options[i].id = base + "-option-" + (i + 1);
      }
    },

    /** The text an option is matched against: its label plus keywords. */
    text: function (option) {
      var extra = option.getAttribute("data-lbee-keywords") || "";
      return (option.textContent + " " + extra).toLowerCase();
    },

    visible: function (box) {
      var options = box.querySelectorAll('[role="option"]');
      var out = [];
      for (var i = 0; i < options.length; i++) {
        if (!options[i].hidden && options[i].getAttribute("aria-disabled") !== "true") out.push(options[i]);
      }
      return out;
    },

    /**
     * Show the options matching `term`, hide the rest, and hide a group
     * once none of its own options survive. Returns how many are visible.
     */
    filter: function (box, term) {
      term = (term || "").trim().toLowerCase();
      var options = box.querySelectorAll('[role="option"]');
      var count = 0;
      for (var i = 0; i < options.length; i++) {
        var match = !term || listbox.text(options[i]).indexOf(term) !== -1;
        options[i].hidden = !match;
        if (match) count++;
      }
      var groups = box.querySelectorAll('[role="group"]');
      for (var g = 0; g < groups.length; g++) {
        groups[g].hidden = !groups[g].querySelector('[role="option"]:not([hidden])');
      }
      return count;
    },

    active: function (input) {
      var id = input.getAttribute("aria-activedescendant");
      return id ? document.getElementById(id) : null;
    },

    setActive: function (input, box, option) {
      var current = listbox.active(input);
      if (current) current.removeAttribute("aria-selected");
      if (option) {
        option.setAttribute("aria-selected", "true");
        input.setAttribute("aria-activedescendant", option.id);
        if (typeof option.scrollIntoView === "function") option.scrollIntoView({ block: "nearest" });
      } else {
        input.removeAttribute("aria-activedescendant");
      }
    },

    /** Move the highlight by `delta`, wrapping; none highlighted starts at an end. */
    move: function (input, box, delta) {
      var options = listbox.visible(box);
      if (!options.length) return;
      var index = options.indexOf(listbox.active(input));
      var next;
      if (index === -1) {
        next = delta > 0 ? 0 : options.length - 1;
      } else {
        next = (index + delta + options.length) % options.length;
      }
      listbox.setActive(input, box, options[next]);
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.combobox — a text input with a filtered list of suggestions.
   * Specification: /specifications/v1.0/components/forms/combobox.md
   *
   * Markup contract:
   *   <div class="lbee-combobox" data-lbee-combobox>
   *     <input class="lbee-input" id="c1" type="text" role="combobox"
   *            aria-autocomplete="list" aria-expanded="false"
   *            aria-controls="c1-list" autocomplete="off">
   *     <button class="lbee-combobox__toggle" tabindex="-1" aria-label="Show options">…</button>
   *     <ul class="lbee-combobox__listbox" id="c1-list" role="listbox" hidden>
   *       <li class="lbee-combobox__option" role="option" data-value="de">Germany</li>
   *     </ul>
   *   </div>
   *
   * The ARIA 1.2 combobox pattern with list autocomplete: focus never
   * leaves the input, the highlighted option is aria-activedescendant.
   * One value, chosen from the list — or typed, when the host allows it
   * with data-lbee-combobox-allow-custom. Multiple values and tags are
   * Select2's job, and this component does not grow towards them.
   *
   * Without JavaScript it is a text input, which is the right fallback
   * for a field whose value may be typed; a field whose value must come
   * from the list is a native Select.
   * ---------------------------------------------------------------- */

  var combobox = {
    _open: null,

    _resolve: function (ref) {
      if (typeof ref === "string") return document.getElementById(ref);
      return ref || null;
    },

    _parts: function (root) {
      return {
        input: root.querySelector('[role="combobox"]'),
        box: root.querySelector('[role="listbox"]'),
        toggle: root.querySelector(".lbee-combobox__toggle"),
        empty: root.querySelector(".lbee-combobox__empty"),
        value: root.querySelector("[data-lbee-combobox-value]")
      };
    },

    /** Apply the current term. `all` shows everything, ignoring the term. */
    filter: function (ref, all) {
      var root = combobox._resolve(ref);
      if (!root) return 0;
      var parts = combobox._parts(root);
      if (!parts.input || !parts.box) return 0;

      var count = listbox.filter(parts.box, all ? "" : parts.input.value);
      if (parts.empty) parts.empty.hidden = count > 0;

      var active = listbox.active(parts.input);
      if (active && active.hidden) listbox.setActive(parts.input, parts.box, null);
      return count;
    },

    _track: function () {
      if (!combobox._open) return;
      var parts = combobox._parts(combobox._open);
      if (parts.box) topLayer.place(parts.box, combobox._open, { matchWidth: true });
    },

    open: function (ref, all) {
      var root = combobox._resolve(ref);
      if (!root) return;
      var parts = combobox._parts(root);
      if (!parts.input || !parts.box || parts.input.disabled) return;

      combobox.filter(root, all);
      if (!topLayer.isOpen(parts.box)) {
        if (combobox._open && combobox._open !== root) combobox.close(combobox._open);
        topLayer.show(parts.box);
        parts.input.setAttribute("aria-expanded", "true");
        combobox._open = root;
        /* Anchored to the field, not to the input: the list lines up with
           the control's full width, trailing button included. */
        topLayer.place(parts.box, root, { matchWidth: true });
        topLayer.track(combobox._track, true);
        dispatch("lbee:combobox-open", { id: parts.input.id || root.id });
      }
    },

    close: function (ref) {
      var root = combobox._resolve(ref);
      if (!root) return;
      var parts = combobox._parts(root);
      if (!parts.input || !parts.box || !topLayer.isOpen(parts.box)) return;

      topLayer.hide(parts.box);
      parts.input.setAttribute("aria-expanded", "false");
      parts.box.style.left = "";
      parts.box.style.top = "";
      topLayer.track(combobox._track, false);
      listbox.setActive(parts.input, parts.box, null);
      if (combobox._open === root) combobox._open = null;
      dispatch("lbee:combobox-close", { id: parts.input.id || root.id });
    },

    /** Find the option whose value or label equals `value` (label case-insensitively). */
    _find: function (box, value) {
      var options = box.querySelectorAll('[role="option"]');
      var wanted = String(value).trim().toLowerCase();
      var byLabel = null;
      for (var i = 0; i < options.length; i++) {
        if (options[i].getAttribute("data-value") === value) return options[i];
        if (!byLabel && options[i].textContent.trim().toLowerCase() === wanted) byLabel = options[i];
      }
      return byLabel;
    },

    /** Take an option (element or value) as the field's value. */
    select: function (ref, option) {
      var root = combobox._resolve(ref);
      if (!root) return;
      var parts = combobox._parts(root);
      if (!parts.input || !parts.box) return;

      if (typeof option === "string") option = combobox._find(parts.box, option);
      if (!option) return;

      var label = option.textContent.trim();
      var value = option.hasAttribute("data-value") ? option.getAttribute("data-value") : label;
      combobox._commit(root, label, value);
      combobox.close(root);
    },

    /** Write the value, remember it, and tell the page — once per change. */
    _commit: function (root, label, value) {
      var parts = combobox._parts(root);
      var changed = root.getAttribute("data-lbee-combobox-current") !== value;

      parts.input.value = label;
      if (parts.value) parts.value.value = value;
      root.setAttribute("data-lbee-combobox-current", value);

      if (changed) {
        parts.input.dispatchEvent(new Event("change", { bubbles: true }));
        dispatch("lbee:combobox-change", { id: parts.input.id || root.id, value: value, label: label });
      }
    },

    /**
     * Focus left the field: settle what was typed. A label typed in full
     * counts as picking it; anything else is kept only when custom values
     * are allowed, and otherwise reverts to the last committed value — a
     * list-only field must not submit something the list never offered.
     */
    _settle: function (root) {
      var parts = combobox._parts(root);
      var typed = parts.input.value.trim();
      var option = typed ? combobox._find(parts.box, typed) : null;

      if (option) {
        combobox.select(root, option);
      } else if (root.hasAttribute("data-lbee-combobox-allow-custom") || !typed) {
        combobox._commit(root, typed, typed);
      } else {
        var current = root.getAttribute("data-lbee-combobox-current") || "";
        var last = current ? combobox._find(parts.box, current) : null;
        parts.input.value = last ? last.textContent.trim() : current;
      }
    },

    bind: function (root) {
      var parts = combobox._parts(root);
      if (!parts.input || !parts.box) return;

      topLayer.enable(parts.box);

      listbox.ensureIds(parts.input, parts.box);

      /* A pre-filled value is the starting point for revert-on-blur. */
      if (!root.hasAttribute("data-lbee-combobox-current")) {
        var initial = parts.value ? parts.value.value : parts.input.value.trim();
        root.setAttribute("data-lbee-combobox-current", initial);
      }

      parts.input.addEventListener("input", function () {
        combobox.open(root, false);
      });

      parts.input.addEventListener("click", function () {
        if (!topLayer.isOpen(parts.box)) combobox.open(root, true);
      });

      parts.input.addEventListener("keydown", function (event) {
        var active = listbox.active(parts.input);

        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          if (!topLayer.isOpen(parts.box)) combobox.open(root, true);
          listbox.move(parts.input, parts.box, event.key === "ArrowDown" ? 1 : -1);
        } else if (event.key === "Enter") {
          if (!topLayer.isOpen(parts.box)) return; /* let the form submit */
          event.preventDefault();
          if (active) {
            combobox.select(root, active);
          } else {
            combobox.close(root);
          }
        } else if (event.key === "Escape") {
          if (topLayer.isOpen(parts.box)) {
            event.stopPropagation(); /* a Modal behind must not close on the same press */
            combobox.close(root);
          } else if (parts.input.value) {
            event.stopPropagation();
            parts.input.value = "";
          }
        } else if (event.key === "Tab") {
          if (active) combobox.select(root, active);
        }
      });

      if (parts.toggle) {
        /* mousedown, not click: the click would first blur the input,
           settle the value and close the list, then reopen it. */
        parts.toggle.addEventListener("mousedown", function (event) {
          event.preventDefault();
          if (parts.input.disabled) return;
          if (!topLayer.isOpen(parts.box)) {
            combobox.open(root, true);
          } else {
            combobox.close(root);
          }
          parts.input.focus();
        });
      }

      /* Keep focus in the input while the list is clicked. */
      parts.box.addEventListener("mousedown", function (event) {
        event.preventDefault();
      });

      parts.box.addEventListener("click", function (event) {
        var option = event.target.closest('[role="option"]');
        if (!option || option.getAttribute("aria-disabled") === "true") return;
        combobox.select(root, option);
        parts.input.focus();
      });

      root.addEventListener("focusout", function () {
        window.setTimeout(function () {
          if (root.contains(document.activeElement)) return;
          combobox.close(root);
          combobox._settle(root);
        }, 0);
      });
    },

    init: function (root) {
      var scope = root || document;
      var boxes = scope.querySelectorAll("[data-lbee-combobox]");

      for (var i = 0; i < boxes.length; i++) {
        if (boxes[i].hasAttribute("data-lbee-bound")) continue;
        boxes[i].setAttribute("data-lbee-bound", "");
        combobox.bind(boxes[i]);
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.datePicker — the native date input, with two things the
   * platform does not do: a linked range, and dates that may not be
   * chosen.
   * Specification: /specifications/v1.0/components/forms/date-picker.md
   *
   * Markup contract:
   *   <input class="lbee-input lbee-date-input" type="date" data-lbee-date-picker
   *          data-lbee-date-min-today
   *          data-lbee-date-blocked="2026-12-25,2026-12-26"
   *          data-lbee-date-blocked-weekdays="0,6"
   *          data-lbee-date-blocked-text="This date is not available">
   *
   *   <div class="lbee-date-range" data-lbee-date-range>
   *     <input … data-lbee-date-start>  <input … data-lbee-date-end>
   *   </div>
   *
   * min/max/step are the platform's own constraints and are left to it.
   * A blocked date cannot be expressed as an attribute, so it becomes a
   * custom validity: the browser reports it like any other constraint,
   * the field carries aria-invalid, and a [data-lbee-date-error] element in
   * the same Field shows the text. Everything is checked again on the
   * server — a constraint in the browser is a courtesy, not a guard.
   * ---------------------------------------------------------------- */

  var datePicker = {
    _resolve: function (ref) {
      if (typeof ref === "string") return document.getElementById(ref);
      return ref || null;
    },

    /** Local calendar date as YYYY-MM-DD — never toISOString(), which is UTC. */
    today: function () {
      var d = new Date();
      var m = String(d.getMonth() + 1);
      var day = String(d.getDate());
      return d.getFullYear() + "-" + (m.length < 2 ? "0" + m : m) + "-" + (day.length < 2 ? "0" + day : day);
    },

    _list: function (input, name) {
      var raw = input.getAttribute(name);
      if (!raw) return [];
      var out = [];
      var parts = raw.split(",");
      for (var i = 0; i < parts.length; i++) {
        var v = parts[i].trim();
        if (v) out.push(v);
      }
      return out;
    },

    /** Is `value` (YYYY-MM-DD) one the input's rules forbid? */
    isBlocked: function (ref, value) {
      var input = datePicker._resolve(ref);
      if (!input || !value) return false;

      var dates = datePicker._list(input, "data-lbee-date-blocked");
      if (dates.indexOf(value) !== -1) return true;

      var weekdays = datePicker._list(input, "data-lbee-date-blocked-weekdays");
      if (weekdays.length) {
        /* Noon, so a DST change cannot move the date to the previous day. */
        var d = new Date(value + "T12:00:00");
        if (!isNaN(d.getTime()) && weekdays.indexOf(String(d.getDay())) !== -1) return true;
      }
      return false;
    },

    _error: function (input) {
      var field = input.closest(".lbee-field");
      return field ? field.querySelector("[data-lbee-date-error]") : null;
    },

    /** Re-check the blocked rules and reflect the result on the field. */
    validate: function (ref) {
      var input = datePicker._resolve(ref);
      if (!input) return true;

      var blocked = datePicker.isBlocked(input, input.value);
      var error = datePicker._error(input);
      var text = input.getAttribute("data-lbee-date-blocked-text") || "This date is not available";

      if (blocked) {
        input.setCustomValidity(text);
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("data-lbee-date-invalid", "");
        if (error) {
          error.textContent = text;
          error.hidden = false;
        }
      } else {
        input.setCustomValidity("");
        /* Only undo what this module did: a host may mark the field
           invalid for reasons of its own. */
        if (input.hasAttribute("data-lbee-date-invalid")) {
          input.removeAttribute("aria-invalid");
          input.removeAttribute("data-lbee-date-invalid");
          if (error) {
            error.textContent = "";
            error.hidden = true;
          }
        }
      }
      return !blocked;
    },

    _bindInput: function (input) {
      if (input.hasAttribute("data-lbee-date-min-today") && !input.min) {
        input.min = datePicker.today();
      }

      var run = function () {
        var valid = datePicker.validate(input);
        dispatch("lbee:date-change", { id: input.id, value: input.value, valid: valid });
      };
      input.addEventListener("change", run);
      /* A pre-filled value that breaks the rules should say so at once. */
      if (input.value) datePicker.validate(input);
    },

    /**
     * Two fields, one span: the end cannot precede the start. Each field's
     * own min/max is kept as the outer bound, the other field's value
     * tightens it. The native picker then greys the impossible dates out
     * instead of letting the user choose a range that ends before it
     * begins — and a range that was valid stays valid when the start
     * moves.
     */
    _syncRange: function (root) {
      var start = root.querySelector("[data-lbee-date-start]");
      var end = root.querySelector("[data-lbee-date-end]");
      if (!start || !end) return;

      if (!start.hasAttribute("data-lbee-date-own-max")) start.setAttribute("data-lbee-date-own-max", start.max);
      if (!end.hasAttribute("data-lbee-date-own-min")) end.setAttribute("data-lbee-date-own-min", end.min);

      var ownMin = end.getAttribute("data-lbee-date-own-min");
      var ownMax = start.getAttribute("data-lbee-date-own-max");

      end.min = start.value && (!ownMin || start.value > ownMin) ? start.value : ownMin;
      start.max = end.value && (!ownMax || end.value < ownMax) ? end.value : ownMax;
    },

    _bindRange: function (root) {
      var start = root.querySelector("[data-lbee-date-start]");
      var end = root.querySelector("[data-lbee-date-end]");
      if (!start || !end) return;

      datePicker._syncRange(root);

      var run = function () {
        datePicker._syncRange(root);
        dispatch("lbee:date-range-change", { id: root.id, start: start.value, end: end.value });
      };
      start.addEventListener("change", run);
      end.addEventListener("change", run);
    },

    /* -------------------------------------------------------------- *
     * The calendar. The field stays the platform's date input — typing
     * by segment, the submitted value, validation and the screen-reader
     * model are untouched — and only the browser's popup is replaced,
     * because nothing on a page can style it. Every .lbee-date-input gets
     * it; data-lbee-date-native keeps the browser's popup instead.
     * -------------------------------------------------------------- */

    _strings: {
      de: { open: "Kalender öffnen", prev: "Vorheriger Monat", next: "Nächster Monat", today: "Heute", clear: "Löschen", dialog: "Datum wählen" },
      en: { open: "Open calendar", prev: "Previous month", next: "Next month", today: "Today", clear: "Clear", dialog: "Choose date" }
    },

    /* The page's language names the buttons. */
    _lang: function (input) {
      var host = input.closest("[lang]");
      return (host && host.getAttribute("lang")) || navigator.language || "en";
    },

    /* The browser's locale writes the dates, because the field beside the
       calendar does: a German segment editor ("tt.mm.jjjj") over an
       American week that starts on Sunday reads as two different tools. */
    _locale: function () {
      return navigator.language || "en";
    },

    _text: function (input, key) {
      var own = input.getAttribute("data-lbee-date-label-" + key);
      if (own) return own;
      var set = datePicker._strings[datePicker._lang(input).slice(0, 2).toLowerCase()] || datePicker._strings.en;
      return set[key];
    },

    /* Monday unless the locale says otherwise. */
    _firstDay: function () {
      try {
        var loc = new Intl.Locale(datePicker._locale());
        var info = typeof loc.getWeekInfo === "function" ? loc.getWeekInfo() : loc.weekInfo;
        if (info && info.firstDay) return info.firstDay % 7;
      } catch (e) { /* older engine: fall through */ }
      return 1;
    },

    _iso: function (d) {
      var m = String(d.getMonth() + 1);
      var day = String(d.getDate());
      return d.getFullYear() + "-" + (m.length < 2 ? "0" + m : m) + "-" + (day.length < 2 ? "0" + day : day);
    },

    /* Noon, so a DST change cannot move the date to the previous day. */
    _parse: function (value) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return null;
      var d = new Date(value + "T12:00:00");
      return isNaN(d.getTime()) ? null : d;
    },

    _svg: function (path) {
      return '<svg class="lbee-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" focusable="false"><path stroke-linecap="round" stroke-linejoin="round" d="' + path + '"/></svg>';
    },

    _allowed: function (input, value) {
      if (input.min && value < input.min) return false;
      if (input.max && value > input.max) return false;
      return !datePicker.isBlocked(input, value);
    },

    _enhance: function (input) {
      var control = document.createElement("span");
      control.className = "lbee-date-control";
      input.parentNode.insertBefore(control, input);
      control.appendChild(input);

      var trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "lbee-date-control__trigger";
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.setAttribute("aria-expanded", "false");
      trigger.setAttribute("aria-label", datePicker._text(input, "open"));
      trigger.innerHTML = datePicker._svg("M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5");
      control.appendChild(trigger);

      var panel = document.createElement("div");
      panel.className = "lbee-calendar";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-label", datePicker._text(input, "dialog"));
      panel.hidden = true;
      panel.innerHTML =
        '<div class="lbee-calendar__header">' +
          '<button type="button" class="lbee-calendar__nav" data-lbee-calendar-step="-1" aria-label="' + datePicker._text(input, "prev") + '">' + datePicker._svg("M15.75 19.5 8.25 12l7.5-7.5") + '</button>' +
          '<p class="lbee-calendar__title" aria-live="polite"></p>' +
          '<button type="button" class="lbee-calendar__nav" data-lbee-calendar-step="1" aria-label="' + datePicker._text(input, "next") + '">' + datePicker._svg("m8.25 4.5 7.5 7.5-7.5 7.5") + '</button>' +
        '</div>' +
        '<table class="lbee-calendar__grid" role="grid"><thead><tr></tr></thead><tbody></tbody></table>' +
        '<div class="lbee-calendar__footer">' +
          '<button type="button" class="lbee-calendar__action" data-lbee-calendar-clear>' + datePicker._text(input, "clear") + '</button>' +
          '<button type="button" class="lbee-calendar__action" data-lbee-calendar-today>' + datePicker._text(input, "today") + '</button>' +
        '</div>';
      control.appendChild(panel);
      topLayer.enable(panel);

      var state = { input: input, control: control, trigger: trigger, panel: panel, view: null, focus: null };
      control._rlCalendar = state;

      var sync = function () {
        var off = input.disabled || input.readOnly;
        trigger.disabled = off;
      };
      sync();
      new MutationObserver(sync).observe(input, { attributes: true, attributeFilter: ["disabled", "readonly"] });

      trigger.addEventListener("click", function () {
        if (topLayer.isOpen(panel)) datePicker.closeCalendar(input, true);
        else datePicker.openCalendar(input);
      });

      /* The browser's own popup must not open beside ours. Chromium opens
         it from the hidden indicator only; Firefox and Safari from a click
         into the field, which this cancels — the click's focus has already
         happened on mousedown, so segment editing is unaffected. */
      input.addEventListener("click", function (event) {
        event.preventDefault();
      });
      input.addEventListener("keydown", function (event) {
        if ((event.altKey && event.key === "ArrowDown") || event.key === "F4") {
          event.preventDefault();
          datePicker.openCalendar(input);
        }
      });

      panel.addEventListener("click", function (event) {
        var step = event.target.closest("[data-lbee-calendar-step]");
        if (step) {
          datePicker._move(state, 0, Number(step.getAttribute("data-lbee-calendar-step")), false);
          return;
        }
        var day = event.target.closest(".lbee-calendar__day");
        if (day) {
          datePicker._pick(state, day.getAttribute("data-lbee-date"));
          return;
        }
        if (event.target.closest("[data-lbee-calendar-clear]")) {
          datePicker._set(state, "");
          datePicker.closeCalendar(input, true);
          return;
        }
        if (event.target.closest("[data-lbee-calendar-today]")) {
          var today = datePicker.today();
          if (datePicker._allowed(input, today)) datePicker._pick(state, today);
          else datePicker._show(state, today, true);
        }
      });

      panel.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          event.preventDefault();
          datePicker.closeCalendar(input, true);
          return;
        }
        if (!event.target.classList.contains("lbee-calendar__day")) return;
        var days = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
        if (getComputedStyle(panel).direction === "rtl") { days.ArrowLeft = 1; days.ArrowRight = -1; }
        var focus = datePicker._parse(state.focus);
        if (days[event.key] !== undefined) {
          event.preventDefault();
          datePicker._move(state, days[event.key], 0, true);
        } else if (event.key === "PageUp" || event.key === "PageDown") {
          event.preventDefault();
          datePicker._move(state, 0, (event.key === "PageUp" ? -1 : 1) * (event.shiftKey ? 12 : 1), true);
        } else if (event.key === "Home" || event.key === "End") {
          event.preventDefault();
          var offset = (focus.getDay() - datePicker._firstDay() + 7) % 7;
          datePicker._move(state, event.key === "Home" ? -offset : 6 - offset, 0, true);
        } else if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          datePicker._pick(state, state.focus);
        }
      });

      /* Non-modal, like Popover: Tab out closes, it does not trap. */
      control.addEventListener("focusout", function () {
        window.setTimeout(function () {
          if (topLayer.isOpen(panel) && !control.contains(document.activeElement)) datePicker.closeCalendar(input);
        }, 0);
      });
    },

    _set: function (state, value) {
      state.input.value = value;
      state.input.dispatchEvent(new Event("input", { bubbles: true }));
      state.input.dispatchEvent(new Event("change", { bubbles: true }));
    },

    _pick: function (state, value) {
      if (!value || !datePicker._allowed(state.input, value)) return;
      datePicker._set(state, value);
      datePicker.closeCalendar(state.input, true);
    },

    /* Move the focused day by `days` and `months`; the grid follows. */
    _move: function (state, days, months, focus) {
      var d = datePicker._parse(state.focus) || new Date();
      if (months) {
        var target = d.getDate();
        d.setDate(1);
        d.setMonth(d.getMonth() + months);
        var last = new Date(d.getFullYear(), d.getMonth() + 1, 0, 12).getDate();
        d.setDate(Math.min(target, last));
      }
      if (days) d.setDate(d.getDate() + days);
      datePicker._show(state, datePicker._iso(d), focus);
    },

    _show: function (state, focusValue, moveFocus) {
      var input = state.input;
      var panel = state.panel;
      var lang = datePicker._locale();
      var focus = datePicker._parse(focusValue) || new Date();
      state.focus = datePicker._iso(focus);

      var first = datePicker._firstDay();
      var monthStart = new Date(focus.getFullYear(), focus.getMonth(), 1, 12);
      var start = new Date(monthStart);
      start.setDate(1 - ((monthStart.getDay() - first + 7) % 7));

      var title = new Intl.DateTimeFormat(lang, { month: "long", year: "numeric" }).format(monthStart);
      panel.querySelector(".lbee-calendar__title").textContent = title;
      panel.querySelector(".lbee-calendar__grid").setAttribute("aria-label", title);

      var head = panel.querySelector("thead tr");
      if (!head.childNodes.length) {
        var shortF = new Intl.DateTimeFormat(lang, { weekday: "short" });
        var longF = new Intl.DateTimeFormat(lang, { weekday: "long" });
        for (var w = 0; w < 7; w++) {
          var wd = new Date(start);
          wd.setDate(start.getDate() + w);
          var th = document.createElement("th");
          th.scope = "col";
          th.abbr = longF.format(wd);
          th.textContent = shortF.format(wd).replace(/\.$/, "").slice(0, 2);
          head.appendChild(th);
        }
      }

      /* A range shows its span in either field's calendar. */
      var range = input.closest("[data-lbee-date-range]");
      var from = range ? (range.querySelector("[data-lbee-date-start]") || {}).value : "";
      var to = range ? (range.querySelector("[data-lbee-date-end]") || {}).value : "";

      var today = datePicker.today();
      var labelF = new Intl.DateTimeFormat(lang, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      var body = panel.querySelector("tbody");
      body.textContent = "";
      var cursor = new Date(start);
      for (var r = 0; r < 6; r++) {
        var row = document.createElement("tr");
        for (var c = 0; c < 7; c++) {
          var value = datePicker._iso(cursor);
          var cell = document.createElement("td");
          var day = document.createElement("button");
          day.type = "button";
          day.className = "lbee-calendar__day";
          day.setAttribute("data-lbee-date", value);
          day.textContent = String(cursor.getDate());
          day.setAttribute("aria-label", labelF.format(cursor));
          day.tabIndex = value === state.focus ? 0 : -1;
          if (cursor.getMonth() !== monthStart.getMonth()) day.classList.add("lbee-calendar__day--outside");
          if (value === today) day.setAttribute("aria-current", "date");
          if (value === input.value) day.setAttribute("aria-pressed", "true");
          if (!datePicker._allowed(input, value)) day.setAttribute("aria-disabled", "true");
          if (from && to && value >= from && value <= to) {
            cell.classList.add("lbee-calendar__cell--in-range");
            if (value === from) cell.classList.add("lbee-calendar__cell--range-start");
            if (value === to) cell.classList.add("lbee-calendar__cell--range-end");
          }
          cell.appendChild(day);
          row.appendChild(cell);
          cursor.setDate(cursor.getDate() + 1);
        }
        body.appendChild(row);
      }

      var todayButton = panel.querySelector("[data-lbee-calendar-today]");
      todayButton.disabled = !datePicker._allowed(input, today);
      panel.querySelector("[data-lbee-calendar-clear]").disabled = !input.value || input.required;

      if (topLayer.isOpen(panel)) topLayer.place(panel, state.control, { alignEnd: false });
      if (moveFocus) {
        var target = body.querySelector('[data-lbee-date="' + state.focus + '"]');
        if (target) target.focus();
      }
    },

    _openState: null,

    openCalendar: function (ref) {
      var input = datePicker._resolve(ref);
      var state = input && input.parentNode && input.parentNode._rlCalendar;
      if (!state || state.trigger.disabled || topLayer.isOpen(state.panel)) return;
      if (datePicker._openState) datePicker.closeCalendar(datePicker._openState.input);

      var initial = input.value || datePicker.today();
      if (input.min && initial < input.min) initial = input.min;
      if (input.max && initial > input.max) initial = input.max;

      topLayer.show(state.panel);
      state.trigger.setAttribute("aria-expanded", "true");
      datePicker._openState = state;
      datePicker._show(state, initial, true);
      state._track = function () { topLayer.place(state.panel, state.control); };
      topLayer.track(state._track, true);
      dispatch("lbee:date-calendar-open", { id: input.id });
    },

    closeCalendar: function (ref, restoreFocus) {
      var input = datePicker._resolve(ref);
      var state = input && input.parentNode && input.parentNode._rlCalendar;
      if (!state || !topLayer.isOpen(state.panel)) return;
      topLayer.hide(state.panel);
      state.trigger.setAttribute("aria-expanded", "false");
      if (state._track) topLayer.track(state._track, false);
      if (datePicker._openState === state) datePicker._openState = null;
      if (restoreFocus) input.focus();
      dispatch("lbee:date-calendar-close", { id: input.id });
    },

    init: function (root) {
      var scope = root || document;

      var fields = scope.querySelectorAll("input.lbee-date-input[type=\"date\"]:not([data-lbee-date-native])");
      for (var k = 0; k < fields.length; k++) {
        if (fields[k].hasAttribute("data-lbee-date-calendar")) continue;
        fields[k].setAttribute("data-lbee-date-calendar", "");
        datePicker._enhance(fields[k]);
      }

      if (!datePicker._documentBound) {
        datePicker._documentBound = true;
        document.addEventListener("click", function (event) {
          var open = datePicker._openState;
          if (open && !open.control.contains(event.target)) datePicker.closeCalendar(open.input);
        });
      }

      var inputs = scope.querySelectorAll("[data-lbee-date-picker]");
      for (var i = 0; i < inputs.length; i++) {
        if (inputs[i].hasAttribute("data-lbee-bound")) continue;
        inputs[i].setAttribute("data-lbee-bound", "");
        datePicker._bindInput(inputs[i]);
      }

      var ranges = scope.querySelectorAll("[data-lbee-date-range]");
      for (var j = 0; j < ranges.length; j++) {
        if (ranges[j].hasAttribute("data-lbee-bound")) continue;
        ranges[j].setAttribute("data-lbee-bound", "");
        datePicker._bindRange(ranges[j]);
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.colorField — one colour in a visible hex field, with the
   * platform's picker behind a swatch and a palette of named presets.
   * Specification: /specifications/v1.0/components/forms/color-field.md
   *
   * Markup contract:
   *   <div class="lbee-color-field" data-lbee-color-field>
   *     <div class="lbee-color-field__control">
   *       <input class="lbee-color-field__swatch" type="color" aria-label="…">
   *       <input class="lbee-input lbee-color-field__value" type="text" name="…">
   *       <button class="… lbee-color-field__clear" type="button" hidden>…</button>
   *     </div>
   *     <div class="lbee-color-field__palette" role="group" aria-label="…">
   *       <button class="lbee-color-field__preset" type="button"
   *               data-lbee-color-field-preset="#e30613" aria-pressed="false">…</button>
   *     </div>
   *   </div>
   *
   * <input type="color"> cannot be empty, so it is not the value: the text
   * field is, and the swatch fills it. Every change - a pick, a preset, a
   * clear - is dispatched on the text field as native input/change, and
   * the change listener is the one place that normalises, validates and
   * announces, so a pick and typing take exactly the same path.
   * ---------------------------------------------------------------- */

  var colorField = {
    _HEX: /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i,

    /** "#rrggbb" for anything that reads as a hex colour, otherwise null. */
    normalize: function (text) {
      var match = colorField._HEX.exec(String(text == null ? "" : text).trim());
      if (!match) return null;
      var hex = match[1].toLowerCase();
      if (hex.length === 3) {
        hex = hex.charAt(0) + hex.charAt(0) + hex.charAt(1) + hex.charAt(1) + hex.charAt(2) + hex.charAt(2);
      }
      return "#" + hex;
    },

    _resolve: function (ref) {
      var el = typeof ref === "string" ? document.getElementById(ref) : ref;
      if (!el) return null;
      if (el.hasAttribute && el.hasAttribute("data-lbee-color-field")) return el;
      return el.closest ? el.closest("[data-lbee-color-field]") : null;
    },

    _parts: function (root) {
      return {
        swatch: root.querySelector(".lbee-color-field__swatch"),
        value: root.querySelector(".lbee-color-field__value"),
        clear: root.querySelector(".lbee-color-field__clear"),
        presets: root.querySelectorAll("[data-lbee-color-field-preset]")
      };
    },

    _error: function (input) {
      var field = input.closest(".lbee-field");
      return field ? field.querySelector("[data-lbee-color-field-error]") : null;
    },

    value: function (ref) {
      var root = colorField._resolve(ref);
      var input = root && colorField._parts(root).value;
      return input ? colorField.normalize(input.value) : null;
    },

    /**
     * Reflect the text field's current content on everything else: swatch,
     * empty state, clear button, pressed preset. Called on every keystroke,
     * so it never validates - only a commit may call a value invalid.
     */
    _reflect: function (root) {
      var parts = colorField._parts(root);
      if (!parts.value) return;

      var raw = parts.value.value.trim();
      var hex = colorField.normalize(raw);

      /* Text that is not (yet) a colour leaves the swatch as it was while
         typing; the empty state is decided on commit. An empty field is
         empty at once. */
      if (hex) {
        if (parts.swatch) parts.swatch.value = hex;
        root.removeAttribute("data-lbee-color-field-empty");
      } else if (raw === "") {
        root.setAttribute("data-lbee-color-field-empty", "");
      }

      if (parts.clear) parts.clear.hidden = raw === "";

      for (var i = 0; i < parts.presets.length; i++) {
        var preset = colorField.normalize(parts.presets[i].getAttribute("data-lbee-color-field-preset"));
        parts.presets[i].setAttribute("aria-pressed", String(hex !== null && preset === hex));
      }
    },

    /** Disabled or read-only on the value makes every other part inert. */
    _reflectDisabled: function (root) {
      var parts = colorField._parts(root);
      if (!parts.value) return;
      var off = parts.value.disabled || parts.value.readOnly;
      if (parts.swatch) parts.swatch.disabled = off;
      if (parts.clear) parts.clear.disabled = off;
      for (var i = 0; i < parts.presets.length; i++) parts.presets[i].disabled = off;
    },

    /** Check the value now and reflect it; true when a colour or empty. */
    validate: function (ref) {
      var root = colorField._resolve(ref);
      var input = root && colorField._parts(root).value;
      if (!input) return true;

      var raw = input.value.trim();
      var valid = raw === "" || colorField.normalize(raw) !== null;
      var error = colorField._error(input);
      var text = root.getAttribute("data-lbee-color-field-invalid-text") ||
        "Enter a colour as a hex value, for example #1f6feb";

      if (!valid) {
        input.setCustomValidity(text);
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("data-lbee-color-field-invalid", "");
        root.setAttribute("data-lbee-color-field-empty", "");
        if (error) {
          error.textContent = text;
          error.hidden = false;
        }
      } else {
        input.setCustomValidity("");
        /* Only undo what this module did: a host may mark the field
           invalid for reasons of its own. */
        if (input.hasAttribute("data-lbee-color-field-invalid")) {
          input.removeAttribute("aria-invalid");
          input.removeAttribute("data-lbee-color-field-invalid");
          if (error) {
            error.textContent = "";
            error.hidden = true;
          }
        }
      }
      return valid;
    },

    /** Write a value into the text field as the user would, events and all. */
    _write: function (input, text, commit) {
      input.value = text;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      if (commit) input.dispatchEvent(new Event("change", { bubbles: true }));
    },

    set: function (ref, value) {
      var root = colorField._resolve(ref);
      var input = root && colorField._parts(root).value;
      if (!input) return false;
      if (value === null || value === "") {
        colorField._write(input, "", true);
        return true;
      }
      var hex = colorField.normalize(value);
      if (!hex) return false;
      colorField._write(input, hex, true);
      return true;
    },

    clear: function (ref) {
      return colorField.set(ref, null);
    },

    /** Re-read value and disabled/readonly after a host changed them silently. */
    sync: function (ref) {
      var root = colorField._resolve(ref);
      if (!root) return;
      colorField._reflect(root);
      colorField._reflectDisabled(root);
      colorField.validate(root);
    },

    bind: function (root) {
      var parts = colorField._parts(root);
      var input = parts.value;
      if (!input) return;

      for (var i = 0; i < parts.presets.length; i++) {
        var presetHex = colorField.normalize(parts.presets[i].getAttribute("data-lbee-color-field-preset"));
        if (presetHex) parts.presets[i].style.setProperty("--lbee-color-field-preset-clr", presetHex);
        parts.presets[i].addEventListener("click", function (event) {
          event.preventDefault();
          colorField.set(root, this.getAttribute("data-lbee-color-field-preset"));
        });
      }

      input.addEventListener("input", function () {
        colorField._reflect(root);
        /* A value that has become a colour clears a refusal at once; a new
           refusal waits for the commit. */
        if (input.hasAttribute("data-lbee-color-field-invalid") &&
            (input.value.trim() === "" || colorField.normalize(input.value) !== null)) {
          colorField.validate(root);
        }
      });

      input.addEventListener("change", function () {
        var hex = colorField.normalize(input.value);
        if (hex && hex !== input.value) input.value = hex;
        colorField._reflect(root);
        var valid = colorField.validate(root);
        dispatch("lbee:color-field-change", { id: input.id, value: hex, valid: valid });
      });

      if (parts.swatch) {
        parts.swatch.addEventListener("input", function () {
          colorField._write(input, parts.swatch.value, false);
        });
        parts.swatch.addEventListener("change", function () {
          colorField._write(input, parts.swatch.value, true);
        });
      }

      if (parts.clear) {
        parts.clear.addEventListener("click", function (event) {
          event.preventDefault();
          colorField.clear(root);
          /* The button has just hidden itself; focus must not fall to <body>. */
          input.focus();
        });
      }

      /* A dependency (data-lbee-disabled-by) or a host may switch the value
         field later; the other parts follow it rather than being told. */
      if (window.MutationObserver) {
        new MutationObserver(function () {
          colorField._reflectDisabled(root);
        }).observe(input, { attributes: true, attributeFilter: ["disabled", "readonly"] });
      }

      colorField.sync(root);
      root.setAttribute("data-lbee-color-field-ready", "");
    },

    init: function (root) {
      var scope = root || document;
      var fields = scope.querySelectorAll("[data-lbee-color-field]");
      for (var i = 0; i < fields.length; i++) {
        if (fields[i].hasAttribute("data-lbee-bound-color-field")) continue;
        fields[i].setAttribute("data-lbee-bound-color-field", "");
        colorField.bind(fields[i]);
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.dropzone — drop files on a region, or pick them the old way.
   * Specification: /specifications/v1.0/components/forms/dropzone.md
   *
   * Markup contract:
   *   <div class="lbee-dropzone" data-lbee-dropzone>
   *     <input class="lbee-dropzone__input" type="file" id="d1" multiple accept=".zip">
   *     <label class="lbee-dropzone__area" for="d1">
   *       <svg class="lbee-dropzone__icon" aria-hidden="true">…</svg>
   *       <span class="lbee-dropzone__text"><strong>Drop files here</strong> or browse</span>
   *       <span class="lbee-dropzone__hint">ZIP, up to 20 MB each</span>
   *     </label>
   *     <ul class="lbee-dropzone__list" hidden></ul>
   *     <p class="lbee-dropzone__status" role="status" aria-live="polite"></p>
   *   </div>
   *
   * The file input is real and does the submitting; the label is the
   * drop target and, without JavaScript, still opens the picker. This
   * module adds the drop, the queue with its remove buttons, and a check
   * of `accept` and data-lbee-dropzone-max-size on what was dropped —
   * a picker dialog enforces accept on its own, a drop does not.
   * ---------------------------------------------------------------- */

  var dropzone = {
    _resolve: function (ref) {
      if (typeof ref === "string") return document.getElementById(ref);
      return ref || null;
    },

    _parts: function (root) {
      return {
        input: root.querySelector('input[type="file"]'),
        list: root.querySelector(".lbee-dropzone__list"),
        status: root.querySelector(".lbee-dropzone__status")
      };
    },

    /** A whole sentence from the host, with a singular form for one. */
    _template: function (root, name, fallback, count) {
      if (count === 1 && root.hasAttribute(name + "-one")) return root.getAttribute(name + "-one");
      return root.getAttribute(name) || fallback;
    },

    /** Human size: the unit is a symbol, so it survives translation. */
    formatSize: function (bytes) {
      if (bytes < 1024) return bytes + " B";
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(bytes < 10240 ? 1 : 0) + " KB";
      if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
      return (bytes / (1024 * 1024 * 1024)).toFixed(2) + " GB";
    },

    /** The same rule the picker dialog applies to `accept`, for drops. */
    accepts: function (input, file) {
      var accept = (input.getAttribute("accept") || "").trim();
      if (!accept) return true;
      var rules = accept.split(",");
      var name = file.name.toLowerCase();
      var type = (file.type || "").toLowerCase();
      for (var i = 0; i < rules.length; i++) {
        var rule = rules[i].trim().toLowerCase();
        if (!rule) continue;
        if (rule.charAt(0) === ".") {
          if (name.slice(-rule.length) === rule) return true;
        } else if (rule.slice(-2) === "/*") {
          if (type.indexOf(rule.slice(0, -1)) === 0) return true;
        } else if (type === rule) {
          return true;
        }
      }
      return false;
    },

    _setFiles: function (root, input, files) {
      var dt = new DataTransfer();
      for (var i = 0; i < files.length; i++) dt.items.add(files[i]);
      input.files = dt.files;
      /* Assigning .files fires nothing; the page's own listeners should
         still hear it. Flagged so this module's own listener does not
         render twice. */
      root.setAttribute("data-lbee-dropzone-syncing", "");
      input.dispatchEvent(new Event("change", { bubbles: true }));
      root.removeAttribute("data-lbee-dropzone-syncing");
    },

    _removeButton: function (root, name) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "lbee-dropzone__remove";
      button.setAttribute(
        "aria-label",
        dropzone._template(root, "data-lbee-dropzone-remove-text", "Remove {name}").replace("{name}", name)
      );

      var icon = document.createElementNS(SVG_NS, "svg");
      icon.setAttribute("class", "lbee-icon");
      icon.setAttribute("viewBox", "0 0 24 24");
      icon.setAttribute("fill", "none");
      icon.setAttribute("stroke", "currentColor");
      icon.setAttribute("stroke-width", "1.5");
      icon.setAttribute("aria-hidden", "true");
      var path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      /* icon: heroicons:outline:x-mark */
      path.setAttribute("d", "M6 18 18 6M6 6l12 12");
      icon.appendChild(path);
      button.appendChild(icon);
      return button;
    },

    /** Rebuild the queue from what the input holds. */
    render: function (ref, rejected) {
      var root = dropzone._resolve(ref);
      if (!root) return;
      var parts = dropzone._parts(root);
      if (!parts.input) return;

      var files = parts.input.files || [];

      if (parts.list) {
        while (parts.list.firstChild) parts.list.removeChild(parts.list.firstChild);
        for (var i = 0; i < files.length; i++) {
          var item = document.createElement("li");
          item.className = "lbee-dropzone__file";

          var name = document.createElement("span");
          name.className = "lbee-dropzone__file-name";
          name.textContent = files[i].name;

          var size = document.createElement("span");
          size.className = "lbee-dropzone__file-size";
          size.textContent = dropzone.formatSize(files[i].size);

          item.appendChild(name);
          item.appendChild(size);
          item.appendChild(dropzone._removeButton(root, files[i].name));
          parts.list.appendChild(item);
        }
        parts.list.hidden = !files.length;
      }

      root.toggleAttribute("data-lbee-dropzone-filled", files.length > 0);

      if (parts.status) {
        var text = files.length
          ? dropzone._template(root, "data-lbee-dropzone-status-text", files.length === 1 ? "1 file selected" : "{count} files selected", files.length)
              .replace("{count}", String(files.length))
          : "";
        if (rejected && rejected.length) {
          text += (text ? " " : "") +
            dropzone._template(root, "data-lbee-dropzone-rejected-text", "{count} not accepted: {names}", rejected.length)
              .replace("{count}", String(rejected.length))
              .replace("{names}", rejected.join(", "));
        }
        parts.status.textContent = text;
      }
    },

    /** Add dropped files, keeping what is already queued when `multiple`. */
    add: function (ref, incoming) {
      var root = dropzone._resolve(ref);
      if (!root) return;
      var parts = dropzone._parts(root);
      if (!parts.input || parts.input.disabled) return;

      var max = parseInt(root.getAttribute("data-lbee-dropzone-max-size") || "0", 10);
      var kept = parts.input.multiple ? Array.prototype.slice.call(parts.input.files || []) : [];
      var rejected = [];

      for (var i = 0; i < incoming.length; i++) {
        var file = incoming[i];
        if (!dropzone.accepts(parts.input, file) || (max && file.size > max)) {
          rejected.push(file.name);
          continue;
        }
        var duplicate = false;
        for (var k = 0; k < kept.length; k++) {
          if (kept[k].name === file.name && kept[k].size === file.size) duplicate = true;
        }
        if (duplicate) continue;
        if (!parts.input.multiple) kept = [];
        kept.push(file);
      }

      dropzone._setFiles(root, parts.input, kept);
      dropzone.render(root, rejected);
      dispatch("lbee:dropzone-change", { id: parts.input.id || root.id, count: kept.length, rejected: rejected });
    },

    remove: function (ref, index) {
      var root = dropzone._resolve(ref);
      if (!root) return;
      var parts = dropzone._parts(root);
      if (!parts.input) return;

      var kept = Array.prototype.slice.call(parts.input.files || []);
      if (index < 0 || index >= kept.length) return;
      kept.splice(index, 1);

      dropzone._setFiles(root, parts.input, kept);
      dropzone.render(root);
      dispatch("lbee:dropzone-change", { id: parts.input.id || root.id, count: kept.length, rejected: [] });

      /* The button that was pressed is gone; land on its neighbour, or
         back on the input when the queue is empty. */
      var buttons = parts.list ? parts.list.querySelectorAll(".lbee-dropzone__remove") : [];
      if (buttons.length) {
        buttons[Math.min(index, buttons.length - 1)].focus();
      } else {
        parts.input.focus();
      }
    },

    bind: function (root) {
      var parts = dropzone._parts(root);
      if (!parts.input) return;

      parts.input.addEventListener("change", function () {
        if (root.hasAttribute("data-lbee-dropzone-syncing")) return;
        dropzone.render(root);
        dispatch("lbee:dropzone-change", {
          id: parts.input.id || root.id,
          count: parts.input.files ? parts.input.files.length : 0,
          rejected: []
        });
      });

      /* dragenter/dragleave fire for every child crossed; a counter tells
         a real exit from a move between children. */
      var depth = 0;

      root.addEventListener("dragenter", function (event) {
        if (parts.input.disabled) return;
        event.preventDefault();
        depth++;
        root.setAttribute("data-lbee-dropzone-active", "");
      });

      root.addEventListener("dragover", function (event) {
        if (parts.input.disabled) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
      });

      root.addEventListener("dragleave", function () {
        depth = Math.max(0, depth - 1);
        if (!depth) root.removeAttribute("data-lbee-dropzone-active");
      });

      root.addEventListener("drop", function (event) {
        depth = 0;
        root.removeAttribute("data-lbee-dropzone-active");
        if (parts.input.disabled) return;
        event.preventDefault();
        if (event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files.length) {
          dropzone.add(root, event.dataTransfer.files);
        }
      });

      if (parts.list) {
        parts.list.addEventListener("click", function (event) {
          var button = event.target.closest(".lbee-dropzone__remove");
          if (!button) return;
          var items = Array.prototype.slice.call(parts.list.children);
          dropzone.remove(root, items.indexOf(button.closest(".lbee-dropzone__file")));
        });
      }

      /* Files pre-attached by the browser (form restore) show up too. */
      if (parts.input.files && parts.input.files.length) dropzone.render(root);
    },

    init: function (root) {
      var scope = root || document;
      var zones = scope.querySelectorAll("[data-lbee-dropzone]");

      for (var i = 0; i < zones.length; i++) {
        if (zones[i].hasAttribute("data-lbee-bound")) continue;
        zones[i].setAttribute("data-lbee-bound", "");
        dropzone.bind(zones[i]);
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.mediaField — one image or one video, with a preview.
   * Specification: /specifications/v1.0/components/forms/media-field.md
   *
   * Markup contract:
   *   <div class="lbee-media-field" data-lbee-media-field
   *        data-lbee-media-field-max-size="4194304"
   *        data-lbee-media-field-min-width="1200">
   *     <input class="lbee-media-field__input" type="file" id="m1" accept="image/*">
   *     <label class="lbee-media-field__frame" for="m1">
   *       <span class="lbee-media-field__placeholder">…</span>
   *     </label>
   *     <div class="lbee-media-field__body">
   *       <p class="lbee-media-field__name"></p>
   *       <p class="lbee-media-field__meta"></p>
   *       <p class="lbee-media-field__hint">…</p>
   *       <div class="lbee-media-field__actions">
   *         <button class="lbee-media-field__choose" type="button">Choose image</button>
   *         <button class="lbee-media-field__remove" type="button" hidden>Remove</button>
   *       </div>
   *     </div>
   *     <p class="lbee-media-field__status" role="status" aria-live="polite"></p>
   *   </div>
   *
   * Two sources. In input mode the file input is real and does the
   * submitting, and the frame is its <label>, so the picker opens and
   * the drop target exists without any JavaScript. In picker mode
   * (data-lbee-media-field-source="picker") the value is a hidden input
   * holding whatever the host's own picker returned — wp.media, an asset
   * browser — and this module only asks, through a cancelable
   * lbee:media-field-open, and renders the answer.
   *
   * The four checks — type, byte size, pixel dimensions, duration — run
   * in that order on every file from either route. Dimensions come from
   * decoding the file locally; nothing is uploaded to find out how big
   * it is. A refused file never becomes the value, and the value that
   * was already there survives the attempt: losing a good file to a bad
   * replacement is the worst thing this component could do.
   *
   * accept matching and size formatting are lazybee.dropzone's. One rule,
   * one implementation — a media field that disagreed with a dropzone
   * about what image/* means would be a bug neither spec could locate.
   * ---------------------------------------------------------------- */

  var mediaField = {
    /* Per-root: the current value, and the object URL this module owns
       and must revoke. Not attributes: a Blob URL is not markup. */
    _state: new WeakMap(),

    _resolve: function (ref) {
      if (typeof ref !== "string") return ref || null;
      var found = document.getElementById(ref);
      if (!found) return null;
      return found.hasAttribute("data-lbee-media-field") ? found : found.closest("[data-lbee-media-field]");
    },

    _parts: function (root) {
      return {
        input: root.querySelector(".lbee-media-field__input"),
        frame: root.querySelector(".lbee-media-field__frame"),
        placeholder: root.querySelector(".lbee-media-field__placeholder"),
        preview: root.querySelector(".lbee-media-field__preview"),
        name: root.querySelector(".lbee-media-field__name"),
        meta: root.querySelector(".lbee-media-field__meta"),
        choose: root.querySelector(".lbee-media-field__choose"),
        remove: root.querySelector(".lbee-media-field__remove"),
        status: root.querySelector(".lbee-media-field__status")
      };
    },

    _id: function (root) {
      var parts = mediaField._parts(root);
      return (parts.input && parts.input.id) || root.id || "";
    },

    _source: function (root) {
      return root.getAttribute("data-lbee-media-field-source") === "picker" ? "picker" : "input";
    },

    /** A whole sentence from the host, with its slots filled. */
    _text: function (root, name, fallback, values) {
      var template = root.getAttribute(name) || fallback;
      return template.replace(/\{(\w+)\}/g, function (match, key) {
        return values && Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match;
      });
    },

    _number: function (root, name) {
      var value = parseInt(root.getAttribute(name) || "0", 10);
      return isNaN(value) ? 0 : value;
    },

    /* The accept rule, wherever it is declared: on the file input in
       input mode, on the root where there is no file input to carry it. */
    _acceptOn: function (root, input) {
      if (input && input.type === "file") return input;
      var probe = document.createElement("input");
      probe.setAttribute("accept", root.getAttribute("data-lbee-media-field-accept") || "");
      return probe;
    },

    /* "1200×630" where both bounds are set, "1200" where only one is —
       a "1200×?" in a refusal reads as a bug in the message. */
    _bound: function (w, h) {
      return w && h ? w + "×" + h : String(w || h);
    },

    /** m:ss — the unit is punctuation, so it survives translation. */
    formatDuration: function (seconds) {
      var whole = Math.round(seconds || 0);
      var rest = whole % 60;
      return Math.floor(whole / 60) + ":" + (rest < 10 ? "0" : "") + rest;
    },

    /**
     * Width, height and duration, by decoding the file locally.
     * Resolves with nulls for anything that is neither image nor video —
     * a field cannot measure what it cannot render, and the size and
     * type checks still apply.
     */
    measure: function (file) {
      var type = (file && file.type) || "";
      if (type.indexOf("image/") === 0) return mediaField._measureImage(file);
      if (type.indexOf("video/") === 0) return mediaField._measureVideo(file);
      return Promise.resolve({ width: null, height: null, duration: null });
    },

    _measureImage: function (file) {
      if (!window.createImageBitmap) return mediaField._measureImageElement(file);
      return window
        .createImageBitmap(file)
        .then(function (bitmap) {
          var size = { width: bitmap.width, height: bitmap.height, duration: null };
          if (bitmap.close) bitmap.close();
          return size;
        })
        /* SVG and some progressive JPEGs refuse the bitmap path. */
        .catch(function () {
          return mediaField._measureImageElement(file);
        });
    },

    _measureImageElement: function (file) {
      return new Promise(function (resolve) {
        var url = URL.createObjectURL(file);
        var image = new Image();
        image.onload = function () {
          resolve({ width: image.naturalWidth, height: image.naturalHeight, duration: null });
          URL.revokeObjectURL(url);
        };
        image.onerror = function () {
          resolve({ width: null, height: null, duration: null });
          URL.revokeObjectURL(url);
        };
        image.src = url;
      });
    },

    _measureVideo: function (file) {
      return new Promise(function (resolve) {
        var url = URL.createObjectURL(file);
        var video = document.createElement("video");
        video.preload = "metadata";
        video.muted = true;
        video.onloadedmetadata = function () {
          resolve({
            width: video.videoWidth || null,
            height: video.videoHeight || null,
            duration: isFinite(video.duration) ? video.duration : null
          });
          URL.revokeObjectURL(url);
        };
        video.onerror = function () {
          resolve({ width: null, height: null, duration: null });
          URL.revokeObjectURL(url);
        };
        video.src = url;
      });
    },

    /**
     * The four checks, in the order the hint states them. `meta` needs
     * name and type; size, width, height and duration are checked only
     * where the constraint and the number both exist — a host picker
     * that cannot report dimensions is not thereby refused.
     */
    check: function (ref, meta) {
      var root = mediaField._resolve(ref);
      if (!root || !meta) return { ok: true };

      var parts = mediaField._parts(root);
      var name = meta.name || "";

      if (!dropzone.accepts(mediaField._acceptOn(root, parts.input), meta)) {
        return {
          ok: false,
          reason: "type",
          text: mediaField._text(root, "data-lbee-media-field-rejected-type-text",
            "{name} is not an accepted format", { name: name })
        };
      }

      var maxSize = mediaField._number(root, "data-lbee-media-field-max-size");
      if (maxSize && meta.size > maxSize) {
        return {
          ok: false,
          reason: "size",
          text: mediaField._text(root, "data-lbee-media-field-rejected-size-text",
            "{name} is {size}, larger than the {limit} allowed",
            { name: name, size: dropzone.formatSize(meta.size), limit: dropzone.formatSize(maxSize) })
        };
      }

      var minW = mediaField._number(root, "data-lbee-media-field-min-width");
      var minH = mediaField._number(root, "data-lbee-media-field-min-height");
      var maxW = mediaField._number(root, "data-lbee-media-field-max-width");
      var maxH = mediaField._number(root, "data-lbee-media-field-max-height");
      var have = meta.width && meta.height;

      if (have && ((minW && meta.width < minW) || (minH && meta.height < minH))) {
        return {
          ok: false,
          reason: "small",
          text: mediaField._text(root, "data-lbee-media-field-rejected-small-text",
            "{name} is {width}×{height} px, smaller than the required {min} px",
            { name: name, width: meta.width, height: meta.height, min: mediaField._bound(minW, minH) })
        };
      }

      if (have && ((maxW && meta.width > maxW) || (maxH && meta.height > maxH))) {
        return {
          ok: false,
          reason: "large",
          text: mediaField._text(root, "data-lbee-media-field-rejected-large-text",
            "{name} is {width}×{height} px, larger than the permitted {max} px",
            { name: name, width: meta.width, height: meta.height, max: mediaField._bound(maxW, maxH) })
        };
      }

      var maxDuration = mediaField._number(root, "data-lbee-media-field-max-duration");
      if (maxDuration && meta.duration && meta.duration > maxDuration) {
        return {
          ok: false,
          reason: "duration",
          text: mediaField._text(root, "data-lbee-media-field-rejected-duration-text",
            "{name} runs {duration}, longer than the {limit} allowed",
            { name: name, duration: mediaField.formatDuration(meta.duration), limit: mediaField.formatDuration(maxDuration) })
        };
      }

      return { ok: true };
    },

    /** Assigning .files fires nothing; flagged so our own listener does
        not run the checks a second time on what we just wrote. */
    _setFiles: function (root, input, files) {
      var transfer = new DataTransfer();
      for (var i = 0; i < files.length; i++) transfer.items.add(files[i]);
      root.setAttribute("data-lbee-media-field-syncing", "");
      input.files = transfer.files;
      root.removeAttribute("data-lbee-media-field-syncing");
    },

    _busy: function (root, busy) {
      root.toggleAttribute("data-lbee-media-field-busy", busy);
      if (busy) {
        root.setAttribute("aria-busy", "true");
      } else {
        root.removeAttribute("aria-busy");
      }

      var parts = mediaField._parts(root);
      var existing = root.querySelector(".lbee-media-field__busy");
      if (busy && !existing && parts.frame) {
        var overlay = document.createElement("span");
        overlay.className = "lbee-media-field__busy";
        overlay.innerHTML = '<span class="lbee-spinner lbee-spinner--sm" aria-hidden="true"></span>';
        parts.frame.appendChild(overlay);
      } else if (!busy && existing) {
        existing.parentNode.removeChild(existing);
      }
      if (parts.choose) parts.choose.disabled = busy;
    },

    _preview: function (root, meta) {
      var isVideo = (meta.type || "").indexOf("video/") === 0;
      var element = document.createElement(isVideo ? "video" : "img");
      element.className = "lbee-media-field__preview";
      if (isVideo) {
        element.controls = true;
        element.preload = "metadata";
        /* Never autoplay: a form that starts making noise on load is a
           bug, and a preloaded video is a cost nobody agreed to. */
        element.setAttribute("aria-label",
          mediaField._text(root, "data-lbee-media-field-preview-text", "Preview of {name}", { name: meta.name || "" }));
      } else {
        /* Empty alt: it renders the file whose name stands beside it in
           text, and this component cannot know what the image depicts. */
        element.alt = "";
      }
      element.src = meta.url;
      return element;
    },

    /** Put a checked value on the screen and announce it. */
    _apply: function (root, meta) {
      var parts = mediaField._parts(root);
      var previous = mediaField._state.get(root);
      if (previous && previous.ownedUrl) URL.revokeObjectURL(previous.ownedUrl);

      if (parts.frame) {
        var old = parts.frame.querySelector(".lbee-media-field__preview");
        if (old) parts.frame.removeChild(old);
        if (parts.placeholder) parts.placeholder.hidden = true;
        parts.frame.appendChild(mediaField._preview(root, meta));
      }

      if (parts.name) parts.name.textContent = meta.name || "";
      if (parts.meta) {
        var bits = [];
        if (meta.type && meta.type.indexOf("/") > -1) bits.push(meta.type.split("/")[1].toUpperCase());
        if (meta.size) bits.push(dropzone.formatSize(meta.size));
        if (meta.width && meta.height) bits.push(meta.width + "×" + meta.height + " px");
        if (meta.duration) bits.push(mediaField.formatDuration(meta.duration));
        parts.meta.textContent = bits.join(" · ");
      }

      if (parts.choose) {
        if (!parts.choose.hasAttribute("data-lbee-media-field-first-label")) {
          parts.choose.setAttribute("data-lbee-media-field-first-label", parts.choose.textContent.trim());
        }
        parts.choose.textContent = mediaField._text(root, "data-lbee-media-field-replace-text", "Replace", {});
      }
      if (parts.remove) {
        parts.remove.hidden = false;
        parts.remove.setAttribute("aria-label",
          mediaField._text(root, "data-lbee-media-field-remove-text", "Remove {name}", { name: meta.name || "" }));
      }
      if (parts.status) {
        parts.status.textContent =
          mediaField._text(root, "data-lbee-media-field-selected-text", "{name} selected", { name: meta.name || "" });
      }

      root.setAttribute("data-lbee-media-field-filled", "");
      mediaField._state.set(root, {
        meta: meta,
        ownedUrl: meta.ownedUrl || null,
        files: meta.file ? [meta.file] : []
      });

      dispatch("lbee:media-field-change", {
        id: mediaField._id(root),
        value: meta.value,
        name: meta.name || null,
        type: meta.type || null,
        size: meta.size || null,
        width: meta.width || null,
        height: meta.height || null,
        duration: meta.duration || null
      });
    },

    /** A refused replacement must leave the standing value alone —
        including the file list the native picker has already written. */
    _restore: function (root) {
      var parts = mediaField._parts(root);
      var state = mediaField._state.get(root);
      if (parts.input && parts.input.type === "file") {
        mediaField._setFiles(root, parts.input, (state && state.files) || []);
      }
    },

    /** Set a File as a pick or a drop would. Resolves { ok, reason }. */
    set: function (ref, file) {
      var root = mediaField._resolve(ref);
      if (!root || !file) return Promise.resolve({ ok: false, reason: "none" });
      var parts = mediaField._parts(root);
      if (parts.input && parts.input.disabled) return Promise.resolve({ ok: false, reason: "disabled" });

      mediaField._busy(root, true);

      return mediaField.measure(file).then(function (size) {
        mediaField._busy(root, false);

        var meta = {
          value: file.name,
          name: file.name,
          type: file.type,
          size: file.size,
          width: size.width,
          height: size.height,
          duration: size.duration,
          file: file
        };

        var verdict = mediaField.check(root, meta);
        if (!verdict.ok) {
          mediaField._restore(root);
          if (parts.status) parts.status.textContent = verdict.text;
          dispatch("lbee:media-field-reject", { id: mediaField._id(root), name: file.name, reason: verdict.reason });
          return verdict;
        }

        if (parts.input && parts.input.type === "file") mediaField._setFiles(root, parts.input, [file]);
        meta.url = URL.createObjectURL(file);
        meta.ownedUrl = meta.url;
        mediaField._apply(root, meta);
        return { ok: true };
      });
    },

    /**
     * Picker mode: what the host's picker returned —
     * { value, name, url, type, size, width, height, duration }. The
     * same checks run against that metadata; the component never fetches
     * the file to verify it.
     */
    setValue: function (ref, item) {
      var root = mediaField._resolve(ref);
      if (!root || !item) return Promise.resolve({ ok: false, reason: "none" });
      var parts = mediaField._parts(root);

      var verdict = mediaField.check(root, item);
      if (!verdict.ok) {
        if (parts.status) parts.status.textContent = verdict.text;
        dispatch("lbee:media-field-reject", { id: mediaField._id(root), name: item.name || "", reason: verdict.reason });
        return Promise.resolve(verdict);
      }

      if (parts.input) parts.input.value = item.value === undefined ? "" : item.value;
      mediaField._apply(root, {
        value: item.value,
        name: item.name || "",
        type: item.type || "",
        size: item.size || null,
        width: item.width || null,
        height: item.height || null,
        duration: item.duration || null,
        url: item.url || ""
      });
      return Promise.resolve({ ok: true });
    },

    clear: function (ref) {
      var root = mediaField._resolve(ref);
      if (!root) return;
      var parts = mediaField._parts(root);
      var state = mediaField._state.get(root);
      if (state && state.ownedUrl) URL.revokeObjectURL(state.ownedUrl);
      mediaField._state.set(root, { meta: null, ownedUrl: null, files: [] });

      if (parts.input) {
        if (parts.input.type === "file") {
          mediaField._setFiles(root, parts.input, []);
        } else {
          parts.input.value = "";
        }
      }
      if (parts.frame) {
        var preview = parts.frame.querySelector(".lbee-media-field__preview");
        if (preview) parts.frame.removeChild(preview);
      }
      if (parts.placeholder) parts.placeholder.hidden = false;
      if (parts.name) parts.name.textContent = "";
      if (parts.meta) parts.meta.textContent = "";
      if (parts.status) parts.status.textContent = "";
      if (parts.remove) {
        parts.remove.hidden = true;
        parts.remove.removeAttribute("aria-label");
      }
      if (parts.choose) {
        var first = parts.choose.getAttribute("data-lbee-media-field-first-label");
        if (first) parts.choose.textContent = first;
      }
      root.removeAttribute("data-lbee-media-field-filled");

      dispatch("lbee:media-field-change", { id: mediaField._id(root), value: null });
      if (parts.choose) parts.choose.focus();
    },

    /** The current value, or null. */
    value: function (ref) {
      var root = mediaField._resolve(ref);
      if (!root) return null;
      var state = mediaField._state.get(root);
      return (state && state.meta) || null;
    },

    /** Ask the host to open its own picker. False when nobody answered. */
    open: function (ref) {
      var root = mediaField._resolve(ref);
      if (!root) return false;
      var parts = mediaField._parts(root);
      if (parts.input && parts.input.disabled) return false;

      if (mediaField._source(root) === "picker") {
        var event = new CustomEvent("lbee:media-field-open", {
          detail: { id: mediaField._id(root), root: root },
          bubbles: true,
          cancelable: true
        });
        var handled = !document.dispatchEvent(event);
        if (handled) return true;
      }
      if (parts.input && parts.input.type === "file") {
        parts.input.click();
        return true;
      }
      return false;
    },

    bind: function (root) {
      var parts = mediaField._parts(root);
      mediaField._state.set(root, { meta: null, ownedUrl: null, files: [] });

      if (parts.input && parts.input.type === "file") {
        parts.input.addEventListener("change", function () {
          if (root.hasAttribute("data-lbee-media-field-syncing")) return;
          var file = parts.input.files && parts.input.files[0];
          if (file) mediaField.set(root, file);
        });
      }

      /* dragenter/dragleave fire for every child crossed; count depth so
         a move between the placeholder and the frame is not an exit. */
      var depth = 0;
      if (parts.frame) {
        parts.frame.addEventListener("dragenter", function (event) {
          event.preventDefault();
          if (parts.input && parts.input.disabled) return;
          depth++;
          root.setAttribute("data-lbee-media-field-active", "");
        });
        parts.frame.addEventListener("dragover", function (event) {
          event.preventDefault();
        });
        parts.frame.addEventListener("dragleave", function () {
          depth = Math.max(0, depth - 1);
          if (!depth) root.removeAttribute("data-lbee-media-field-active");
        });
        parts.frame.addEventListener("drop", function (event) {
          event.preventDefault();
          depth = 0;
          root.removeAttribute("data-lbee-media-field-active");
          if (parts.input && parts.input.disabled) return;
          var files = event.dataTransfer && event.dataTransfer.files;
          /* One value: a drop of several takes the first. */
          if (files && files.length) mediaField.set(root, files[0]);
        });

        if (parts.frame.tagName === "BUTTON") {
          parts.frame.addEventListener("click", function (event) {
            event.preventDefault();
            mediaField.open(root);
          });
        }
      }

      if (parts.choose) {
        parts.choose.addEventListener("click", function (event) {
          event.preventDefault();
          mediaField.open(root);
        });
      }

      if (parts.remove) {
        parts.remove.addEventListener("click", function (event) {
          event.preventDefault();
          mediaField.clear(root);
        });
        parts.remove.hidden = !root.hasAttribute("data-lbee-media-field-filled");
      }

      /* A file the browser restored on a back-navigation is a real pick
         and gets the same checks. */
      if (parts.input && parts.input.type === "file" && parts.input.files && parts.input.files.length) {
        mediaField.set(root, parts.input.files[0]);
      }
    },

    init: function (root) {
      var scope = root || document;
      var fields = scope.querySelectorAll("[data-lbee-media-field]");
      for (var i = 0; i < fields.length; i++) {
        if (fields[i].hasAttribute("data-lbee-bound-media-field")) continue;
        fields[i].setAttribute("data-lbee-bound-media-field", "");
        mediaField.bind(fields[i]);
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.repeater — one to n occurrences of a field group.
   * Specification: /specifications/v1.0/components/forms/repeater.md
   *
   * Markup contract:
   *   <div class="lbee-repeater" data-lbee-repeater data-lbee-repeater-name="faq">
   *     <template class="lbee-repeater__template">…fields…</template>
   *     <ol class="lbee-repeater__list"></ol>
   *     <p class="lbee-repeater__empty">No questions yet.</p>
   *     <button class="lbee-repeater__add" type="button">Add question</button>
   *     <p class="lbee-repeater__status" role="status" aria-live="polite"></p>
   *   </div>
   *
   * It borrows Tree's indent and Tree's guide line and refuses Tree's
   * roles. role="tree" takes on one tab stop, a roving tabindex and
   * arrow keys that move between items — and the arrow keys inside a
   * text input, a Select and a Slider already belong to those controls.
   * So this is an ordered list of named groups in the ordinary tab
   * sequence that happens to be drawn like a tree.
   *
   * The module owns name, id and for. Index placeholders in a template
   * were the obvious alternative and do not survive nesting: the outer
   * row's clone would either consume the inner template's placeholder or
   * never reach it. Composing the path from the DOM has neither problem,
   * and it is the only approach under which reordering is possible at
   * all — moving row 2 above row 1 has to rewrite both.
   *
   * A Repeater with no data-lbee-repeater-name is left alone: add and
   * remove still work, reorder is unavailable, and a removed middle row
   * leaves a gap the server closes with array_values(). That is the mode
   * for a host with a naming scheme of its own.
   * ---------------------------------------------------------------- */

  var repeater = {
    _seq: 0,

    _resolve: function (ref) {
      if (typeof ref !== "string") return ref || null;
      var found = document.getElementById(ref);
      if (!found) return null;
      return found.hasAttribute("data-lbee-repeater") ? found : found.closest("[data-lbee-repeater]");
    },

    _text: function (root, name, fallback, values) {
      var template = root.getAttribute(name) || fallback;
      return template.replace(/\{(\w+)\}/g, function (match, key) {
        return values && Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match;
      });
    },

    _number: function (root, name) {
      var value = parseInt(root.getAttribute(name) || "0", 10);
      return isNaN(value) ? 0 : value;
    },

    _list: function (root) {
      return root.querySelector(":scope > .lbee-repeater__list");
    },

    _addButton: function (root) {
      return root.querySelector(":scope > .lbee-repeater__add");
    },

    /** A stable prefix for generated ids. Uniqueness comes from the
        counter, so nested Repeaters never collide by accident. */
    _base: function (root) {
      var base = root.getAttribute("data-lbee-repeater-id");
      if (!base) {
        base = root.id || "lbee-repeater-" + ++repeater._seq;
        root.setAttribute("data-lbee-repeater-id", base);
      }
      return base;
    },

    /** The rows of this Repeater, never a nested one's. */
    rows: function (ref) {
      var root = repeater._resolve(ref);
      var list = root && repeater._list(root);
      if (!list) return [];
      return Array.prototype.filter.call(list.children, function (node) {
        return node.classList && node.classList.contains("lbee-repeater__row");
      });
    },

    /** Descendants of `row` that belong to it and not to a nested row. */
    _within: function (row, selector) {
      return Array.prototype.filter.call(row.querySelectorAll(selector), function (node) {
        return node.closest(".lbee-repeater__row") === row;
      });
    },

    /**
     * The submitted path this Repeater contributes, composed from the
     * DOM: "faq" at the top, "faq[0][answers]" one level down. Null when
     * this Repeater — or any Repeater above it — declares no name, which
     * is how the leave-names-alone mode is expressed.
     */
    _path: function (root) {
      var name = root.getAttribute("data-lbee-repeater-name");
      if (!name) return null;

      var row = root.parentElement ? root.parentElement.closest(".lbee-repeater__row") : null;
      if (!row || !row.parentElement) return name;

      var outer = row.parentElement.closest("[data-lbee-repeater]");
      if (!outer) return name;

      var outerPath = repeater._path(outer);
      if (!outerPath) return null;

      var index = repeater.rows(outer).indexOf(row);
      if (index < 0) return null;

      return outerPath + "[" + index + "][" + name + "]";
    },

    _title: function (root, row, index) {
      var field = root.getAttribute("data-lbee-repeater-title-field");
      if (field) {
        var sources = repeater._within(row, '[data-lbee-repeater-field="' + field + '"]');
        if (sources.length && sources[0].value) return sources[0].value;
      }
      return repeater._text(root, "data-lbee-repeater-title-text", "Entry {n}", { n: index + 1 });
    },

    /**
     * Recompose name, id and for across this Repeater and everything
     * nested in it. Called after every structural change; exposed
     * because a host that moves rows itself has to call it.
     */
    reindex: function (ref) {
      var root = repeater._resolve(ref);
      if (!root) return;

      var path = repeater._path(root);
      var base = repeater._base(root);
      var rows = repeater.rows(root);

      for (var i = 0; i < rows.length; i++) {
        var row = rows[i];
        var rowId = base + "-" + i;
        var title = repeater._within(row, ".lbee-repeater__title")[0];
        var body = repeater._within(row, ".lbee-repeater__row-body")[0];
        var toggle = repeater._within(row, ".lbee-repeater__toggle")[0];

        if (title) {
          title.id = rowId + "-title";
          title.textContent = repeater._title(root, row, i);
          row.setAttribute("aria-labelledby", title.id);
        }
        if (body) body.id = rowId + "-body";
        if (toggle && body) toggle.setAttribute("aria-controls", body.id);

        /* Every action names its own row: a column of identical icons is
           otherwise a column of identical actions. */
        var label = title ? title.textContent : String(i + 1);
        repeater._name(row, "[data-lbee-repeater-add-above]", root, "data-lbee-repeater-add-above-text", "Add an entry above {title}", label);
        repeater._name(row, '[data-lbee-repeater-move="up"]', root, "data-lbee-repeater-move-up-text", "Move {title} up", label);
        repeater._name(row, '[data-lbee-repeater-move="down"]', root, "data-lbee-repeater-move-down-text", "Move {title} down", label);
        repeater._name(row, "[data-lbee-repeater-remove]", root, "data-lbee-repeater-remove-text", "Remove {title}", label);

        if (path) {
          var fields = repeater._within(row, "[data-lbee-repeater-field]");
          for (var f = 0; f < fields.length; f++) {
            var control = fields[f];
            var field = control.getAttribute("data-lbee-repeater-field");
            control.name = path + "[" + i + "][" + field + "]";
            control.id = rowId + "-" + field;

            /* The label in the same Field follows the control, so a
               cloned row's label points at that row's input and not at
               the first row's. */
            var wrapper = control.closest(".lbee-field");
            var text = wrapper ? wrapper.querySelector("label.lbee-field__label") : null;
            if (text) text.setAttribute("for", control.id);
          }
        }

        var nested = repeater._within(row, "[data-lbee-repeater]");
        for (var n = 0; n < nested.length; n++) {
          if (nested[n].parentElement.closest("[data-lbee-repeater]") === root) repeater.reindex(nested[n]);
        }
      }
    },

    _name: function (row, selector, root, attribute, fallback, title) {
      var buttons = repeater._within(row, selector);
      for (var i = 0; i < buttons.length; i++) {
        buttons[i].setAttribute("aria-label", repeater._text(root, attribute, fallback, { title: title }));
      }
    },

    /** Bounds, ends and emptiness — everything the buttons must reflect. */
    _sync: function (ref) {
      var root = repeater._resolve(ref);
      if (!root) return;

      var rows = repeater.rows(root);
      var min = repeater._number(root, "data-lbee-repeater-min");
      var max = repeater._number(root, "data-lbee-repeater-max");
      var reorderable = root.getAttribute("data-lbee-repeater-reorderable") !== "false" && !!repeater._path(root);

      var atMax = max > 0 && rows.length >= max;

      for (var i = 0; i < rows.length; i++) {
        var above = repeater._within(rows[i], "[data-lbee-repeater-add-above]");
        if (above[0]) above[0].disabled = atMax;
        var up = repeater._within(rows[i], '[data-lbee-repeater-move="up"]');
        var down = repeater._within(rows[i], '[data-lbee-repeater-move="down"]');
        var remove = repeater._within(rows[i], "[data-lbee-repeater-remove]");
        /* Disabled at the ends, not hidden: a control that disappears is
           a control the user stops looking for. */
        if (up[0]) { up[0].disabled = !reorderable || i === 0; up[0].hidden = !reorderable; }
        if (down[0]) { down[0].disabled = !reorderable || i === rows.length - 1; down[0].hidden = !reorderable; }
        if (remove[0]) remove[0].disabled = min > 0 && rows.length <= min;
      }

      var add = repeater._addButton(root);
      if (add) add.disabled = atMax;

      var empty = root.querySelector(":scope > .lbee-repeater__empty");
      if (empty) empty.hidden = rows.length > 0;
      root.toggleAttribute("data-lbee-repeater-empty", rows.length === 0);
    },

    _announce: function (root, text) {
      var status = root.querySelector(":scope > .lbee-repeater__status");
      if (status) status.textContent = text;
    },

    _icon: function (name) {
      var span = document.createElement("span");
      span.className = "lbee-icon";
      span.setAttribute("data-lbee-icon", name);
      return span;
    },

    _action: function (name, attribute, value) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "lbee-button lbee-button--ghost lbee-button--icon lbee-button--sm";
      button.setAttribute(attribute, value === undefined ? "" : value);
      button.appendChild(repeater._icon(name));
      return button;
    },

    /**
     * A row from the template. If the template already contains a
     * .lbee-repeater__row-header it describes the whole row and is used
     * as it stands — that is how a host keeps its own icon markup, and
     * it is why this module never has to know where the sprite lives.
     * Otherwise the template is the body and the header below is built.
     */
    _buildRow: function (root) {
      var template = root.querySelector(":scope > .lbee-repeater__template");
      if (!template) return null;
      var fragment = template.content.cloneNode(true);

      var row = document.createElement("li");
      row.className = "lbee-repeater__row";
      row.setAttribute("role", "group");

      if (fragment.querySelector(".lbee-repeater__row-header")) {
        row.appendChild(fragment);
        return row;
      }

      row.appendChild(repeater._header());
      var wrapper = document.createElement("div");
      wrapper.className = "lbee-repeater__row-body";
      wrapper.appendChild(fragment);
      row.appendChild(wrapper);
      return row;
    },

    /** The default header, in the system's own icon placeholders. */
    _header: function () {
      var header = document.createElement("div");
      header.className = "lbee-repeater__row-header";

      var toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "lbee-repeater__toggle";
      toggle.setAttribute("aria-expanded", "true");
      toggle.appendChild(repeater._icon("chevron-down"));

      var title = document.createElement("span");
      title.className = "lbee-repeater__title";

      var actions = document.createElement("div");
      actions.className = "lbee-repeater__row-actions";
      /* First in the group: it inserts at this row's top edge, which is
         where the eye already is. The destructive one stays last. */
      actions.appendChild(repeater._action("plus", "data-lbee-repeater-add-above"));
      actions.appendChild(repeater._action("arrow-up", "data-lbee-repeater-move", "up"));
      actions.appendChild(repeater._action("arrow-down", "data-lbee-repeater-move", "down"));
      actions.appendChild(repeater._action("trash", "data-lbee-repeater-remove"));

      header.appendChild(toggle);
      header.appendChild(title);
      header.appendChild(actions);
      return header;
    },

    /** Append a row, optionally prefilled from { fieldName: value }. */
    add: function (ref, values, options) {
      var root = repeater._resolve(ref);
      if (!root) return null;
      return repeater.insert(root, repeater.rows(root).length, values, options);
    },

    /**
     * A row at `index`, pushing whatever stands there down; `index` equal
     * to the row count appends, which is what the button at the foot
     * does. Every position is reachable this way: the foot button adds at
     * the end, and each row's own + adds above it.
     */
    insert: function (ref, index, values, options) {
      var root = repeater._resolve(ref);
      if (!root) return null;

      var list = repeater._list(root);
      var template = root.querySelector(":scope > .lbee-repeater__template");
      if (!list || !template) return null;

      var rows = repeater.rows(root);
      var max = repeater._number(root, "data-lbee-repeater-max");
      if (max && rows.length >= max) {
        repeater._announce(root, repeater._text(root, "data-lbee-repeater-max-text", "Maximum of {max} reached", { max: max }));
        return null;
      }

      if (index < 0) index = 0;
      if (index > rows.length) index = rows.length;

      var row = repeater._buildRow(root);
      if (!row) return null;
      list.insertBefore(row, rows[index] || null);

      if (values) {
        var fields = repeater._within(row, "[data-lbee-repeater-field]");
        for (var i = 0; i < fields.length; i++) {
          var key = fields[i].getAttribute("data-lbee-repeater-field");
          if (Object.prototype.hasOwnProperty.call(values, key)) {
            if (fields[i].type === "checkbox") {
              fields[i].checked = !!values[key];
            } else {
              fields[i].value = values[key];
            }
          }
        }
      }

      repeater.reindex(root);
      repeater._sync(root);

      /* Through the system's own init chain, so a Media Field, a Select2
         or a Date Picker inside a template works in row seventeen
         exactly as in row one. */
      lazybee.init(row);

      var count = repeater.rows(root).length;
      if (!(options && options.silent)) {
        var title = repeater._within(row, ".lbee-repeater__title")[0];
        var label = title ? title.textContent : "";
        /* Appending needs no position; inserting does — "added" alone
           leaves a keyboard user not knowing where it landed. */
        repeater._announce(root, index === count - 1
          ? repeater._text(root, "data-lbee-repeater-added-text",
              "{title} added, {count} total", { title: label, count: count })
          : repeater._text(root, "data-lbee-repeater-inserted-text",
              "{title} added as {n} of {count}", { title: label, n: index + 1, count: count }));
        dispatch("lbee:repeater-add", { id: repeater._base(root), index: index, row: row });
        dispatch("lbee:repeater-change", { id: repeater._base(root), count: count });

        /* The user pressed add in order to type. */
        var first = row.querySelector(".lbee-repeater__row-body :is(input, select, textarea, button, [tabindex])");
        if (first) first.focus();
      }
      return row;
    },

    remove: function (ref, index) {
      var root = repeater._resolve(ref);
      if (!root) return;

      var rows = repeater.rows(root);
      var row = rows[index];
      if (!row) return;

      var min = repeater._number(root, "data-lbee-repeater-min");
      if (min > 0 && rows.length <= min) return;

      /* Cancelable: a host removing something expensive wires its own
         Confirm Dialog here. The component does not ask on every row —
         a confirmation per row makes a form hostile. */
      var request = new CustomEvent("lbee:repeater-remove", {
        detail: { id: repeater._base(root), index: index, row: row },
        bubbles: true,
        cancelable: true
      });
      if (!document.dispatchEvent(request)) return;

      var title = repeater._within(row, ".lbee-repeater__title")[0];
      var label = title ? title.textContent : "";
      row.parentNode.removeChild(row);

      repeater.reindex(root);
      repeater._sync(root);

      var remaining = repeater.rows(root);
      repeater._announce(root, repeater._text(root, "data-lbee-repeater-removed-text",
        "{title} removed, {count} remaining", { title: label, count: remaining.length }));
      dispatch("lbee:repeater-change", { id: repeater._base(root), count: remaining.length });

      /* Never to <body>: the neighbouring remove button, or the add. */
      if (remaining.length) {
        var next = remaining[Math.min(index, remaining.length - 1)];
        var button = repeater._within(next, "[data-lbee-repeater-remove]")[0];
        if (button && !button.disabled) {
          button.focus();
          return;
        }
      }
      var add = repeater._addButton(root);
      if (add) add.focus();
    },

    move: function (ref, from, to) {
      var root = repeater._resolve(ref);
      if (!root) return;

      var rows = repeater.rows(root);
      if (from < 0 || from >= rows.length || to < 0 || to >= rows.length || from === to) return;

      var row = rows[from];
      var list = repeater._list(root);

      /* Re-inserting an attached node detaches it first, and a focused
         descendant loses focus to <body>. Nothing is rebuilt, so the
         same element can be focused again — and must be, or a row
         cannot be moved twice without re-finding the control. */
      var focused = row.contains(document.activeElement) ? document.activeElement : null;

      if (to > from) {
        list.insertBefore(row, rows[to].nextSibling);
      } else {
        list.insertBefore(row, rows[to]);
      }

      repeater.reindex(root);
      repeater._sync(root);
      /* At an end the button that was pressed is now disabled; focus
         then goes to its neighbour rather than to <body>. */
      if (focused) {
        if (focused.disabled) {
          var siblings = repeater._within(row, ".lbee-repeater__row-actions button");
          for (var s = 0; s < siblings.length; s++) {
            if (!siblings[s].disabled) { siblings[s].focus(); break; }
          }
        } else {
          focused.focus();
        }
      }

      var title = repeater._within(row, ".lbee-repeater__title")[0];
      repeater._announce(root, repeater._text(root, "data-lbee-repeater-moved-text",
        "{title} is now {n} of {count}",
        { title: title ? title.textContent : "", n: to + 1, count: rows.length }));
      dispatch("lbee:repeater-move", { id: repeater._base(root), from: from, to: to });
      dispatch("lbee:repeater-change", { id: repeater._base(root), count: rows.length });
    },

    expand: function (row) {
      repeater._disclose(row, true);
    },

    collapse: function (row) {
      repeater._disclose(row, false);
    },

    toggle: function (row) {
      var toggle = row && repeater._within(row, ".lbee-repeater__toggle")[0];
      repeater._disclose(row, toggle ? toggle.getAttribute("aria-expanded") === "false" : true);
    },

    _disclose: function (row, expanded) {
      if (!row) return;
      var toggle = repeater._within(row, ".lbee-repeater__toggle")[0];
      var body = repeater._within(row, ".lbee-repeater__row-body")[0];
      if (!body) return;
      body.hidden = !expanded;
      if (toggle) toggle.setAttribute("aria-expanded", expanded ? "true" : "false");

      var root = row.closest("[data-lbee-repeater]");
      var rows = repeater.rows(root);
      dispatch("lbee:repeater-toggle", { id: repeater._base(root), index: rows.indexOf(row), expanded: expanded });
    },

    /** The current set, nested Repeaters included. What a preview or a
        graph generator reads. */
    values: function (ref) {
      var root = repeater._resolve(ref);
      if (!root) return [];

      return repeater.rows(root).map(function (row) {
        var record = {};
        var fields = repeater._within(row, "[data-lbee-repeater-field]");
        for (var i = 0; i < fields.length; i++) {
          var control = fields[i];
          var key = control.getAttribute("data-lbee-repeater-field");
          if (control.type === "checkbox") {
            record[key] = control.checked;
          } else if (control.type === "radio") {
            if (control.checked) record[key] = control.value;
          } else {
            record[key] = control.value;
          }
        }
        var nested = repeater._within(row, "[data-lbee-repeater]");
        for (var n = 0; n < nested.length; n++) {
          if (nested[n].parentElement.closest("[data-lbee-repeater]") !== root) continue;
          var name = nested[n].getAttribute("data-lbee-repeater-name");
          if (name) record[name] = repeater.values(nested[n]);
        }
        return record;
      });
    },

    bind: function (root) {
      repeater._base(root);
      var list = repeater._list(root);

      var add = repeater._addButton(root);
      if (add) {
        add.addEventListener("click", function (event) {
          event.preventDefault();
          repeater.add(root);
        });
      }

      if (list) {
        list.addEventListener("click", function (event) {
          var row = event.target.closest(".lbee-repeater__row");
          if (!row || row.parentElement !== list) return;
          var index = repeater.rows(root).indexOf(row);

          var toggle = event.target.closest(".lbee-repeater__toggle");
          if (toggle && repeater._within(row, ".lbee-repeater__toggle")[0] === toggle) {
            event.preventDefault();
            repeater.toggle(row);
            return;
          }

          var above = event.target.closest("[data-lbee-repeater-add-above]");
          if (above && above.closest(".lbee-repeater__row") === row) {
            event.preventDefault();
            repeater.insert(root, index);
            return;
          }

          var move = event.target.closest("[data-lbee-repeater-move]");
          if (move && move.closest(".lbee-repeater__row") === row) {
            event.preventDefault();
            repeater.move(root, index, move.getAttribute("data-lbee-repeater-move") === "up" ? index - 1 : index + 1);
            return;
          }

          var remove = event.target.closest("[data-lbee-repeater-remove]");
          if (remove && remove.closest(".lbee-repeater__row") === row) {
            event.preventDefault();
            repeater.remove(root, index);
          }
        });

        /* Alt is required: unmodified arrow keys in a form belong to
           whichever control has focus, and a Repeater must not take them. */
        list.addEventListener("keydown", function (event) {
          if (!event.altKey || (event.key !== "ArrowUp" && event.key !== "ArrowDown")) return;
          var header = event.target.closest(".lbee-repeater__row-header");
          if (!header) return;
          var row = header.closest(".lbee-repeater__row");
          if (!row || row.parentElement !== list) return;
          event.preventDefault();
          var index = repeater.rows(root).indexOf(row);
          repeater.move(root, index, event.key === "ArrowUp" ? index - 1 : index + 1);
        });

        /* The row title mirrors a real field, so a collapsed row still
           says which one it is. */
        var titleField = root.getAttribute("data-lbee-repeater-title-field");
        if (titleField) {
          list.addEventListener("input", function (event) {
            if (event.target.getAttribute("data-lbee-repeater-field") !== titleField) return;
            var row = event.target.closest(".lbee-repeater__row");
            if (!row || row.parentElement !== list) return;
            var title = repeater._within(row, ".lbee-repeater__title")[0];
            var index = repeater.rows(root).indexOf(row);
            if (title) {
              title.textContent = repeater._title(root, row, index);
              repeater._sync(root);
            }
          });
        }
      }

      /* An error inside a closed box is an error the user cannot find.
         `invalid` does not bubble, so this listens in the capture phase. */
      root.addEventListener("invalid", function (event) {
        var body = event.target.closest(".lbee-repeater__row-body");
        if (body && body.hidden) repeater.expand(body.closest(".lbee-repeater__row"));
      }, true);

      /* Rows that were already on the page load collapsed; the rows the
         minimum requires are created after, and are new rows, so they
         open like any other. */
      if (root.classList.contains("lbee-repeater--collapsible")) {
        var rows = repeater.rows(root);
        for (var i = 0; i < rows.length; i++) repeater.collapse(rows[i]);
      }

      var min = repeater._number(root, "data-lbee-repeater-min");
      while (repeater.rows(root).length < min) {
        if (!repeater.add(root, null, { silent: true })) break;
      }

      repeater.reindex(root);
      repeater._sync(root);
    },

    init: function (root) {
      var scope = root || document;
      /* Document order, so an outer Repeater binds before the ones
         inside it and its rows exist when they compose their path. */
      var all = scope.querySelectorAll("[data-lbee-repeater]");
      for (var i = 0; i < all.length; i++) {
        if (all[i].hasAttribute("data-lbee-bound-repeater")) continue;
        all[i].setAttribute("data-lbee-bound-repeater", "");
        repeater.bind(all[i]);
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.validationSummary — every error of a form, in one place, each
   * a link to the field it belongs to.
   * Specification: /specifications/v1.0/components/forms/validation-summary.md
   *
   * Markup contract:
   *   <div class="lbee-alert lbee-alert--danger lbee-validation-summary"
   *        data-lbee-validation-summary data-lbee-validation-summary-for="#f1"
   *        role="alert" tabindex="-1" hidden>
   *     <p class="lbee-alert__title lbee-validation-summary__title"></p>
   *     <ul class="lbee-validation-summary__list"></ul>
   *   </div>
   *
   * Server-rendered, the list is static and works without this module:
   * the links are ordinary fragment links. Enhanced, the module fills the
   * list from the form's own constraint validation when a submit is
   * refused, marks the fields aria-invalid, and moves focus to the summary
   * so role="alert" is heard. Clicking an entry focuses the field rather
   * than merely scrolling to it.
   * ---------------------------------------------------------------- */

  var validationSummary = {
    _resolve: function (ref) {
      if (typeof ref === "string") return document.getElementById(ref);
      return ref || null;
    },

    _form: function (root) {
      var selector = root.getAttribute("data-lbee-validation-summary-for");
      var form = selector ? document.querySelector(selector) : null;
      return form || root.closest("form");
    },

    /** The words a user knows the field by: its label, or failing that its name. */
    _label: function (control) {
      var label = control.id ? document.querySelector('label[for="' + control.id + '"]') : null;
      if (label) return label.textContent.trim();
      if (control.getAttribute("aria-label")) return control.getAttribute("aria-label");
      var field = control.closest(".lbee-field, .lbee-fieldset, .lbee-choice-group");
      var heading = field ? field.querySelector(".lbee-field__label, legend") : null;
      if (heading) return heading.textContent.trim();
      return control.name || control.id || "";
    },

    /** The field's own error text when the host wrote one, else the browser's. */
    _message: function (control) {
      var field = control.closest(".lbee-field");
      var error = field ? field.querySelector(".lbee-field__error") : null;
      if (error && error.textContent.trim() && !error.hidden) return error.textContent.trim();
      return control.validationMessage || "";
    },

    /** Every control the form would refuse to submit, in document order. */
    collect: function (form) {
      var controls = form.querySelectorAll("input, select, textarea");
      var items = [];
      var seen = {};
      for (var i = 0; i < controls.length; i++) {
        var control = controls[i];
        if (control.disabled || control.type === "hidden" || control.type === "submit" || control.type === "button") continue;
        var invalid = (typeof control.checkValidity === "function" && !control.checkValidity()) ||
          control.getAttribute("aria-invalid") === "true";
        if (!invalid) continue;
        /* A radio group is one field: report it once. */
        var key = control.type === "radio" && control.name ? "radio:" + control.name : control.id || i;
        if (seen[key]) continue;
        seen[key] = true;
        items.push({ control: control, label: validationSummary._label(control), message: validationSummary._message(control) });
      }
      return items;
    },

    /** Write the items into the summary; empty hides it, otherwise it takes focus. */
    render: function (ref, items) {
      var root = validationSummary._resolve(ref);
      if (!root) return;
      var list = root.querySelector(".lbee-validation-summary__list");
      var title = root.querySelector(".lbee-validation-summary__title");
      items = items || [];

      if (list) {
        while (list.firstChild) list.removeChild(list.firstChild);
        var itemTemplate = root.getAttribute("data-lbee-validation-summary-item-text") || "{label}: {message}";
        for (var i = 0; i < items.length; i++) {
          var li = document.createElement("li");
          var text = itemTemplate.replace("{label}", items[i].label).replace("{message}", items[i].message);
          if (items[i].control && items[i].control.id) {
            var a = document.createElement("a");
            a.className = "lbee-link";
            a.href = "#" + items[i].control.id;
            a.textContent = text;
            li.appendChild(a);
          } else {
            li.textContent = text;
          }
          list.appendChild(li);
        }
      }

      if (title) {
        var one = root.getAttribute("data-lbee-validation-summary-text-one");
        var many = root.getAttribute("data-lbee-validation-summary-text");
        var template = items.length === 1
          ? (one || (many ? many : "1 field needs attention"))
          : (many || "{count} fields need attention");
        title.textContent = template.replace("{count}", String(items.length));
      }

      /*
       * Focus on appearing, not on every rebuild.
       *
       * The summary takes focus so that role="alert" is heard and the
       * reader lands on the list. That is right exactly once — when it
       * shows up. Re-focusing an already-visible summary on every rebuild
       * takes the caret out of whichever field the reader had just
       * clicked into, which is the one thing they are trying to do at
       * that moment. Reported as "after submitting you cannot click into
       * the fields any more", and that is precisely what it was.
       */
      var wasHidden = root.hidden;
      root.hidden = !items.length;
      if (items.length && wasHidden) {
        if (!root.hasAttribute("tabindex")) root.setAttribute("tabindex", "-1");
        root.focus();
      }

      dispatch("lbee:validation-summary", { id: root.id, count: items.length });
    },

    /** True while this module is running its own checkValidity() pass. */
    _checking: false,

    /** Check the form now and show the result. Returns the number of errors. */
    show: function (ref) {
      var root = validationSummary._resolve(ref);
      if (!root) return 0;
      var form = validationSummary._form(root);
      if (!form) return 0;

      /*
       * collect() calls checkValidity() on every control, and that fires
       * `invalid` — the same event the listener below rebuilds on. Each
       * pass therefore scheduled the next one: one click produced
       * nineteen rebuilds, measured. The flag makes our own validation
       * invisible to that listener, which is only meant to catch the
       * browser's own refusal to submit.
       */
      validationSummary._checking = true;
      var items = validationSummary.collect(form);
      validationSummary._checking = false;

      for (var i = 0; i < items.length; i++) {
        items[i].control.setAttribute("aria-invalid", "true");
        items[i].control.setAttribute("data-lbee-summary-invalid", "");
      }
      validationSummary.render(root, items);
      return items.length;
    },

    /** Take the field's link seriously: focus the field, not the page position. */
    _bindLinks: function (root) {
      root.addEventListener("click", function (event) {
        var link = event.target.closest('a[href^="#"]');
        if (!link) return;
        var control = document.getElementById(link.getAttribute("href").slice(1));
        if (!control) return;
        event.preventDefault();
        control.focus();
        if (typeof control.scrollIntoView === "function") control.scrollIntoView({ block: "center" });
      });
    },

    bind: function (root) {
      validationSummary._bindLinks(root);

      var form = validationSummary._form(root);
      if (!form) return;

      /* Native validation refuses the submit and fires `invalid` on each
         control instead of `submit`; one rebuild after the burst. */
      var pending = null;
      form.addEventListener("invalid", function () {
        if (validationSummary._checking) return;
        if (pending) return;
        pending = window.setTimeout(function () {
          pending = null;
          validationSummary.show(root);
        }, 0);
      }, true);

      /* With novalidate the submit event does fire; refuse it ourselves. */
      form.addEventListener("submit", function (event) {
        if (!form.noValidate) return;
        if (validationSummary.show(root)) event.preventDefault();
      });

      /* A field put right leaves the list; the last one hides it. */
      form.addEventListener("change", function (event) {
        var control = event.target;
        if (!control.hasAttribute || !control.hasAttribute("data-lbee-summary-invalid")) return;
        if (typeof control.checkValidity === "function" && !control.checkValidity()) return;
        control.removeAttribute("aria-invalid");
        control.removeAttribute("data-lbee-summary-invalid");
        if (root.hidden) return;
        var items = validationSummary.collect(form);
        root.hidden = !items.length;
        if (items.length) {
          var focused = document.activeElement;
          validationSummary.render(root, items);
          if (focused && typeof focused.focus === "function") focused.focus();
        }
      });
    },

    init: function (root) {
      var scope = root || document;
      var summaries = scope.querySelectorAll("[data-lbee-validation-summary]");

      for (var i = 0; i < summaries.length; i++) {
        if (summaries[i].hasAttribute("data-lbee-bound")) continue;
        summaries[i].setAttribute("data-lbee-bound", "");
        validationSummary.bind(summaries[i]);
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * lazybee.commandPalette — every command of the app behind one keystroke.
   * Specification: /specifications/v1.0/components/navigation/command-palette.md
   *
   * Markup contract:
   *   <dialog class="lbee-modal lbee-command-palette" id="cmdk"
   *           data-lbee-command-palette data-lbee-command-palette-shortcut="k"
   *           aria-label="Commands">
   *     <div class="lbee-command-palette__search">
   *       <input class="lbee-command-palette__input" role="combobox"
   *              aria-autocomplete="list" aria-expanded="true"
   *              aria-controls="cmdk-list" autocomplete="off" placeholder="…">
   *     </div>
   *     <div class="lbee-command-palette__listbox" id="cmdk-list" role="listbox">
   *       <div role="group" aria-labelledby="cmdk-g1">
   *         <div class="lbee-command-palette__group-label" id="cmdk-g1">Navigate</div>
   *         <a class="lbee-command-palette__option" role="option" href="…">Servers</a>
   *         <button class="lbee-command-palette__option" role="option"
   *                 data-lbee-command="deploy">Deploy…</button>
   *       </div>
   *     </div>
   *     <p class="lbee-command-palette__empty" hidden>No matching commands</p>
   *   </dialog>
   *
   * A Modal (lazybee.modal opens, closes and transitions it) holding a
   * list autocomplete (the same mechanics as Combobox). The listbox is
   * always open while the dialog is; there is nothing to expand. A
   * command that is a link navigates; one that is a button dispatches
   * lbee:command and closes.
   * ---------------------------------------------------------------- */

  var commandPalette = {
    _resolve: function (ref) {
      if (typeof ref === "string") return document.getElementById(ref);
      return ref || null;
    },

    _parts: function (dialog) {
      return {
        input: dialog.querySelector('[role="combobox"]'),
        box: dialog.querySelector('[role="listbox"]'),
        empty: dialog.querySelector(".lbee-command-palette__empty")
      };
    },

    filter: function (ref) {
      var dialog = commandPalette._resolve(ref);
      if (!dialog) return;
      var parts = commandPalette._parts(dialog);
      if (!parts.input || !parts.box) return;

      var count = listbox.filter(parts.box, parts.input.value);
      if (parts.empty) parts.empty.hidden = count > 0;

      /* The first match is always ready for Enter. */
      var visible = listbox.visible(parts.box);
      listbox.setActive(parts.input, parts.box, visible[0] || null);
    },

    _run: function (dialog, option) {
      var command = option.getAttribute("data-lbee-command");
      var href = option.getAttribute("href");

      dispatch("lbee:command", {
        id: dialog.id,
        command: command,
        href: href,
        label: option.textContent.trim()
      });
      modal.close(dialog);
      if (href) window.location.assign(href);
    },

    open: function (ref) {
      var dialog = commandPalette._resolve(ref);
      if (dialog) modal.open(dialog);
    },

    close: function (ref) {
      var dialog = commandPalette._resolve(ref);
      if (dialog) modal.close(dialog);
    },

    toggle: function (ref) {
      var dialog = commandPalette._resolve(ref);
      if (!dialog) return;
      if (dialog.open) modal.close(dialog);
      else modal.open(dialog);
    },

    bind: function (dialog) {
      var parts = commandPalette._parts(dialog);
      if (!parts.input || !parts.box) return;

      listbox.ensureIds(parts.input, parts.box);
      commandPalette.filter(dialog);

      parts.input.addEventListener("input", function () {
        commandPalette.filter(dialog);
      });

      parts.input.addEventListener("keydown", function (event) {
        /* The keys are choosing again, so the ring comes back. Cleared on
           every key rather than only the arrows: typing narrows the list
           and moves the highlight too. */
        parts.box.removeAttribute("data-lbee-pointer-active");
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          listbox.move(parts.input, parts.box, event.key === "ArrowDown" ? 1 : -1);
        } else if (event.key === "Home" || event.key === "End") {
          if (parts.input.value) return; /* editing the term takes precedence */
          event.preventDefault();
          listbox.setActive(parts.input, parts.box, null);
          listbox.move(parts.input, parts.box, event.key === "Home" ? 1 : -1);
        } else if (event.key === "Enter") {
          event.preventDefault();
          var active = listbox.active(parts.input);
          if (active) commandPalette._run(dialog, active);
        }
      });

      /* Keep focus in the input while the list is clicked. */
      parts.box.addEventListener("mousedown", function (event) {
        event.preventDefault();
      });

      parts.box.addEventListener("click", function (event) {
        var option = event.target.closest('[role="option"]');
        if (!option || option.getAttribute("aria-disabled") === "true") return;
        event.preventDefault();
        commandPalette._run(dialog, option);
      });

      /* The pointer highlights like the arrows do, so the two never
         disagree about which command Enter would run. */
      /* Marks the list while the pointer is the thing choosing. The ring —
         "this is where the keys will act" — is drawn in the absence of
         this mark, so it belongs to the keyboard and the pointer gets the
         highlight alone. Cleared on the next keydown, below. */
      parts.box.addEventListener("pointerleave", function () {
        parts.box.removeAttribute("data-lbee-pointer-active");
      });

      parts.box.addEventListener("pointermove", function (event) {
        parts.box.setAttribute("data-lbee-pointer-active", "");
        var option = event.target.closest('[role="option"]');
        if (option && option !== listbox.active(parts.input)) {
          listbox.setActive(parts.input, parts.box, option);
        }
      });

      /* Every opening starts fresh: an old term is never what the user
         is about to type. */
      document.addEventListener("lbee:modal-open", function (event) {
        if (!event.detail || event.detail.id !== dialog.id) return;
        parts.input.value = "";
        commandPalette.filter(dialog);
        parts.input.focus();
      });
    },

    init: function (root) {
      var scope = root || document;
      var palettes = scope.querySelectorAll("[data-lbee-command-palette]");

      for (var i = 0; i < palettes.length; i++) {
        if (palettes[i].hasAttribute("data-lbee-bound-palette")) continue;
        palettes[i].setAttribute("data-lbee-bound-palette", "");
        commandPalette.bind(palettes[i]);
      }

      if (!commandPalette._documentBound) {
        commandPalette._documentBound = true;

        /* ⌘K on macOS, Ctrl+K elsewhere — the key is the palette's own
           attribute, so a host that has to avoid a browser shortcut can
           move it. An empty attribute switches the shortcut off. */
        document.addEventListener("keydown", function (event) {
          if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return;
          var all = document.querySelectorAll("[data-lbee-command-palette]");
          for (var k = 0; k < all.length; k++) {
            var key = all[k].hasAttribute("data-lbee-command-palette-shortcut")
              ? all[k].getAttribute("data-lbee-command-palette-shortcut")
              : "k";
            if (key && event.key.toLowerCase() === key.toLowerCase()) {
              event.preventDefault();
              commandPalette.toggle(all[k]);
              return;
            }
          }
        });
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * Namespace + bootstrapping
   * ---------------------------------------------------------------- */

  /* ---------------------------------------------------------------- *
   * lazybee.secret — a masked value with the actions that make it usable.
   * Spec: /specifications/v1.0/components/data-display/secret.md
   *
   * There is no network code here and there never will be. The component
   * holds the mask; the plaintext arrives only when the host hands it
   * over. Reveal emits lbee:secret-reveal and waits for show() or fail().
   *
   * The reason is the whole point of the component: a secret placed in
   * the HTML and hidden with CSS is not hidden. It is in the page source,
   * in the response body, and in anything that logged either. Masking
   * belongs on the server, and this module's job is to be honest about
   * which of the two values it is currently displaying.
   *
   * Reveal-once (data-lbee-secret-once) is likewise the issuer's property,
   * not this module's: the server answers the first request and refuses
   * the rest. All the attribute does here is remove the reveal control
   * afterwards, because a button whose next press must fail is worse than
   * no button.
   * ---------------------------------------------------------------- */

  var secret = {
    _resolve: function (ref) {
      if (!ref) return null;
      if (typeof ref === "string") {
        return document.getElementById(ref) || document.querySelector(ref);
      }
      return ref.closest ? (ref.matches("[data-lbee-secret]") ? ref : ref.closest("[data-lbee-secret]")) : null;
    },

    _parts: function (root) {
      return {
        value: root.querySelector(".lbee-secret__value"),
        status: root.querySelector(".lbee-secret__status"),
        reveal: root.querySelector("[data-lbee-secret-reveal]"),
        copy: root.querySelector("[data-lbee-secret-copy]")
      };
    },

    _say: function (root, message) {
      var status = root.querySelector(".lbee-secret__status");
      if (status) status.textContent = message || "";
    },

    _text: function (root, name, fallback) {
      return root.getAttribute("data-lbee-secret-" + name) || fallback;
    },

    /* The mask is whatever the markup shipped. Kept on the element rather
       than read back from it, because by reveal time the text is the
       plaintext and the mask would be gone. */
    _mask: function (root) {
      return root.getAttribute("data-lbee-secret-mask") || "";
    },

    show: function (ref, value) {
      var root = secret._resolve(ref);
      if (!root) return;
      var parts = secret._parts(root);
      if (!parts.value || typeof value !== "string") return;

      root.removeAttribute("data-lbee-secret-pending");
      root.removeAttribute("data-lbee-secret-error");
      root.setAttribute("data-lbee-secret-revealed", "");
      parts.value.textContent = value;

      if (parts.reveal) {
        parts.reveal.disabled = false;
        if (root.hasAttribute("data-lbee-secret-once")) {
          /* Removed, not relabelled: there is no second look to offer. */
          parts.reveal.remove();
          parts.reveal = null;
        } else {
          parts.reveal.textContent = secret._text(root, "hide-label", "Hide");
        }
      }

      secret._say(root, secret._text(root, "shown-text", "Value shown"));
      secret._autoHide(root);
      dispatch("lbee:secret-shown", { id: root.id });
    },

    hide: function (ref) {
      var root = secret._resolve(ref);
      if (!root) return;
      var parts = secret._parts(root);
      if (!parts.value || !root.hasAttribute("data-lbee-secret-revealed")) return;

      root.removeAttribute("data-lbee-secret-revealed");
      /* The plaintext is dropped, not parked: nothing keeps it for a
         second reveal, which is what makes hiding mean something. */
      parts.value.textContent = secret._mask(root);
      if (parts.reveal) parts.reveal.textContent = secret._text(root, "reveal-label", "Reveal");
      secret._say(root, secret._text(root, "hidden-text", "Value hidden"));
      secret._clearTimer(root);
      dispatch("lbee:secret-hidden", { id: root.id });
    },

    fail: function (ref, message) {
      var root = secret._resolve(ref);
      if (!root) return;
      var parts = secret._parts(root);
      root.removeAttribute("data-lbee-secret-pending");
      root.setAttribute("data-lbee-secret-error", "");
      if (parts.reveal) parts.reveal.disabled = false;
      /* The reason comes from the host. A component that invents one
         would be guessing at why someone's server said no. */
      secret._say(root, message || secret._text(root, "error-text", "Could not show the value"));
    },

    copy: function (ref) {
      var root = secret._resolve(ref);
      if (!root) return;
      var parts = secret._parts(root);
      if (!parts.value || !navigator.clipboard) return;
      var revealed = root.hasAttribute("data-lbee-secret-revealed");
      /* Whatever is on screen, never more: copying a plaintext the reader
         has not chosen to look at would hand it over behind their back. */
      var text = parts.value.textContent;
      navigator.clipboard.writeText(text).then(function () {
        secret._say(root, secret._text(root, "copied-text", "Copied to clipboard"));
        dispatch("lbee:secret-copied", { id: root.id, revealed: revealed });
      });
    },

    _clearTimer: function (root) {
      if (root._rlSecretTimer) {
        window.clearTimeout(root._rlSecretTimer);
        root._rlSecretTimer = null;
      }
    },

    _autoHide: function (root) {
      secret._clearTimer(root);
      var after = parseInt(root.getAttribute("data-lbee-secret-hide-after"), 10);
      if (!after || after <= 0 || root.hasAttribute("data-lbee-secret-once")) return;
      root._rlSecretTimer = window.setTimeout(function () {
        secret.hide(root);
      }, after * 1000);
    },

    request: function (ref) {
      var root = secret._resolve(ref);
      if (!root) return;
      var parts = secret._parts(root);
      if (root.hasAttribute("data-lbee-secret-revealed")) {
        secret.hide(root);
        return;
      }
      root.removeAttribute("data-lbee-secret-error");
      root.setAttribute("data-lbee-secret-pending", "");
      if (parts.reveal) parts.reveal.disabled = true;
      secret._say(root, secret._text(root, "pending-text", "Loading…"));
      /* The host answers with show() or fail(). Nothing here times out:
         a component cannot know how long someone's server may take. */
      dispatch("lbee:secret-reveal", { id: root.id });
    },

    bind: function (root) {
      var parts = secret._parts(root);
      if (!parts.value) return;

      /* The mask is captured once, before anything can overwrite it. */
      if (!root.hasAttribute("data-lbee-secret-mask")) {
        root.setAttribute("data-lbee-secret-mask", parts.value.textContent.trim());
      }

      if (parts.reveal) {
        parts.reveal.addEventListener("click", function () {
          secret.request(root);
        });
      }
      if (parts.copy) {
        parts.copy.addEventListener("click", function () {
          secret.copy(root);
        });
        if (!navigator.clipboard) parts.copy.hidden = true;
      }

      root.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && root.hasAttribute("data-lbee-secret-revealed")) {
          event.preventDefault();
          secret.hide(root);
        }
      });
    },

    init: function (root) {
      var scope = root || document;
      var all = scope.querySelectorAll("[data-lbee-secret]");
      for (var i = 0; i < all.length; i++) {
        if (all[i].hasAttribute("data-lbee-bound-secret")) continue;
        all[i].setAttribute("data-lbee-bound-secret", "");
        secret.bind(all[i]);
      }
    }
  };

  /* ---------------------------------------------------------------- *
   * Password — show/hide toggle on a password input
   * Specification: /specifications/v1.0/components/forms/text-input.md
   *
   * Markup contract:
   *   <div class="lbee-password" data-lbee-password>
   *     <input class="lbee-input" type="password">
   *     <button type="button" class="lbee-password__toggle"
   *             data-lbee-password-toggle aria-pressed="false"
   *             aria-label="Show password" hidden>…two icons…</button>
   *   </div>
   *
   * The label stays the same in both states — the state is aria-pressed,
   * which is how a toggle button is announced. The component therefore
   * writes no text of its own. Submitting the form masks the field again,
   * so a browser never offers to remember a value it last saw in clear.
   * ---------------------------------------------------------------- */

  var password = {
    init: function (root) {
      var fields = (root || document).querySelectorAll("[data-lbee-password]");

      for (var i = 0; i < fields.length; i++) {
        if (fields[i].hasAttribute("data-lbee-bound")) continue;
        fields[i].setAttribute("data-lbee-bound", "");
        password._bind(fields[i]);
      }
    },

    _bind: function (field) {
      var input = field.querySelector("input");
      var toggle = field.querySelector("[data-lbee-password-toggle]");
      if (!input || !toggle) return;

      toggle.hidden = false;
      toggle.addEventListener("click", function () {
        password.toggle(field);
      });

      if (input.form) {
        input.form.addEventListener("submit", function () {
          password.toggle(field, false);
        });
      }
    },

    /**
     * Show (true), hide (false) or flip (omitted) the value of a password
     * field. `ref` is the [data-lbee-password] element or anything inside it.
     */
    toggle: function (ref, show) {
      var field = ref && ref.closest ? ref.closest("[data-lbee-password]") : null;
      if (!field) return;
      var input = field.querySelector("input");
      var toggle = field.querySelector("[data-lbee-password-toggle]");
      if (!input) return;

      var visible = typeof show === "boolean" ? show : input.type === "password";
      if ((input.type === "text") === visible) return;

      input.type = visible ? "text" : "password";
      if (toggle) toggle.setAttribute("aria-pressed", visible ? "true" : "false");
      dispatch("lbee:password-toggle", { id: input.id, visible: visible });
    }
  };

  var lazybee = {
    version: "1.4.0",
    mode: mode,
    /* Deprecated alias of lazybee.mode, kept until 2.0. */
    theme: mode,
    look: look,
    meter: meter,
    progress: progress,
    timeline: timeline,
    appShell: appShell,
    codeBlock: codeBlock,
    codeEditor: codeEditor,
    icons: icons,
    modal: modal,
    toast: toast,
    tabs: tabs,
    navTree: navTree,
    slider: slider,
    search: search,
    dependentFields: dependentFields,
    switchAll: switchAll,
    tableSort: tableSort,
    splitButton: splitButton,
    confirmDialog: confirmDialog,
    tooltip: tooltip,
    popover: popover,
    panel: panel,
    dataGrid: dataGrid,
    tree: tree,
    charts: charts,
    dropdownMenu: dropdownMenu,
    contextMenu: contextMenu,
    combobox: combobox,
    datePicker: datePicker,
    colorField: colorField,
    dropzone: dropzone,
    mediaField: mediaField,
    repeater: repeater,
    secret: secret,
    password: password,
    validationSummary: validationSummary,
    commandPalette: commandPalette,

    /** Initialize all components inside root (default: document). */
    init: function (root) {
      mode.init(root);
      look.init(root);
      meter.init(root);
      progress.init(root);
      timeline.init(root);
      appShell.init(root);
      codeBlock.init(root);
      codeEditor.init(root);
      icons.init(root);
      modal.init(root);
      toast.init(root);
      tabs.init(root);
      navTree.init(root);
      slider.init(root);
      /* Before search: a dependent control disabled on load must already
         be in its final state when the filter first counts what is
         visible, or the count is announced against a page that then
         changes underneath it. */
      dependentFields.init(root);
      /* After dependentFields: a master Switch must not count, or flip, a
         column whose rows a dependency has already disabled. */
      switchAll.init(root);
      tableSort.init(root);
      splitButton.init(root);
      /* After modal: confirmDialog listens for lbee:modal-open to move
         focus onto the cancel button. */
      confirmDialog.init(root);
      tooltip.init(root);
      popover.init(root);
      panel.init(root);
      dataGrid.init(root);
      tree.init(root);
      /* After tree: charts measure their own width, so anything that
         changes layout above them must have settled first. */
      charts.init(root);
      search.init(root);
      dropdownMenu.init(root);
      contextMenu.init(root);
      combobox.init(root);
      secret.init(root);
      password.init(root);
      datePicker.init(root);
      colorField.init(root);
      dropzone.init(root);
      mediaField.init(root);
      /* Last of the form controls: a Repeater builds rows and calls
         lazybee.init on each one, so every module a template can
         contain must already be defined and bindable. */
      repeater.init(root);
      validationSummary.init(root);
      /* After modal: a palette is a Modal and listens for lbee:modal-open. */
      commandPalette.init(root);
    }
  };

  window.lazybee = lazybee;

  mode.restore();

  /*
   * Input modality: data-lbee-input="pointer" | "keyboard" on <html>, from
   * the last pointerdown or keydown. Menus move focus to their first item
   * when they open, and have to show that focus for keyboard users even
   * though :focus-visible does not fire for programmatic focus — which
   * made a mouse-opened menu open with its first item ringed. Components
   * read this to drop the ring after a pointer interaction; the first
   * arrow key brings it back. Focus itself is unchanged.
   */
  document.addEventListener("pointerdown", function () {
    document.documentElement.setAttribute("data-lbee-input", "pointer");
  }, true);
  document.addEventListener("keydown", function (event) {
    if (event.key === "Shift" || event.key === "Control" || event.key === "Alt" || event.key === "Meta") return;
    document.documentElement.setAttribute("data-lbee-input", "keyboard");
  }, true);

  /* ?lbee-theme=… previews a theme without persisting it (see lazybee.look). */
  try {
    var lookParam = new URLSearchParams(window.location.search).get("lbee-theme");
    if (lookParam && LOOKS.indexOf(lookParam) !== -1) look.set(lookParam, null, { persist: false });
  } catch (e) {
    /* URLSearchParams unavailable; nothing to preview. */
  }

  /*
   * window.lazybeeNavThresholds is how a host declares its media queries:
   * set before this file is parsed, so the very first restore() already
   * uses them. Calling restore() afterwards instead would resolve the mode
   * twice — once here with the App Shell's defaults, once when the host's
   * call runs — and the browser can paint in between, which on a mid-width
   * viewport shows the drawer for a frame before the rail replaces it.
   *
   * The same object is what the pre-paint <head> snippet should read, so
   * the thresholds exist as one literal per host rather than one in the
   * snippet and another in the host's init. In wp-admin that literal is
   * emitted by lazybee_sidebar_head_script() (src/php/lazybee-sidebar.php),
   * so a plugin never types the numbers at all.
   */
  navTree.restore(window.lazybeeNavThresholds || null);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      lazybee.init();
    });
  } else {
    lazybee.init();
  }
})();
