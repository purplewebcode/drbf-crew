
/* =========================================================
   D.R.B.F CREW — SCRIPT PRINCIPAL
   Menu, animações, cursor, galeria e workshops
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. HEADER — EFEITO AO ROLAR A PÁGINA
    ===================================================== */

    const header = document.querySelector(".header");

    function updateHeader() {
        if (!header) return;

        header.classList.toggle("scrolled", window.scrollY > 50);
    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    /* =====================================================
       2. MENU MOBILE
    ===================================================== */

    const menuButton = document.querySelector(".menu-button");
    const mobileMenu = document.querySelector(".mobile-menu");

    if (menuButton && mobileMenu) {

        function closeMobileMenu() {
            menuButton.classList.remove("active");
            mobileMenu.classList.remove("active");

            menuButton.setAttribute("aria-expanded", "false");
            mobileMenu.setAttribute("aria-hidden", "true");
        }

        menuButton.addEventListener("click", () => {

            const isOpen = mobileMenu.classList.toggle("active");

            menuButton.classList.toggle("active", isOpen);

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            mobileMenu.setAttribute(
                "aria-hidden",
                String(!isOpen)
            );

        });

        mobileMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMobileMenu);

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMobileMenu();
            }

        });

    }


    /* =====================================================
       3. CUSTOM CURSOR
    ===================================================== */

    const cursor = document.querySelector(".cursor");
    const follower = document.querySelector(".cursor-follower");

    const hasFinePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (cursor && follower && hasFinePointer) {

        let mouseX = 0;
        let mouseY = 0;

        let followerX = 0;
        let followerY = 0;

        document.addEventListener("mousemove", event => {

            mouseX = event.clientX;
            mouseY = event.clientY;

            cursor.style.left = `${mouseX}px`;
            cursor.style.top = `${mouseY}px`;

        });

        function animateCursor() {

            followerX += (mouseX - followerX) * 0.12;
            followerY += (mouseY - followerY) * 0.12;

            follower.style.left = `${followerX}px`;
            follower.style.top = `${followerY}px`;

            requestAnimationFrame(animateCursor);

        }

        animateCursor();


        /* Efeito ao passar sobre elementos clicáveis */

        const interactiveElements = document.querySelectorAll(
            "a, button, .member-card, .gallery-item"
        );

        interactiveElements.forEach(element => {

            element.addEventListener("mouseenter", () => {

                follower.style.width = "55px";
                follower.style.height = "55px";

            });

            element.addEventListener("mouseleave", () => {

                follower.style.width = "35px";
                follower.style.height = "35px";

            });

        });

    }


    /* =====================================================
       4. SCROLL REVEAL — ELEMENTOS APARECEM AO ROLAR
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".section, .styles-section, .quote-section, " +
        ".instagram-section, .contact-section, " +
        ".workshops-section"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    /* =====================================================
       5. PARALLAX — MOVIMENTO DO FUNDO DO HERO
    ===================================================== */

    const heroBackground = document.querySelector(".hero-background");

    if (heroBackground && hasFinePointer) {

        let ticking = false;

        window.addEventListener("scroll", () => {

            if (ticking) return;

            ticking = true;

            requestAnimationFrame(() => {

                const scrollPosition = window.scrollY;

                if (scrollPosition < window.innerHeight) {

                    heroBackground.style.transform =
                        `translate3d(0, ${scrollPosition * 0.25}px, 0)`;

                }

                ticking = false;

            });

        }, { passive: true });

    }


    /* =====================================================
       6. GALERIA — EFEITO HOVER
    ===================================================== */

    const galleryItems = document.querySelectorAll(".gallery-item");

    galleryItems.forEach(item => {

        const image = item.querySelector("img");

        if (!image) return;

        item.addEventListener("mouseenter", () => {

            image.style.transform = "scale(1.05)";

        });

        item.addEventListener("mouseleave", () => {

            image.style.transform = "scale(1)";

        });

    });


    /* =====================================================
       7. CARROSSEL DE WORKSHOPS
       Suporta quantos workshops forem adicionados.
    ===================================================== */

    const carousel = document.querySelector(".workshops-carousel");

    if (carousel) {

        const viewport = carousel.querySelector(
            ".workshops-viewport"
        );

        const track = carousel.querySelector(
            ".workshops-track"
        );

        const prev = carousel.querySelector(
            ".workshop-prev"
        );

        const next = carousel.querySelector(
            ".workshop-next"
        );

        const currentLabel = carousel.querySelector(
            ".workshop-current"
        );

        const totalLabel = carousel.querySelector(
            ".workshop-total"
        );

        if (viewport && track && prev && next) {

            const cards = Array.from(
                track.querySelectorAll(".workshop-card")
            );

            let current = 0;

            function updateCarousel() {

                if (!cards.length) return;

                const cardWidth = viewport.clientWidth;

                track.style.transform =
                    `translate3d(-${current * cardWidth}px, 0, 0)`;

                if (currentLabel) {

                    currentLabel.textContent =
                        String(current + 1).padStart(2, "0");

                }

                if (totalLabel) {

                    totalLabel.textContent =
                        String(cards.length).padStart(2, "0");

                }

                prev.disabled = current === 0;

                next.disabled = current === cards.length - 1;

            }


            /* Botão anterior */

            prev.addEventListener("click", () => {

                if (current > 0) {

                    current--;

                    updateCarousel();

                }

            });


            /* Botão próximo */

            next.addEventListener("click", () => {

                if (current < cards.length - 1) {

                    current++;

                    updateCarousel();

                }

            });


            /* Atualiza quando a tela muda de tamanho */

            window.addEventListener("resize", updateCarousel);


            /* Inicialização */

            updateCarousel();

        }

    }


    /* =====================================================
       8. ÂNCORAS — ROLAGEM SUAVE
    ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    /* =====================================================
       9. ACESSIBILIDADE — REDUÇÃO DE MOVIMENTO
    ===================================================== */

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {

        document.documentElement.style.scrollBehavior = "auto";

    }


    console.log("D.R.B.F CREW — Script carregado com sucesso!");

});
