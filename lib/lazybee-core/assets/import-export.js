/**
 * Import & Export screen: the "all plugins" checkbox of the scope chooser.
 *
 * The form works without this script. It adds the shortcut and the mixed
 * state, which is a DOM property that the browser clears on every click and
 * that is therefore derived again after each change.
 *
 * @package Lazybee\Core
 * @since   2.24.1
 */
( function () {
	'use strict';

	var groups = document.querySelectorAll( '[data-lazybee-scope]' );

	if ( ! groups.length ) {
		return;
	}

	Array.prototype.forEach.call( groups, function ( group ) {

		var all  = group.querySelector( '[data-lazybee-scope-all]' );
		var ones = group.querySelectorAll( '[data-lazybee-scope-one]' );

		if ( ! all || ! ones.length ) {
			return;
		}

		/**
		 * Sets the "all" checkbox from the state of the individual ones.
		 *
		 * @since 2.24.1
		 */
		function sync() {

			var checked = 0;

			Array.prototype.forEach.call( ones, function ( one ) {
				if ( one.checked ) {
					checked++;
				}
			} );

			all.checked       = checked === ones.length;
			all.indeterminate = checked > 0 && checked < ones.length;
		}

		all.addEventListener( 'change', function () {
			// The browser has applied the click already: from the mixed state a click checks the box.
			var on = all.checked;

			Array.prototype.forEach.call( ones, function ( one ) {
				one.checked = on;
			} );

			sync();
		} );

		Array.prototype.forEach.call( ones, function ( one ) {
			one.addEventListener( 'change', sync );
		} );

		sync();
	} );
}() );
