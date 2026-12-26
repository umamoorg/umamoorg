/* ==========================================================================
 * umamo.org — Landing page script
 *
 * Shows the download that fits the visitor's system, opens the matching
 * install notes, and runs the screenshot lightbox.
 *
 * There is no text or release information in here.  Text is in i18n/, and the
 * release version and builds are in data/release.toml.
 * ========================================================================== */
"use strict";

/* ---- Platform detection ----------------------------------------------- */

/* Returns the id of the most likely target in data/release.toml for this browser, or null when there is no desktop build to offer. */
function detectTarget(nav) {
	var ua = String(nav.userAgent || "").toLowerCase();
	var platform = String((nav.userAgentData && nav.userAgentData.platform) || nav.platform || "").toLowerCase();

	if (/android/.test(ua) || /android/.test(platform)) {
		return null;
	}

	if (/iphone|ipad|ipod/.test(ua) || /ios/.test(platform)) {
		return null;
	}

	if (/win/.test(platform) || /windows/.test(ua)) {
		return "windows-x64";
	}

	if (/mac/.test(platform) || /macintosh|mac os x/.test(ua)) {
		// iPadOS Safari reports itself as a Mac but has a touch screen.
		if (nav.maxTouchPoints > 1) {
			return null;
		}
		// Browsers hide Apple Silicon vs Intel; default to arm64, offer x64 beside it.
		return "macos-arm64";
	}

	if (/linux|x11/.test(platform) || /linux|x11/.test(ua)) {
		return /aarch64|arm64|armv8/.test(ua) ? "linux-arm64" : "linux-x64";
	}

	return null;
}

/* ---- Page wiring ------------------------------------------------------ */

function setAll(selector, fn) {
	document.querySelectorAll(selector).forEach(fn);
}

/* The page holds the download buttons for every target, and data-download says which target each belongs to.
 * "other" is for systems Umamo does not run on, and "default" is what shows without JavaScript. */
function showDownloads(targetId) {
	var choice = document.querySelector('[data-download="' + targetId + '"]') ? targetId : "other";

	setAll("[data-download]", function (n) {
		n.classList.toggle("d-none", n.getAttribute("data-download") !== choice);
	});
}

/* Opens the install notes for the visitor's OS instead of always Windows. */
function selectInstallTab(targetId) {
	if (!targetId || typeof bootstrap === "undefined") {
		return;
	}

	var tab = document.getElementById("tab-" + targetId.split("-")[0]);

	if (tab) {
		bootstrap.Tab.getOrCreateInstance(tab).show();
	}
}

var BLANK_GIF = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

function setupLightbox() {
	var modal = document.getElementById("lightbox");

	if (!modal) {
		return;
	}

	var img = modal.querySelector("img");
	var caption = modal.querySelector("[data-lightbox-caption]");

	modal.addEventListener("show.bs.modal", function (ev) {
		var trigger = ev.relatedTarget;

		if (!trigger) {
			return;
		}

		img.src = trigger.getAttribute("data-src") || "";
		img.alt = trigger.getAttribute("data-alt") || "";
		caption.textContent = trigger.getAttribute("data-caption") || "";
	});

	modal.addEventListener("hidden.bs.modal", function () {
		img.src = BLANK_GIF;
	});
}

function init() {
	var targetId = detectTarget(navigator);

	showDownloads(targetId);
	selectInstallTab(targetId);
	setupLightbox();
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", init);
} else {
	init();
}
