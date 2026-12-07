/**
 * Settings screen: section switching.
 *
 * Navigation entries carry `data-lazybee-tab`, panels `data-lazybee-panel`, and
 * the current entry is marked with aria-current="page". The open section is
 * kept in localStorage as well as in the URL hash, because saving reloads the
 * page without the hash.
 *
 * @package Lazybee\Core
 * @since   2.31.0
 */
( function () {
	"use strict";

	var STORAGE_KEY = "lazybee-settings-active-tab";
	var PLUGIN_KEY  = "lazybee-permissions-active-plugin";

	document.addEventListener( "DOMContentLoaded", function () {

		var tabs   = Array.prototype.slice.call( document.querySelectorAll( "[data-lazybee-tab]" ) );
		var panels = Array.prototype.slice.call( document.querySelectorAll( "[data-lazybee-panel]" ) );

		if ( ! tabs.length || ! panels.length ) {
			return;
		}

		/**
		 * Tells whether a section with the given key exists.
		 *
		 * @since 2.31.0
		 *
		 * @param {string} key Section key.
		 * @return {boolean} True when a navigation entry has the key.
		 */
		function has( key ) {
			return tabs.some( function ( tab ) {
				return tab.getAttribute( "data-lazybee-tab" ) === key;
			} );
		}

		/**
		 * Shows one section, marks its navigation entry and remembers the choice.
		 *
		 * @since 2.31.0
		 *
		 * @param {string} key Section key.
		 */
		function activate( key ) {

			if ( ! has( key ) ) {
				return;
			}

			tabs.forEach( function ( tab ) {
				if ( tab.getAttribute( "data-lazybee-tab" ) === key ) {
					tab.setAttribute( "aria-current", "page" );
				} else {
					tab.removeAttribute( "aria-current" );
				}
			} );

			panels.forEach( function ( panel ) {
				panel.hidden = panel.getAttribute( "data-lazybee-panel" ) !== key;
			} );

			try {
				localStorage.setItem( STORAGE_KEY, key );
			} catch ( e ) {}
		}

		tabs.forEach( function ( tab ) {
			tab.addEventListener( "click", function ( event ) {
				event.preventDefault();
				var key = tab.getAttribute( "data-lazybee-tab" );
				activate( key );
				window.history.replaceState( null, "", "#" + key );
			} );
		} );

		// The hash wins, then the section opened last, then the first section
		// as rendered by the server.
		var initial = window.location.hash ? window.location.hash.replace( "#", "" ) : "";

		if ( ! initial ) {
			try {
				initial = localStorage.getItem( STORAGE_KEY ) || "";
			} catch ( e ) {}
		}

		if ( initial ) {
			activate( initial );
		}

		/*
		 * The plugin tabs of the Permissions section always open on the first
		 * tab. The tab used last is restored here, so a save returns to it. The
		 * Design System script is printed before this one and has bound the
		 * tabs already.
		 */
		var group = document.getElementById( "lazybee-permissions-tabs" );

		if ( ! group ) {
			return;
		}

		var stored = "";

		try {
			stored = localStorage.getItem( PLUGIN_KEY ) || "";
		} catch ( e ) {}

		if ( stored ) {
			var tab = group.querySelector( '[role="tab"][aria-controls="' + stored + '"]' );
			if ( tab && tab.getAttribute( "aria-selected" ) !== "true" ) {
				tab.click();
			}
		}

		document.addEventListener( "lbee:tabs-change", function ( event ) {
			var id = event.detail && event.detail.id;
			if ( id && group.querySelector( '[role="tabpanel"][id="' + id + '"]' ) ) {
				try {
					localStorage.setItem( PLUGIN_KEY, id );
				} catch ( e ) {}
			}
		} );
	} );
} )();
