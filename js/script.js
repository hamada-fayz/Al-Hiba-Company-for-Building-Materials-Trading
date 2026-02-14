document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Initialize AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 80,
        easing: 'ease-out-quart'
    });

    // 2. Parallax Effect for Hero Image (تحرك الخلفية مع الماوس)
    const heroSection = document.getElementById('home');
    const parallaxImg = document.querySelector('.parallax-img');
    
    heroSection.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth - e.pageX * 2) / 90;
        const y = (window.innerHeight - e.pageY * 2) / 90;
        parallaxImg.style.transform = `scale(1.1) translate(${x}px, ${y}px)`;
    });

    // 3. Scroll Progress Bar (شريط التقدم البرتقالي بالأعلى)
    const progressBar = document.getElementById('progress-bar');
    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = scrolled + "%";
        
        // Navbar styling on scroll
        const navbar = document.getElementById('navbar');
        if (scrollTop > 50) {
            navbar.classList.add('py-2');
            navbar.classList.remove('py-4');
        } else {
            navbar.classList.add('py-4');
            navbar.classList.remove('py-2');
        }
    });

    // 4. Product Drawers Logic (القوائم الجانبية للمنتجات)
    const overlay = document.getElementById('drawer-overlay');
    const drawers = document.querySelectorAll('.product-drawer');

    window.openDrawer = function(drawerId) {
        // Close any open drawer first
        closeAllDrawers();
        
        const drawer = document.getElementById(drawerId);
        if (drawer) {
            overlay.classList.remove('hidden');
            // Slight delay to allow display:block to apply before transform
            setTimeout(() => {
                drawer.classList.remove('translate-x-full');
            }, 10);
            document.body.classList.add('drawer-open');
        }
    };

    window.closeAllDrawers = function() {
        drawers.forEach(drawer => {
            drawer.classList.add('translate-x-full');
        });
        overlay.classList.add('hidden');
        document.body.classList.remove('drawer-open');
    };

    // 5. Mobile Menu Logic
    const menuBtn = document.getElementById('menu-btn');
    const closeMenuBtn = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = mobileMenu.querySelectorAll('a');

    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('translate-x-full');
    });

    const closeMobileMenu = () => {
        mobileMenu.classList.add('translate-x-full');
    };

    closeMenuBtn.addEventListener('click', closeMobileMenu);
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    // --- Add this to your existing js/script.js ---

    // 6. Contact Modal Logic (نافذة قنوات الاتصال)
    window.openModal = function(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
            // Animation formatting
            const content = modal.querySelector('div[id$="Content"]'); // selects child with id ending in Content
            setTimeout(() => {
                content.classList.remove('scale-95');
                content.classList.add('scale-100');
            }, 10);
            document.body.style.overflow = 'hidden'; // Stop scrolling
        }
    }

    window.closeModal = function(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            const content = modal.querySelector('div[id$="Content"]');
            content.classList.remove('scale-100');
            content.classList.add('scale-95');
            
            setTimeout(() => {
                modal.classList.add('hidden');
                document.body.style.overflow = 'auto'; // Resume scrolling
            }, 300);
        }
    }

    // Close modal when clicking outside
    const contactModal = document.getElementById('contactModal');
    if (contactModal) {
        contactModal.addEventListener('click', (e) => {
            if (e.target === contactModal) {
                closeModal('contactModal');
            }
        });
    }
});