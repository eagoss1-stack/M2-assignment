
const themeButton = document.getElementById("theme-toggle");

function updateTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);

    if (themeButton) {
        themeButton.textContent = isDark ? "Light Mode" : "Dark Mode";
        themeButton.setAttribute("aria-pressed", String(isDark));
    }
}

const savedTheme = localStorage.getItem("theme");
updateTheme(savedTheme === "dark");

if (themeButton) {
    themeButton.addEventListener("click", function () {
        const isDark = !document.body.classList.contains("dark-mode");

        updateTheme(isDark);

        localStorage.setItem(
            "theme",
            isDark ? "dark" : "light"
        );
    });
}

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}
