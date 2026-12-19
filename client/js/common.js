// Shared client configuration and authentication helpers.
const API_BASE_URL = "https://numguessinggame.onrender.com/api";

function getToken() {
    return localStorage.getItem("token");
}

function authConfig() {
    return {
        headers: {
            Authorization: `Bearer ${getToken()}`
        }
    };
}

function requireLogin() {
    if (!getToken()) {
        window.location.href = "login.html";
        return false;
    }
    return true;
}
