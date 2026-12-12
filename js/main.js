
document.addEventListener("DOMContentLoaded", () => {

    // Menú de navegación móvil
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

        menuToggle.textContent = open ? "Cerrar" : "Menú";
    }

    menuToggle.addEventListener("click", () => {
        setMenu(!navMenu.classList.contains("active"));
    });

    function closeOutsideMenu(event) {
        if (navMenu.classList.contains("active") &&
            !navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
            setMenu(false);
        }
    }

    document.addEventListener("click", closeOutsideMenu);
    document.addEventListener("focusin", closeOutsideMenu);
    navMenu.addEventListener("click", event => {
        if (event.target.closest("a")) setMenu(false);
    });
    window.matchMedia("(max-width: 960px)").addEventListener("change", () => setMenu(false));

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" &&
            navMenu.classList.contains("active")) {
            setMenu(false);
            menuToggle.focus();
        }
    });

    // Animaciones al desplazarse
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
            threshold: 0.04
        });

        revealElements.forEach(element => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });
    }

    // Resaltar la sección activa
    const sections = document.querySelectorAll("main section[id]");

    function updateActiveLink() {
        let current = "inicio";
        const offset = document.querySelector(".header").getBoundingClientRect().bottom + 24;

        sections.forEach(section => {
            if (offset >= section.getBoundingClientRect().top) {
                current = section.id;
            }
        });

        if (Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight) {
            current = sections[sections.length - 1].id;
        }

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

    window.addEventListener("resize", updateActiveLink);
    updateActiveLink();

});
