/**
 * @file Simple promised based way to await for the DOM content to be loaded.
 *
 * @since March 2026
 */

const domReady = new Promise((resolve) => {
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => resolve(), { once: true });
    }
    else {
        resolve();
    }
});

export default domReady;