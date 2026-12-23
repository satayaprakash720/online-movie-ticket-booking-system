/* Cinema — static-site auth-aware header, footer and logout */
(function () {
    "use strict";

    var user = null;
    try {
        user = JSON.parse(sessionStorage.getItem("currentUser") || "null");
    } catch (e) {
        user = null;
    }

    var loggedIn = sessionStorage.getItem("isLoggedIn") === "true"
        && user !== null
        && typeof user === "object"
        && typeof user.email === "string"
        && user.email.trim() !== "";

    /* Swap every guest-only / user-only block (header buttons, nav link, footer links). */
    document.querySelectorAll('[data-auth="guest"]').forEach(function (el) {
        el.hidden = loggedIn;
    });
    document.querySelectorAll('[data-auth="user"]').forEach(function (el) {
        el.hidden = !loggedIn;
    });

    if (loggedIn) {
        var name = String(user.name || "User").trim() || "User";
        var email = String(user.email || "").trim();
        var parts = name.split(/\s+/);
        var initials = parts.length >= 2
            ? (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
            : name.slice(0, 2).toUpperCase();

        [
            ["userAvatar", initials],
            ["userName", name],
            ["userMenuName", name],
            ["userMenuEmail", email],
            ["profileAvatar", initials],
            ["profileName", name],
            ["profileEmail", email]
        ].forEach(function (pair) {
            var el = document.getElementById(pair[0]);
            if (el) {
                el.textContent = pair[1];
            }
        });
    }

    var logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            sessionStorage.removeItem("isLoggedIn");
            sessionStorage.removeItem("currentUser");
            window.location.href = "index.html";
        });
    }
})();
