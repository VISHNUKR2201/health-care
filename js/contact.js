document.addEventListener("DOMContentLoaded", () => {
    // 1. Scroll Progress Indicator Bar
    const scrollProgress = document.getElementById("page-scroll-indicator");
    window.addEventListener("scroll", () => {
        const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalScrollHeight > 0) {
            const percentage = (window.scrollY / totalScrollHeight) * 100;
            scrollProgress.style.width = `${percentage}%`;
        }
    });

    // 2. Mobile Menu Toggle Action
    const hamburger = document.getElementById("nav-menu-hamburger");
    const navLinks = document.getElementById("main-nav-links");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            const expanded = hamburger.getAttribute("aria-expanded") === "true";
            hamburger.setAttribute("aria-expanded", !expanded);
            hamburger.classList.toggle("active");
            navLinks.classList.toggle("active");
        });

        // Close mobile drawer when a link is clicked
        const navItems = document.querySelectorAll(".nav-item");
        navItems.forEach(item => {
            item.addEventListener("click", () => {
                navItems.forEach(nav => nav.classList.remove("active"));
                item.classList.add("active");
                
                hamburger.classList.remove("active");
                navLinks.classList.remove("active");
                hamburger.setAttribute("aria-expanded", "false");
            });
        });
    }

    // 3. Load Entry Animations (Only for elements in initial viewport)
    const navbar = document.getElementById("navbar-pill-element");
    const heroCard = document.querySelector(".contact-hero-content");

    setTimeout(() => {
        if (navbar) navbar.parentElement.classList.add("active");
        if (heroCard) {
            heroCard.style.opacity = "1";
            heroCard.style.transform = "translateY(0)";
        }
    }, 150);

    // 4. Mouse-Movement Parallax Effect on Hero Background Image
    const parallaxBg = document.querySelector(".contact-hero-bg");
    if (parallaxBg) {
        window.addEventListener("mousemove", (e) => {
            const mouseX = e.clientX - window.innerWidth / 2;
            const mouseY = e.clientY - window.innerHeight / 2;
            const speed = 0.012; // Subtle translation
            const xOffset = mouseX * speed;
            const yOffset = mouseY * speed;
            parallaxBg.style.transform = `scale(1.05) translate(${xOffset}px, ${yOffset}px)`;
        });
    }

    // 5. 3D Hover Tilt Animation for Form Card, Info Cards, and Hero Card
    const tiltElements = [];
    
    const heroCardEl = document.querySelector(".contact-hero-content");
    if (heroCardEl) tiltElements.push({ el: heroCardEl, maxRotation: 3 });

    const formCard = document.querySelector(".contact-form-card");
    if (formCard) tiltElements.push({ el: formCard, maxRotation: 2.5 });

    const infoCards = document.querySelectorAll(".info-card");
    infoCards.forEach(card => {
        tiltElements.push({ el: card, maxRotation: 4 });
    });

    tiltElements.forEach(item => {
        const element = item.el;
        if (!element) return;

        element.addEventListener("mousemove", (e) => {
            const rect = element.getBoundingClientRect();
            const width = rect.width;
            const height = rect.height;
            
            // Get mouse position relative to element center
            const mouseX = e.clientX - rect.left - width / 2;
            const mouseY = e.clientY - rect.top - height / 2;
            
            // Calculate tilt angle based on mouse distance from center
            const rotateX = -(mouseY / (height / 2)) * item.maxRotation;
            const rotateY = (mouseX / (width / 2)) * item.maxRotation;
            
            // Apply style with perspective
            element.style.transition = "transform 0.1s ease-out";
            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
        });

        element.addEventListener("mouseleave", () => {
            // Smoothly reset rotation on mouse leave
            element.style.transition = "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
            element.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
        });
    });

    // 6. Intersection Observer for Scroll Reveals
    const scrollRevealItems = document.querySelectorAll(".reveal-fade-up, .reveal-fade-right, .reveal-fade-left, .reveal-scroll-up");
    
    const scrollRevealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px"
    });

    scrollRevealItems.forEach(item => {
        scrollRevealObserver.observe(item);
    });

    // 7. Form Submission → redirect to 404.html after brief animation
    const contactForm = document.getElementById("stackly-contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name    = document.getElementById("input-name").value.trim();
            const email   = document.getElementById("input-email").value.trim();
            const phone   = document.getElementById("input-phone").value.trim();
            const message = document.getElementById("input-message").value.trim();

            if (!name || !email || !phone || !message) {
                alert("Please fill in all the required fields.");
                return;
            }

            // Validate phone: numbers only, 7–15 digits
            if (!/^[0-9]{7,15}$/.test(phone)) {
                alert("Please enter a valid phone number (7–15 digits, numbers only).");
                return;
            }

            // Show sending animation on button
            const submitBtn = contactForm.querySelector(".btn-form-submit");
            submitBtn.innerHTML = `<span>Sending...</span> <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:18px;height:18px;animation:spin 1s linear infinite"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" style="opacity:0.25;"></circle><path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>`;
            submitBtn.style.pointerEvents = "none";
            submitBtn.style.opacity = "0.8";

            // After 1.2s redirect to 404.html
            setTimeout(() => {
                window.location.href = "404.html";
            }, 1200);
        });
    }
});
