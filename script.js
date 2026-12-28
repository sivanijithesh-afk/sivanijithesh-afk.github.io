const PROJECT_DETAILS = {
    foodie: {
        title: "Foodie Express",
        category: "Full-Stack Web App • 2026",
        image: "assets/foodie-express.jpg",
        summary:
            "A complete full-stack food ordering web application built with Flask, Jinja2, and dual MySQL/SQLite persistence. Deployed live on Render with automatic schema initialization and Gunicorn WSGI serving.",
        highlights: [
            "Menu search, category filters, Veg-only toggle, and REST API (/api/menu).",
            "AJAX add-to-cart with live header badge, free delivery threshold, and toast alerts.",
            "UPI QR code & Cash on Delivery checkout with PRG confirmation receipt.",
            "Live 4-stage order tracking with 15-second auto-refresh via /api/order_status.",
            "Password-protected Admin Dashboard to manage orders, verify UPI payments, and edit menu items.",
            "Graceful SQLite fallback when MySQL credentials aren't configured or reachable."
        ],
        tags: ["Python", "Flask", "MySQL", "SQLite", "HTML/CSS/JS", "Gunicorn", "Render"],
        links: [
            { label: "Live Demo ↗", href: "https://foodie-express-aj2n.onrender.com", primary: true },
            { label: "GitHub Repo", href: "https://github.com/sivanijithesh-afk/foodie-express", primary: false }
        ]
    },
    eventify: {
        title: "Eventify Celebrations",
        category: "Web Design & Branding • 2026",
        image: "assets/eventify.jpg",
        summary:
            "A professional celebrations and event planning web showcase designed around cohesive brand imagery, warm visual styling, and clear customer touchpoints.",
        highlights: [
            "Custom Eventify brand logo and event photography curation.",
            "Clear page hierarchy presenting celebration themes and service offerings.",
            "Published and accessible publicly via Google Sites."
        ],
        tags: ["Google Sites", "Brand Identity", "Visual Design", "Content Structuring"],
        links: [
            { label: "Visit Live Site ↗", href: "https://sites.google.com/view/eventify-celebrations/home", primary: true }
        ]
    },
    kerala: {
        title: "Explore Kerala",
        category: "Frontend Development • 2026",
        image: "assets/explore-kerala.jpg",
        summary:
            "A multi-page static travel guide highlighting eight popular destinations across Kerala, complete with structured destination pages and local photo galleries.",
        highlights: [
            "Dedicated destination pages for Munnar, Alleppey, Kochi, Wayanad, Varkala, Thekkady, Kumarakom, and Athirappilly.",
            "Consistent shared CSS stylesheet and responsive multi-card gallery layout.",
            "Fast-loading static HTML with locally organized destination image assets."
        ],
        tags: ["HTML5", "CSS3", "Responsive Design", "Multi-Page Navigation"],
        links: []
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;
    const themeToggle = document.getElementById("themeToggle");
    const menuToggle = document.getElementById("menuToggle");
    const siteNav = document.getElementById("siteNav");
    const toast = document.getElementById("toast");

    // Theme persistence
    const savedTheme = localStorage.getItem("sj-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
        root.setAttribute("data-theme", savedTheme);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        root.setAttribute("data-theme", "dark");
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
            root.setAttribute("data-theme", next);
            localStorage.setItem("sj-theme", next);
        });
    }

    // Mobile navigation
    if (menuToggle && siteNav) {
        menuToggle.addEventListener("click", () => {
            const open = siteNav.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(open));
        });
        siteNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                siteNav.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // Toast helper
    let toastTimer;
    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
    }

    // Copy email buttons
    document.querySelectorAll("[data-copy-email]").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const email = btn.getAttribute("data-copy-email");
            try {
                await navigator.clipboard.writeText(email);
                showToast(`Copied ${email}`);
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

    document.querySelectorAll(".project-detail-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const data = PROJECT_DETAILS[btn.dataset.project];
            if (!data || !modal) return;

            modalImage.src = data.image;
            modalImage.alt = data.title;
            modalCategory.textContent = data.category;
            modalTitle.textContent = data.title;
            modalSummary.textContent = data.summary;

            modalHighlights.innerHTML = "";
            data.highlights.forEach((item) => {
                const li = document.createElement("li");
                li.textContent = item;
                modalHighlights.appendChild(li);
            });

            modalTags.innerHTML = "";
            data.tags.forEach((tag) => {
                const span = document.createElement("span");
                span.textContent = tag;
                modalTags.appendChild(span);
            });

            modalLinks.innerHTML = "";
            data.links.forEach((l) => {
                const a = document.createElement("a");
                a.href = l.href;
                a.target = "_blank";
                a.rel = "noopener noreferrer";
                a.className = l.primary ? "btn btn-primary btn-sm" : "btn btn-outline btn-sm";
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

    // Contact form (safe mailto compose)
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("senderName").value.trim();
            const email = document.getElementById("senderEmail").value.trim();
            const message = document.getElementById("senderMessage").value.trim();

            if (!name || !email || !message) {
                showToast("Please complete all fields.");
                return;
            }

            const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
            const body = encodeURIComponent(`Hi Shivani,\n\n${message}\n\nBest,\n${name} (${email})`);
            window.location.href = `mailto:sivanijithesh@gmail.com?subject=${subject}&body=${body}`;
            showToast("Opening your email client...");
            contactForm.reset();
        });
    }

    // Active nav scroll spy
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".site-nav .nav-link");
    const spyObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute("id");
                    navLinks.forEach((a) => {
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
            { threshold: 0.12 }
        );
        reveals.forEach((el) => revealObserver.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add("visible"));
    }
});
