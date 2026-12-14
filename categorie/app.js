document.addEventListener("DOMContentLoaded", () => {
    // 1. Marquer automatiquement le lien actif selon le nom du fichier HTML courant
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".main-nav a");

    navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        if (href === currentPage) {
            link.classList.add("active");
        } else if (currentPage === "index.html" && href === "index.html") {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    // 2. Animation d'apparition douce sur les cartes (.category-card et .car-card)
    const cards = document.querySelectorAll(".category-card, .car-card");

    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(14px)";
        card.style.transition = "opacity 0.4s ease, transform 0.4s ease, border-color 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease";

        setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, 70 * index);
    });
});