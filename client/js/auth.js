const API_BASE_URL = "https://numguessinggame.onrender.com/api";

const registerForm = document.querySelector("#registerForm");
const loginForm = document.querySelector("#loginForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const message = document.querySelector("#authMessage");
        const submitButton = registerForm.querySelector("button");
        submitButton.disabled = true;
        message.textContent = "Creating your account...";

        try {
            const payload = {
                name: document.querySelector("#name").value.trim(),
                email: document.querySelector("#email").value.trim(),
                password: document.querySelector("#password").value
            };
            const response = await axios.post(`${API_BASE_URL}/auth/register`, payload);
            localStorage.setItem("token", response.data.token);
            window.location.href = "index.html";
        } catch (error) {
            message.textContent = error.response?.data?.message || "Registration failed. Please try again.";
        } finally {
            submitButton.disabled = false;
        }
    });
}

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const message = document.querySelector("#authMessage");
        const submitButton = loginForm.querySelector("button");
        submitButton.disabled = true;
        message.textContent = "Logging in...";

        try {
            const payload = {
                email: document.querySelector("#email").value.trim(),
                password: document.querySelector("#password").value
            };
            const response = await axios.post(`${API_BASE_URL}/auth/login`, payload);
            localStorage.setItem("token", response.data.token);
            window.location.href = "index.html";
        } catch (error) {
            message.textContent = error.response?.data?.message || "Login failed. Please try again.";
        } finally {
            submitButton.disabled = false;
        }
    });
}
