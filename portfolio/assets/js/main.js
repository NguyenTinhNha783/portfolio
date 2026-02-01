// 1. Cấu hình Tailwind
tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#3b82f6",
                "background-light": "#ffffff",
                "background-dark": "#0a0a0c",
                "card-dark": "#16161a",
                "accent": "#6366f1"
            },
            fontFamily: {
                "display": ["Inter", "sans-serif"]
            }
        },
    },
}

document.addEventListener('DOMContentLoaded', () => {
    // --- KHAI BÁO BIẾN ---
    const cursor = document.getElementById('custom-cursor');
    const spotlight = document.getElementById('bg-spotlight');
    const heroImage = document.querySelector('.hero-image-container');
    const menuToggle = document.getElementById('menu-toggle');
    const menuClose = document.getElementById('menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    const speed = 0.15;

    // --- 1. XỬ LÝ CHUỘT (Chỉ chạy trên Desktop) ---
    if (!isTouchDevice) {
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            // Hiệu ứng Spotlight nền
            if (spotlight) {
                spotlight.style.background = `radial-gradient(800px circle at ${mouseX}px ${mouseY}px, rgba(59, 130, 246, 0.1), transparent 80%)`;
            }

            // Hiệu ứng Parallax 3D cho Hero
            if (heroImage) {
                const x = (window.innerWidth / 2 - mouseX) / 40;
                const y = (window.innerHeight / 2 - mouseY) / 40;
                heroImage.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg)`;
            }
        });

        function animateCursor() {
            let distX = mouseX - cursorX;
            let distY = mouseY - cursorY;
            cursorX += distX * speed;
            cursorY += distY * speed;
            if (cursor) {
                cursor.style.left = `${cursorX}px`;
                cursor.style.top = `${cursorY}px`;
            }
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Hover con trỏ
        const interactives = document.querySelectorAll('a, button, .project-card, input, textarea');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add(el.classList.contains('project-card') ? 'cursor-card' : 'cursor-active');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-active', 'cursor-card');
            });
        });
    } else {
        if (cursor) cursor.style.display = 'none';
    }

    // --- 2. MENU MOBILE ---
    const toggleMenu = (show) => {
        mobileMenu.classList.toggle('translate-x-full', !show);
        mobileMenu.classList.toggle('translate-x-0', show);
        document.body.style.overflow = show ? 'hidden' : '';
    };

    if (menuToggle) menuToggle.addEventListener('click', () => toggleMenu(true));
    if (menuClose) menuClose.addEventListener('click', () => toggleMenu(false));
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => toggleMenu(false));
    });

    // --- 3. SCROLL REVEAL ---
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // --- 4. ACTIVE NAV LINK ---
    window.addEventListener('scroll', () => {
        let current = "";
        document.querySelectorAll('section').forEach(section => {
            if (pageYOffset >= section.offsetTop - 200) current = section.getAttribute('id');
        });
        document.querySelectorAll('nav a').forEach(link => {
            link.classList.toggle('active', link.getAttribute('href').includes(current));
        });
    });
});