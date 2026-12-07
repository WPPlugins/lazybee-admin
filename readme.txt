=== Lazybee Admin ===
Contributors: saschaobermueller
Tags: cleanup, performance, security, administration, disable comments
Requires at least: 6.5
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.1.4
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

A tidier WordPress, one switch at a time: clear out what WordPress adds to every page and admin screen. Everything stays off until you turn it on.

== Description ==

Sooner or later every WordPress site collects the same little snippets in functions.php: remove the generator tag, stop the emoji script, close XML-RPC, switch comments off. Lazybee Admin turns each of them into a switch on one settings page, sorted the way you would go looking for it. Flip what you need, leave the rest alone, and get back to your actual work.

What you can rely on:

* **Off means off.** A switch that is off registers no hook. Install it, change nothing, and your site stays exactly as it was.
* **Your visitors won't notice it.** No CSS, no JavaScript, no cookies on the front end.
* **Nothing leaves your site.** No remote requests, no telemetry, no scheduled tasks.

= What you can switch =

* **Frontend** - generator tag, RSD link, REST and oEmbed discovery links, shortlink, resource hints, the front-end search.
* **Performance** - emojis, wp-embed, jQuery Migrate, Dashicons for guests, block library CSS, block theme CSS, global styles, classic theme styles, duotone output, separate Core block assets, admin bar CSS.
* **Content** - wptexturize and the "Wordpress" spelling correction.
* **Administration** - welcome panel, help tabs, the Command Palette.
* **Revisions & Trash** - how many revisions each content type keeps, and how long the trash holds what was deleted.
* **Comments** - comments off completely, including their feed.
* **Feeds** - all feeds off, answered with HTTP 410.
* **Security** - XML-RPC, xmlrpc.php, pingbacks, application passwords, the plugin and theme file editors.
* **Login** - uniform login errors, the language switch on the login screen.
* **Indexing** - the Core XML sitemap.

= A good start: templates =

Not sure where to begin? Two templates take the first round of decisions off your hands. "Careful" only removes output nobody misses and is safe on any site. "Strict" also clears out block CSS, global styles and jQuery Migrate. A template only fills in the form: you see what changed, adjust what you like and save when you are happy. Switches that change what your site can do, such as search, comments and feeds, are never part of a template.

= Around the settings =

* **Overview** - what is installed and how much of it you have configured.
* **Diagnostics** - a read-only look at the environment, autoloaded options, cron events and transients.
* **Import & Export** - all settings as one JSON file, handy for your next site.

== Installation ==

1. Install and activate the plugin.
2. Open Lazybee > Lazybee Admin.
3. Start with the "Careful" template, or switch on what you need section by section.
4. Save.

== Frequently Asked Questions ==

= Does it do anything right after activation? =

No. Every switch is off by default, and a switch that is off registers no hook.

= What happens when I deactivate or delete it? =

Deactivating restores WordPress' own behaviour immediately, because the plugin changes nothing permanently. Deleting it removes its settings from the database.

= Can a switch break my site? =

Some remove things a theme or another plugin may rely on, such as block CSS or jQuery Migrate. Those are marked on the settings page and are not part of the "Careful" template. Turning the switch off again undoes it.

= Does it work on multisite? =

It can be activated per site. Settings are stored per site.

== Screenshots ==

1. Templates: two starting points, so you don't have to decide on 35 switches one by one.
2. Frontend: what WordPress writes into every page head, one switch per tag.
3. Performance: the scripts and styles WordPress loads by default and many sites never use.
4. Security: XML-RPC, pingbacks, application passwords and the file editors.
5. Revisions & Trash: how many revisions each content type keeps, and how long the trash holds what was deleted.

== Privacy ==

Lazybee Admin does not collect, store or transmit personal data. It makes no requests to external servers, sets no cookies and loads nothing from third parties.

== Source code ==

One bundled library ships as a minified build. Its source:

* SimpleBar - https://github.com/Grsmto/simplebar

Everything else in the plugin is unminified. Licences of all bundled components are listed in THIRD-PARTY.txt.

== Security ==

Found a security issue? Please report it privately by email to security@lazybeehive.de rather than in the support forum, so it can be fixed before it becomes public. Reports are confirmed within a few days. How reports are handled: https://lazybeehive.de/en/security/

== Changelog ==

= 1.1.4 =

* Internal: the plugin is built on a core shared with Lazybee Admin Pro; settings, stored values and behaviour are unchanged.

= 1.1.3 =

* Performance: no database query of its own left on a front-end or admin request, and the screen labels are translated in the admin only.
* Performance: "Disable jQuery Migrate" leaves the admin alone, as its description says; "Disable Dashicons for guests" no longer drops a stylesheet that depends on Dashicons; "Disable search" skips the search query.
* Comments: with comments switched off, the comment feed answers with 410 like every other disabled feed.
* Administration: "Disable the Command Palette" says that it takes effect from WordPress 6.9.
* Uninstall: on a network the settings and the capability are removed from every site.
* Package: Select2 and other files the plugin never loaded are no longer included.

= 1.1.2 =

* Compatibility: the one-time switch of a capability flag to autoload only runs where WordPress offers it, so activation stays clean on every supported WordPress version.

= 1.1.1 =

* Performance: "Disable block library CSS" is switched off and dimmed while "Enable separate Core block assets" is on, with a short note in its row; its saved value is kept.
* Security: both XML-RPC switches share one card; "Disable XML-RPC logins" is switched off while "Block xmlrpc.php" is on.
* Interface: tables close at the card edge, a wider settings navigation on phones, a shorter note on the templates screen.

= 1.1.0 =

* Login: new switch "Admin email check for administrators only".
* Interface: readable fields on dark surfaces, larger status icons; a closed dialog no longer blocks clicks.

= 1.0.0 =

* First public release.
