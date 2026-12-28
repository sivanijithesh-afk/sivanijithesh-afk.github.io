const PROJECT_DETAILS = {
    foodie: {
        title: "Foodie Express",
        category: "FULL-STACK WEB APPLICATION · 2026",
        image: "assets/foodie-express.jpg",
        summary:
            "A complete full-stack food ordering web application built with Python, Flask, Jinja2, and dual MySQL/SQLite persistence. Deployed live on Render with automatic schema initialization and Gunicorn WSGI serving.",
        highlights: [
            "Menu search, category filters, Veg-only toggle, and REST API (/api/menu).",
            "AJAX add-to-cart with live header count, free delivery threshold, and toast alerts.",
            "UPI QR code & Cash on Delivery checkout with PRG order confirmation receipt.",
            "Live 4-stage order tracking with 15-second auto-refresh via /api/order_status.",
            "Password-protected Admin Dashboard to manage orders, verify UPI payments, and edit menu items.",
            "Automatic SQLite fallback when MySQL credentials are unavailable."
        ],
        stack: "Python · Flask · MySQL · SQLite · HTML/CSS/JS · Gunicorn · Render",
        links: [
            { label: "LIVE DEMO ↗", href: "https://foodie-express-aj2n.onrender.com", primary: true },
            { label: "GITHUB REPO", href: "https://github.com/sivanijithesh-afk/foodie-express", primary: false }
        ]
    },
    eventify: {
        title: "Eventify Celebrations",
        category: "WEB DESIGN & BRANDING · 2026",
        image: "assets/eventify.jpg",
        summary:
            "A polished celebrations and event planning showcase website designed with cohesive visual identity, custom logo artwork, and clear customer-facing service sections.",
        highlights: [
            "Cohesive luxury gold-and-cream Eventify brand identity and logo.",
            "Curated celebration photography showcasing birthday and gala setups.",
            "Published publicly on Google Sites for easy sharing."
        ],
        stack: "Google Sites · Brand Identity · Visual Design",
        links: [
            { label: "VISIT LIVE SITE ↗", href: "https://sites.google.com/view/eventify-celebrations/home", primary: true }
        ]
    },
    kerala: {
        title: "Explore Kerala",
        category: "FRONTEND DEVELOPMENT · 2026",
        image: "assets/explore-kerala.jpg",
        summary:
            "A multi-page static tourism guide covering eight destinations across Kerala, complete with structured destination pages and locally organized photo galleries.",
        highlights: [
            "Dedicated pages for Munnar, Alleppey, Kochi, Wayanad, Varkala, Thekkady, Kumarakom, and Athirappilly.",
            "Shared CSS design system and responsive destination cards.",
            "Published as an open-source repository on GitHub."
        ],
        stack: "HTML5 · CSS3 · Responsive Design · Multi-Page Navigation",
        links: [
            { label: "VIEW ON GITHUB ↗", href: "https://github.com/sivanijithesh-afk/explore-kerala", primary: true }
        ]
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // Auto-update footer year
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Mobile navigation menu
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinksList = document.querySelector(".nav-links");
    if (menuToggle && navLinksList) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinksList.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.textContent = isOpen ? "×" : "☰";
        });

        navLinksList.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinksList.classList.remove("open");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // Toast feedback
    const toast = document.getElementById("toast");
    let toastTimer;
    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
    }

    // Copy email button
    document.querySelectorAll("[data-copy-email]").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const email = btn.getAttribute("data-copy-email");
            try {
                await navigator.clipboard.writeText(email);
                showToast("COPIED: " + email);
            } catch {
                showToast(email);
            }
        });
    });

    // Project category filtering
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.filter;
            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            projectCards.forEach((card) => {
                const match = filter === "all" || card.dataset.category === filter;
                card.classList.toggle("hidden", !match);
            });
        });
    });

    // Project detail modal
    const modal = document.getElementById("projectModal");
    const modalClose = document.getElementById("modalClose");
    const modalImage = document.getElementById("modalImage");
    const modalCategory = document.getElementById("modalCategory");
    const modalTitle = document.getElementById("modalTitle");
    const modalSummary = document.getElementById("modalSummary");
    const modalHighlights = document.getElementById("modalHighlights");
    const modalTags = document.getElementById("modalTags");
    const modalLinks = document.getElementById("modalLinks");

    function closeModal() {
        if (modal) modal.hidden = true;
        document.body.style.overflow = "";
    }

    document.querySelectorAll(".detail-link").forEach((btn) => {
        btn.addEventListener("click", () => {
            const data = PROJECT_DETAILS[btn.dataset.project];
            if (!data || !modal) return;

            modalImage.src = data.image;
            modalImage.alt = data.title;
            modalCategory.textContent = data.category;
            modalTitle.textContent = data.title;
            modalSummary.textContent = data.summary;

            modalHighlights.innerHTML = "";
            data.highlights.forEach((h) => {
                const li = document.createElement("li");
                li.textContent = h;
                modalHighlights.appendChild(li);
            });

            modalTags.textContent = data.stack;

            modalLinks.innerHTML = "";
            data.links.forEach((l) => {
                const a = document.createElement("a");
                a.href = l.href;
                a.target = "_blank";
                a.rel = "noopener noreferrer";
                a.className = l.primary ? "primary-btn small" : "outline-btn small";
                a.textContent = l.label;
                modalLinks.appendChild(a);
            });

            modal.hidden = false;
            document.body.style.overflow = "hidden";
        });
    });

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeModal();
        });
    }
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal && !modal.hidden) closeModal();
    });

    // Contact form (mailto compose)
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("senderName").value.trim();
            const email = document.getElementById("senderEmail").value.trim();
            const message = document.getElementById("senderMessage").value.trim();

            if (!name || !email || !message) {
                showToast("PLEASE COMPLETE ALL FIELDS");
                return;
            }

            const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
            const body = encodeURIComponent(`Hi Shivani,\n\n${message}\n\nBest,\n${name} (${email})`);
            window.location.href = `mailto:sivanijithesh@gmail.com?subject=${subject}&body=${body}`;
            showToast("OPENING EMAIL APP...");
            contactForm.reset();
        });
    }

    // Active navigation scroll spy
    const sections = document.querySelectorAll("main section[id]");
    const navItems = document.querySelectorAll(".nav-links a");
    const spyObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute("id");
                    navItems.forEach((a) => {
                        a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
                    });
                }
            });
        },
        { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => spyObserver.observe(s));

    // Scroll reveal
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );
        reveals.forEach((el) => revealObserver.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add("visible"));
    }
});
