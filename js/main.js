
document.addEventListener("DOMContentLoaded", () => {

    // 01. Inicializar iconos de Lucide
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

    // 02. Menú de navegación móvil
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-menu a");

    function setMenu(open) {
        navMenu.classList.toggle("active", open);

        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute(
            "aria-label",
            open ? "Cerrar menú" : "Abrir menú"
        );

        menuToggle.innerHTML = open
            ? '<i data-lucide="x"></i>'
            : '<i data-lucide="menu"></i>';

        if (typeof lucide !== "undefined") {
            lucide.createIcons();
        }
    }

    menuToggle.addEventListener("click", () => {
        setMenu(!navMenu.classList.contains("active"));
    });

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            setMenu(false);
        });
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" &&
            navMenu.classList.contains("active")) {
            setMenu(false);
            menuToggle.focus();
        }
    });

    // 03. Animaciones al desplazarse
    const revealElements = document.querySelectorAll(`
        .section-heading,
        .about-image,
        .about-content,
        .feature-card,
        .example-card,
        .conclusion-content,
        .resource-card
    `);

    if ("IntersectionObserver" in window &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });
    }

    // 04. Resaltar la sección activa
    const sections = document.querySelectorAll("main section[id]");

    function updateActiveLink() {
        let current = "inicio";
        const offset = window.scrollY + 150;

        sections.forEach(section => {
            if (offset >= section.offsetTop) {
                current = section.id;
            }
        });

        navLinks.forEach(link => {
            const active =
                link.getAttribute("href") === `#${current}`;

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    window.addEventListener("scroll", updateActiveLink, {
        passive: true
    });

    updateActiveLink();

});
