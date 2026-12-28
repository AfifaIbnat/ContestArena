
const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");

// Toggle sidebar on smaller screens
menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("show");
});

// Close sidebar when clicking outside
document.addEventListener("click", (event) => {
    if (
        window.innerWidth <= 850 &&
        !sidebar.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        sidebar.classList.remove("show");
    }
});

// Display current date
const dateElement = document.getElementById("current-date");

const today = new Date();

dateElement.textContent = today.toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric"
});

// Active sidebar navigation
const navItems = document.querySelectorAll(".sidebar-nav .nav-item");

navItems.forEach(item => {
    item.addEventListener("click", () => {

        navItems.forEach(nav => {
            nav.classList.remove("active");
        });

        item.classList.add("active");

        if (window.innerWidth <= 850) {
            sidebar.classList.remove("show");
        }
    });
});
