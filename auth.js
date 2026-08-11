// NEXUS COMMUNICATION - LOGIN PROTECTION

(function () {

    const loggedIn =
        localStorage.getItem("nexusLoggedIn");

    const currentPage =
        window.location.pathname
            .split("/")
            .pop();

    // Login page ko protection ki zaroorat nahi
    if (currentPage === "login.html") {
        return;
    }

    // Agar login nahi hai to login page par bhej dein
    if (loggedIn !== "true") {
        window.location.href = "login.html";
    }

})();


// LOGOUT FUNCTION

function logout() {

    localStorage.removeItem("nexusLoggedIn");

    window.location.href = "login.html";
}