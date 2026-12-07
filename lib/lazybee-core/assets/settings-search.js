/**
 * Settings search: adapts the Design System search to a screen with one open section.
 *
 * The search component filters items and hides groups without a match, but it
 * cannot search inside a hidden panel. While a term is active every panel is
 * opened. When the term is empty the component shows all groups, and the one
 * open section is restored. The listener for that is registered at parse
 * time, so that it is in place before the component is initialised.
 *
 * @package Lazybee\Core
 * @since   2.17.0
 */
( function () {
	"use strict";

	// Read at parse time: the script sits in the footer, and the panels still
	// have the state the server rendered.
	var panels = document.querySelectorAll( "[data-lazybee-panel]" );
	var headers = document.querySelectorAll( ".lazybee-section" );
	var field = document.querySelector( "[data-lbee-search]" );

	if ( ! field || ! panels.length ) {
		return;
	}

	/**
	 * Returns the section key of a panel.
	 *
	 * @since 2.17.0
	 *
	 * @param {Element} panel Section panel.
	 * @return {string|null} Section key.
	 */
	function panelKey( panel ) {
		return panel.getAttribute( "data-lazybee-panel" );
	}

	/**
	 * Makes the section names searchable.
	 *
	 * The component matches the text of an item, which does not contain the
	 * name of its section. Each item therefore receives a hidden element with
	 * the section key and the translated section label.
	 *
	 * @since 2.17.0
	 */
	function addSectionKeywords() {

		for ( var i = 0; i < panels.length; i++ ) {
			var key = panelKey( panels[ i ] );

			if ( ! key ) {
				continue;
			}

			var nav = document.querySelector( '[data-lazybee-tab="' + key + '"]' );
			var label = nav ? nav.querySelector( ".lbee-nav-item__label" ) : null;
			var words = key.replace( /[-_]+/g, " " );

			if ( label ) {
				words += " " + label.textContent;
			} else if ( nav ) {
				words += " " + nav.textContent;
			}

			var items = panels[ i ].querySelectorAll( "[data-lazybee-item]" );

			for ( var j = 0; j < items.length; j++ ) {
				var span = document.createElement( "span" );
				span.hidden = true;
				span.setAttribute( "data-lazybee-keywords", "" );
				span.textContent = words;
				items[ j ].appendChild( span );
			}
		}
	}

	addSectionKeywords();

	/**
	 * Returns the key of the section that is visible.
	 *
	 * @since 2.17.0
	 *
	 * @return {string|null} Section key.
	 */
	function openPanel() {

		for ( var i = 0; i < panels.length; i++ ) {
			if ( ! panels[ i ].hidden ) {
				return panelKey( panels[ i ] );
			}
		}

		return panels.length ? panelKey( panels[ 0 ] ) : null;
	}

	// The section the page shows when no search is running.
	var active = openPanel();

	// Whether a search term is active.
	var filtering = false;

	/**
	 * Shows every section panel.
	 *
	 * @since 2.17.0
	 */
	function showAll() {
		for ( var i = 0; i < panels.length; i++ ) {
			panels[ i ].hidden = false;
		}
	}

	/**
	 * Shows one section panel and hides the others.
	 *
	 * @since 2.17.0
	 *
	 * @param {string} key Section key.
	 */
	function showOnly( key ) {
		for ( var i = 0; i < panels.length; i++ ) {
			panels[ i ].hidden = panelKey( panels[ i ] ) !== key;
		}
	}

	/**
	 * Shows or hides the section headings.
	 *
	 * They are hidden while a term is active, when several sections are open
	 * at once.
	 *
	 * @since 2.17.0
	 *
	 * @param {boolean} show Whether to show the headings.
	 */
	function showHeaders( show ) {
		for ( var i = 0; i < headers.length; i++ ) {
			headers[ i ].hidden = ! show;
		}
	}

	/**
	 * Marks the navigation entries of sections without a match.
	 *
	 * The entries are dimmed and stay usable: a click clears the search and
	 * opens the section.
	 *
	 * @since 2.17.0
	 */
	function markNav() {
		var items = document.querySelectorAll( "[data-lazybee-tab]" );

		for ( var i = 0; i < items.length; i++ ) {
			var key = items[ i ].getAttribute( "data-lazybee-tab" );
			var panel = document.querySelector( '[data-lazybee-panel="' + key + '"]' );
			var empty = !! ( panel && panel.hidden );

			if ( empty ) {
				items[ i ].setAttribute( "data-lazybee-nomatch", "" );
			} else {
				items[ i ].removeAttribute( "data-lazybee-nomatch" );
			}
		}
	}

	/**
	 * Removes the mark from every navigation entry.
	 *
	 * @since 2.17.0
	 */
	function clearNav() {
		var items = document.querySelectorAll( "[data-lazybee-nomatch]" );

		for ( var i = 0; i < items.length; i++ ) {
			items[ i ].removeAttribute( "data-lazybee-nomatch" );
		}
	}

	// Runs after the component has filtered. With an empty term it has shown
	// every panel, so the one open section is restored.
	document.addEventListener( "lbee:search", function ( event ) {
		if ( event.detail && event.detail.term ) {
			showHeaders( false );
			markNav();
			return;
		}
		showHeaders( true );
		showOnly( active );
		clearNav();
	} );

	document.addEventListener( "DOMContentLoaded", function () {

		var input = field.querySelector( "input" );

		if ( ! input ) {
			return;
		}

		// Capture phase: the panels are opened before the component reads
		// their state.
		input.addEventListener( "input", function () {

			if ( ! input.value.trim() ) {
				filtering = false;
				return;
			}

			// The open section is read when the search starts, because the
			// hash or the stored choice may have changed it after parsing.
			if ( ! filtering ) {
				filtering = true;
				active = openPanel() || active;
			}

			showAll();
		}, true );

		// Choosing a section sets the open one and clears a running search.
		var items = document.querySelectorAll( "[data-lazybee-tab]" );

		for ( var i = 0; i < items.length; i++ ) {
			items[ i ].addEventListener( "click", function () {
				active = this.getAttribute( "data-lazybee-tab" );
				if ( input.value ) {
					input.value = "";
					input.dispatchEvent( new Event( "input", { bubbles: true } ) );
				}
			} );
		}
	} );

	// Follow the section the section switcher opens, so that clearing a
	// search does not return to an earlier one.
	document.addEventListener( "click", function ( event ) {
		var item = event.target.closest ? event.target.closest( "[data-lazybee-tab]" ) : null;
		if ( item ) {
			active = item.getAttribute( "data-lazybee-tab" );
		}
	}, true );
} )();
