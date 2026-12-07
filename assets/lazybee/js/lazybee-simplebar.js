/*
 * Lazybee Design System — Simplebar adapter
 * Specification: /specifications/v1.0/wordpress/PLUGIN_SETTINGS_PAGE.md
 *
 * Requires window.SimpleBar, vendored under src/js/vendor/simplebar/
 * (simplebar.min.js + simplebar.min.css) and loaded before this file.
 *
 * Not bundled into src/js/lazybee.js: load it (plus its vendor dependency)
 * only on pages that actually need scrollable horizontal overflow (e.g.
 * a plugin settings page's `.lbee-plugin-page__tabs` row with many tabs).
 * Extends the same window.lazybee namespace, used like any other
 * lazybee module.
 *
 * Markup contract:
 *   <nav class="lbee-tabs lbee-plugin-page__tabs" data-lbee-simplebar>…</nav>
 */

(function () {
  "use strict";

  var simplebar = {
    /** Enhance every [data-lbee-simplebar] element inside root (default: document). */
    init: function (root) {
      if (typeof window.SimpleBar === "undefined") return; /* enhancement only */
      var els = (root || document).querySelectorAll("[data-lbee-simplebar]");
      for (var i = 0; i < els.length; i++) {
        simplebar.enhance(els[i]);
      }
    },

    /** Enhance a single element. */
    enhance: function (el) {
      if (typeof window.SimpleBar === "undefined") return;
      if (el._rlSimplebar) return;
      el._rlSimplebar = new window.SimpleBar(el, { autoHide: true });
    },

    /** Tear down a Simplebar instance and restore native scrolling. */
    destroy: function (ref) {
      var el = typeof ref === "string" ? document.getElementById(ref) : ref;
      if (!el || !el._rlSimplebar) return;
      el._rlSimplebar.unMount();
      delete el._rlSimplebar;
    }
  };

  window.lazybee = window.lazybee || {};
  window.lazybee.simplebar = simplebar;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      simplebar.init();
    });
  } else {
    simplebar.init();
  }
})();
