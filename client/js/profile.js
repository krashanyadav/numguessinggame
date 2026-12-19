const PROFILE_API_URL = "https://numguessinggame.onrender.com/api";
const profileToken = localStorage.getItem("token");

if (!profileToken) {
    window.location.href = "login.html";
} else {
    loadProfile();
}

const profileForm = document.querySelector("#profileForm");
const profileMessage = document.querySelector("#profileMessage");

async function loadProfile() {
    try {
        const response = await axios.get(`${PROFILE_API_URL}/user/profile`, {
            headers: { Authorization: `Bearer ${profileToken}` }
        });
        document.querySelector("#name").value = response.data.user.name;
        document.querySelector("#email").value = response.data.user.email;
    } catch (error) {
        localStorage.removeItem("token");
        window.location.href = "login.html";
    }
}

profileForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const currentPassword = document.querySelector("#currentPassword").value;
    const password = document.querySelector("#password").value;

    profileMessage.textContent = "Saving changes...";
    profileMessage.style.color = "#c4b5fd";

    try {
        const response = await axios.put(`${PROFILE_API_URL}/user/profile`, {
            name,
            email,
            currentPassword,
            password
        }, {
            headers: { Authorization: `Bearer ${profileToken}` }
        });

        profileMessage.textContent = response.data.message;
        profileMessage.style.color = "#4ade80";
        document.querySelector("#currentPassword").value = "";
        document.querySelector("#password").value = "";
    } catch (error) {
        profileMessage.textContent = error.response?.data?.message || "Profile update failed.";
        profileMessage.style.color = "#f87171";
    }
});
