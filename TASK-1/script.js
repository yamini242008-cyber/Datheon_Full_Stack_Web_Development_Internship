// Automatic Copyright Year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Project Details Popup
const projectButtons = document.querySelectorAll(".project-btn");
const modal = document.getElementById("project-modal");

projectButtons.forEach((button) => {
    button.addEventListener("click", () => {
        if (!modal) return;

        const title = button.dataset.title;
        const description = button.dataset.description;

       const modalTitle = document.getElementById("modal-title");
        const modalDescription = document.getElementById("modal-description");

        if (modalTitle) modalTitle.textContent = title;
        if (modalDescription) modalDescription.textContent = description;

        modal.classList.add("active");
    });
});

// Close Project Popup
const closeButton = document.querySelector(".modal-close");

if (closeButton && modal) {
    closeButton.addEventListener("click", () => {
        modal.classList.remove("active");
    });
}

if (modal) {
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.classList.remove("active");
        }
    });
}
// Mobile Navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}