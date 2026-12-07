/**
 * Script of the plugin's settings page.
 *
 * Switches sections and language tabs, applies setting templates and connects
 * the logo field to the media library.
 *
 * @package Lazybee\Admin
 * @since   0.5.0
 */
( function( $ ) {
	'use strict';

	$( function() {

		/*
		 * Sections.
		 *
		 * The current section is marked with aria-current="page". It is stored
		 * in localStorage as well as in the URL hash, because saving the form
		 * reloads the page without the hash.
		 */

		var TAB_STORAGE_KEY = 'lazybee-admin-active-tab';

		// Selected by data attribute, so the same code serves tabs and sidebar items.
		var $tabs   = $( '[data-lazybee-tab]' );
		var $panels = $( '.lazybee-tab-panel' );

		/**
		 * Shows one section and remembers it.
		 *
		 * @since 0.5.0
		 *
		 * @param {string} tab Section key. An unknown key is ignored.
		 */
		function activateTab( tab ) {

			if ( ! $tabs.filter( '[data-lazybee-tab="' + tab + '"]' ).length ) {
				return;
			}

			$tabs.removeAttr( 'aria-current' ).filter( '[data-lazybee-tab="' + tab + '"]' ).attr( 'aria-current', 'page' );
			$panels.attr( 'hidden', true ).filter( '[data-lazybee-panel="' + tab + '"]' ).removeAttr( 'hidden' );

			try {
				localStorage.setItem( TAB_STORAGE_KEY, tab );
			} catch ( e ) {}
		}

		$tabs.on( 'click', function( event ) {
			event.preventDefault();
			var tab = $( this ).data( 'lazybee-tab' );
			activateTab( tab );
			window.history.replaceState( null, '', '#' + tab );
		} );

		// A hash in the URL wins over the stored section, which wins over the
		// first section the server rendered as current.
		var initialTab = window.location.hash ? window.location.hash.replace( '#', '' ) : '';

		if ( ! initialTab ) {
			try {
				initialTab = localStorage.getItem( TAB_STORAGE_KEY ) || '';
			} catch ( e ) {}
		}

		if ( initialTab ) {
			activateTab( initialTab );
		}


		/*
		 * Templates.
		 *
		 * Applying a template fills the form without saving it. The template
		 * switches its own keys on and every other templatable key off, so
		 * applying one template after another gives the same result as applying
		 * the last one alone. Switches outside the templates are not touched.
		 */

		var $presets = $( '[data-lazybee-presets]' );

		if ( $presets.length ) {

			var allKeys = $presets.data( 'lazybee-preset-all' ) || {};
			var $result = $presets.find( '[data-lazybee-preset-result]' );

			$presets.on( 'click', '[data-lazybee-preset]', function () {

				var wanted = $( this ).data( 'lazybee-preset-keys' ) || {};
				var changed = 0;
				var total = 0;

				Object.keys( allKeys ).forEach( function ( group ) {
					allKeys[ group ].forEach( function ( key ) {

						var $input = $( '[name="lazybee_admin[' + group + '][' + key + ']"]' );

						if ( ! $input.length ) {
							return;
						}

						total++;

						var on = ( wanted[ group ] || [] ).indexOf( key ) !== -1;

						if ( $input.prop( 'checked' ) !== on ) {
							$input.prop( 'checked', on );
							// A native event reaches handlers bound with addEventListener,
							// which jQuery's .trigger() does not.
							$input[ 0 ].dispatchEvent( new Event( 'change', { bubbles: true } ) );
							changed++;
						}
					} );
				} );

				var strings = window.lazybeeAdminPresets || {};
				var text = changed
					? ( strings.applied || '' ).replace( '%1$s', changed ).replace( '%2$s', total )
					: ( strings.unchanged || '' );

				$result.text( text ).prop( 'hidden', false );
			} );
		}


		/*
		 * Maintenance page: output mode.
		 *
		 * The mode applies to every language. Its value is submitted by a hidden
		 * input, because the buttons have no name and submit nothing.
		 */

		var $modeValue   = $( '[data-lazybee-mode-value]' );
		var $modeButtons = $( '[data-lazybee-mode]' );

		/**
		 * Selects an output mode and shows its pane in every language panel.
		 *
		 * @since 0.14.0
		 *
		 * @param {string} mode Output mode as named by the buttons' data attribute.
		 */
		function setOutputMode( mode ) {

			$modeValue.val( mode );

			$modeButtons.each( function () {
				var active = this.getAttribute( 'data-lazybee-mode' ) === mode;
				$( this ).attr( 'aria-pressed', active ? 'true' : 'false' )
					.toggleClass( 'lbee-button--secondary', ! active );
			} );

			// The panes of every language are switched, not only those of the open one.
			$( '[data-lazybee-pane]' ).each( function () {
				this.hidden = this.getAttribute( 'data-lazybee-pane' ) !== mode;
			} );
		}

		$modeButtons.on( 'click', function () {
			setOutputMode( this.getAttribute( 'data-lazybee-mode' ) );
		} );

		/*
		 * Maintenance page: logo.
		 *
		 * The Media Field component fires the cancelable event
		 * `lbee:media-field-open` when its frame or button is used. Cancelling it
		 * hands the choice to this script, which opens the WordPress media
		 * library. The attachment ID is stored; the preview shows the medium
		 * size of the image.
		 */

		( function () {

			var frames = new WeakMap();

			document.addEventListener( 'lbee:media-field-open', function ( event ) {

				var root = event.detail && event.detail.root;

				if ( ! root || ! window.wp || ! window.wp.media ) {
					return;
				}

				event.preventDefault();

				var frame = frames.get( root );

				if ( ! frame ) {

					frame = window.wp.media( {
						library: { type: 'image' },
						multiple: false
					} );

					frame.on( 'select', function () {

						var attachment = frame.state().get( 'selection' ).first();

						if ( ! attachment ) {
							return;
						}

						var a = attachment.toJSON();

						window.lazybee.mediaField.setValue( root, {
							value: a.id,
							name: a.filename || a.title || '',
							type: a.mime || '',
							size: a.filesizeInBytes || null,
							width: a.width || null,
							height: a.height || null,
							url: ( a.sizes && a.sizes.medium ? a.sizes.medium.url : a.url ) || ''
						} );
					} );

					frames.set( root, frame );
				}

				frame.open();
			} );
		} )();

		/*
		 * Maintenance page: language tabs.
		 *
		 * The panels of every language stay in the document and are only
		 * hidden, so that saving submits the fields of all languages.
		 */

		var $langTabs = $( '[data-lazybee-lang-tab]' );

		// Each output mode has its own row of tabs. The selection is set by
		// language on all of them, so both rows stay in step.
		if ( $langTabs.length ) {
			$langTabs.on( 'click', function() {
				var lang = String( $( this ).data( 'lazybee-lang-tab' ) );

				$langTabs.each( function() {
					this.setAttribute( 'aria-selected', String( this.getAttribute( 'data-lazybee-lang-tab' ) === lang ) );
				} );

				$( '[data-lazybee-lang-panel]' ).attr( 'hidden', true )
					.filter( '[data-lazybee-lang-panel="' + lang + '"]' ).removeAttr( 'hidden' );
			} );
		}

		/*
		 * Include switches (llms.txt).
		 *
		 * The switches read "include", while the stored value is a list of
		 * exclusions. An unchecked checkbox submits nothing, so a hidden field
		 * beside each switch submits the value: it is empty while the switch is
		 * on and holds the object's key while the switch is off.
		 */
		$( document ).on( 'change', '[data-lazybee-include]', function() {
			var $switch = $( this );
			var key = $switch.val();
			var $hidden = $switch.closest( 'td' ).find( '[data-lazybee-exclude="' + key + '"]' );

			$hidden.val( $switch.prop( 'checked' ) ? '' : key );
		} );

		/*
		 * Preview links (XML sitemap, llms.txt).
		 *
		 * The link opens the saved file, so it is only shown while its switch
		 * still stands where the saved settings serve the file.
		 */
		$( '[data-lazybee-preview-switch]' ).each( function() {
			var $footer = $( this );
			var $switch = $( '#' + $footer.attr( 'data-lazybee-preview-switch' ) );
			var shownWhenOn = $footer.attr( 'data-lazybee-preview-when' ) === 'on';

			$switch.on( 'change', function() {
				$footer.prop( 'hidden', $switch.prop( 'checked' ) !== shownWhenOn );
			} );
		} );

		/*
		 * Exclude switches (XML sitemap lists).
		 *
		 * On removes the object from the sitemap. The hidden field beside the
		 * switch submits its key while the switch is on, so the value is sent
		 * even while the switch is disabled with the whole sitemap.
		 */
		$( document ).on( 'change', '[data-lazybee-exclude-switch]', function() {
			var $switch = $( this );
			var key = $switch.val();
			var $hidden = $switch.closest( 'td' ).find( '[data-lazybee-exclude="' + key + '"]' );

			$hidden.val( $switch.prop( 'checked' ) ? key : '' );
		} );

		/*
		 * Maintenance page: the preview link follows the open language.
		 *
		 * The server renders one preview link per language. Only the link of
		 * the open language is shown.
		 */

		( function () {

			var links = document.querySelectorAll( '[data-lazybee-preview]' );

			if ( links.length < 2 ) {
				return;
			}

			$( document ).on( 'click', '[data-lazybee-lang-tab]', function () {

				var lang = String( this.getAttribute( 'data-lazybee-lang-tab' ) );

				Array.prototype.forEach.call( links, function ( link ) {
					link.hidden = link.getAttribute( 'data-lazybee-preview' ) !== lang;
				} );
			} );
		} )();

	} );

} )( jQuery );
