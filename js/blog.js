document.addEventListener("DOMContentLoaded", () => {

    // 1. Scroll progress bar
    const scrollBar = document.getElementById("page-scroll-indicator");
    window.addEventListener("scroll", () => {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        if (total > 0) scrollBar.style.width = `${(window.scrollY / total) * 100}%`;
    });

    // 2. Navbar scrolled state
    const navbar = document.getElementById("blog-navbar");
    window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 30);
    });

    // 3. Mobile hamburger
    const hamburger = document.getElementById("nav-menu-hamburger");
    const navLinks  = document.getElementById("main-nav-links");
    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            const expanded = hamburger.getAttribute("aria-expanded") === "true";
            hamburger.setAttribute("aria-expanded", !expanded);
            hamburger.classList.toggle("active");
            navLinks.classList.toggle("active");
        });
        document.querySelectorAll(".nav-item").forEach(item => {
            item.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navLinks.classList.remove("active");
                hamburger.setAttribute("aria-expanded", "false");
            });
        });
    }

    // 4. Heading words stagger in on load
    const words = document.querySelectorAll(".bh-word");
    setTimeout(() => {
        words.forEach(w => w.classList.add("bh-visible"));
    }, 80);

    // 5. Animated underline under heading
    const headingLine = document.getElementById("bh-heading-line");
    setTimeout(() => {
        if (headingLine) headingLine.classList.add("line-in");
    }, 800);

    // 6. Stats counter — fires when stats bar enters view
    const statsBar = document.getElementById("bh-stats-bar");
    let statsCounted = false;

    function countUp(el) {
        const target = parseInt(el.getAttribute("data-target"), 10);
        const duration = 1600;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                el.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(current).toLocaleString();
            }
        }, 16);
    }

    const statsObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsCounted) {
                statsCounted = true;
                document.querySelectorAll(".bh-stat-num").forEach(countUp);
                statsObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });
    if (statsBar) statsObs.observe(statsBar);

    // 7. Section header — bp-header animated reveal
    const bpHeader = document.getElementById("bp-header");
    const bpHeaderObs = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    if (bpHeader) bpHeaderObs.observe(bpHeader);

    // 8. Post rows stagger in on scroll
    const bpPosts = document.querySelectorAll(".bp-post");
    const postObs = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("post-in");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
    bpPosts.forEach(p => postObs.observe(p));

    // 9. Tilt on post image frames
    document.querySelectorAll(".bp-post-img-frame[data-tilt]").forEach(frame => {
        frame.addEventListener("mousemove", (e) => {
            const rect = frame.getBoundingClientRect();
            const cx = rect.left + rect.width  / 2;
            const cy = rect.top  + rect.height / 2;
            const dx = (e.clientX - cx) / (rect.width  / 2);
            const dy = (e.clientY - cy) / (rect.height / 2);
            frame.style.transform =
                `perspective(700px) rotateY(${dx * 4}deg) rotateX(${-dy * 3}deg) scale(1.02) rotate(0.4deg)`;
        });
        frame.addEventListener("mouseleave", () => { frame.style.transform = ""; });
    });

    // 10. Latest Articles section header
    const blHeader = document.getElementById("bl-header");
    const blHeaderObs = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.18 });
    if (blHeader) blHeaderObs.observe(blHeader);

    // 11. Latest article cards — stagger in
    const blCards = document.querySelectorAll(".bl-card");
    const blCardObs = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("card-in");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    blCards.forEach(c => blCardObs.observe(c));

    // 12. Latest articles CTA row
    const blCtaRow = document.getElementById("bl-cta-row");
    const blCtaObs = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    if (blCtaRow) blCtaObs.observe(blCtaRow);

    // 13. CTA card reveal
    document.querySelectorAll(".cta-card").forEach(card => {
        const cObs = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        cObs.observe(card);
    });

    // 14. Hero filter pills
    const heroFilters = document.querySelectorAll(".bh-filter");
    heroFilters.forEach(btn => {
        btn.addEventListener("click", () => {
            heroFilters.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
        });
    });

    // 15. Mouse parallax on hero bg
    const heroBg = document.querySelector(".bh-bg-img");
    document.addEventListener("mousemove", (e) => {
        if (!heroBg) return;
        const cx = window.innerWidth  / 2;
        const cy = window.innerHeight / 2;
        const dx = (e.clientX - cx) / cx;
        const dy = (e.clientY - cy) / cy;
        heroBg.style.transform = `scale(1.06) translate(${dx * -8}px, ${dy * -6}px)`;
    });

});
