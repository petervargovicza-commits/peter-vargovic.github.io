document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initHeader();
    initMobileMenu();
    initHeroSlider();
    initGallery();
    initTabs();
    initExpandableText();
    // Re-initialize lucide icons just in case
    if (window.lucide) {
        window.lucide.createIcons();
    }
});

// --- Scroll Animations ---
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
        observer.observe(el);
    });
}

// --- Header Logic (Scroll Spy & Style) ---
function initHeader() {
    const header = document.querySelector('header');
    const topBar = document.getElementById('top-bar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Header Style
        if (window.scrollY > 50) {
            // header.classList.add('header-scrolled');
        } else {
            // header.classList.remove('header-scrolled');
        }

        // Scroll Top Button
        const scrollTopBtn = document.getElementById('scroll-top-btn');
        if (scrollTopBtn) {
            if (window.scrollY > 400) {
                scrollTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'scale-75');
                scrollTopBtn.classList.add('opacity-100', 'scale-100');
            } else {
                scrollTopBtn.classList.add('opacity-0', 'pointer-events-none', 'scale-75');
                scrollTopBtn.classList.remove('opacity-100', 'scale-100');
            }
        }

        // Scroll Spy
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-primary', 'font-bold');
            link.classList.add('text-foreground');
            const underline = link.querySelector('span');
            if (underline) underline.classList.remove('w-full');
            
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('text-primary', 'font-bold');
                link.classList.remove('text-foreground');
                if (underline) underline.classList.add('w-full');
            }
        });
    });
}

// --- Mobile Menu ---
function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    const closeBtn = document.getElementById('mobile-menu-close');
    const links = menu.querySelectorAll('a');

    function openMenu() {
        menu.classList.remove('translate-y-[-100%]', 'opacity-0', 'invisible');
        menu.classList.add('translate-y-0', 'opacity-100', 'visible');
    }

    function closeMenu() {
        menu.classList.add('translate-y-[-100%]', 'opacity-0', 'invisible');
        menu.classList.remove('translate-y-0', 'opacity-100', 'visible');
    }

    btn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);

    links.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

// --- Hero Slider ---
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    const indicators = document.querySelectorAll('.hero-indicator');
    let currentIndex = 0;
    const totalSlides = slides.length;
    let interval;

    function showSlide(index) {
        slides.forEach(s => {
            s.style.opacity = '0';
            s.style.zIndex = '0';
        });
        indicators.forEach(i => {
            i.classList.remove('w-8', 'bg-white');
            i.classList.add('w-2', 'bg-white/40');
        });

        slides[index].style.opacity = '1';
        slides[index].style.zIndex = '1';
        
        indicators[index].classList.remove('w-2', 'bg-white/40');
        indicators[index].classList.add('w-8', 'bg-white');

        currentIndex = index;
    }

    function nextSlide() {
        let newIndex = (currentIndex + 1) % totalSlides;
        showSlide(newIndex);
    }

    function prevSlide() {
        let newIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        showSlide(newIndex);
    }

    function startAutoPlay() {
        clearInterval(interval);
        interval = setInterval(nextSlide, 6000);
    }

    prevBtn.addEventListener('click', () => {
        prevSlide();
        startAutoPlay();
    });

    nextBtn.addEventListener('click', () => {
        nextSlide();
        startAutoPlay();
    });

    indicators.forEach((ind, i) => {
        ind.addEventListener('click', () => {
            showSlide(i);
            startAutoPlay();
        });
    });

    // Init
    showSlide(0);
    startAutoPlay();
}

// --- Gallery ---
function initGallery() {
    const container = document.getElementById('gallery-container');
    const prevBtn = document.getElementById('gallery-prev');
    const nextBtn = document.getElementById('gallery-next');
    const filterBtns = document.querySelectorAll('.gallery-filter');
    const textContainer = document.getElementById('gallery-text-content');
    
    const baseImages = [
        'images/img1.png',
        'images/img2.png',
        'images/img3.png',
        'images/img4.png',
        'images/img5.png',
        'images/img6.png'
    ];

    // Generate items
    container.innerHTML = ''; // clear
    for (let i = 0; i < 64; i++) {
        const category = i < 22 ? 'GALÉRIA_2' : (i < 43 ? 'GALÉRIA_3' : 'GALÉRIA_4');
        const src = baseImages[i % baseImages.length];
        
        const div = document.createElement('div');
        div.className = 'gallery-item relative flex-shrink-0 overflow-hidden rounded-sm group shadow-md hover:shadow-xl transition-all duration-300 w-[85vw] md:w-[499px] aspect-[499/293]';
        div.setAttribute('data-category', category);
        
        div.innerHTML = `
            <img src="${src}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none" loading="lazy">
            <div class="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            <div class="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <span class="text-white text-xs font-medium tracking-widest uppercase">
                  ${category.replace('_', ' ')}
                </span>
            </div>
        `;
        container.appendChild(div);
    }
    
    const items = document.querySelectorAll('.gallery-item');


    const texts = {
        'GALÉRIA_1': [
            { title: "AAA", text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
            { title: "BBB", text: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged." },
            { title: "CCC", text: "It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum." }
        ],
        'GALÉRIA_2': [{ title: "AAA", text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." }],
        'GALÉRIA_3': [{ title: "BBB", text: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged." }],
        'GALÉRIA_4': [{ title: "CCC", text: "It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum." }]
    };

    // Filter Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Active state
            filterBtns.forEach(b => {
                b.classList.remove('bg-primary', 'text-white', 'border-primary', 'scale-105', 'hover:text-white');
                b.classList.add('bg-background', 'text-muted-foreground', 'border-border', 'hover:text-primary', 'hover:border-primary');
            });
            
            // Set active styles
            btn.classList.remove('bg-background', 'text-muted-foreground', 'border-border', 'hover:text-primary', 'hover:border-primary');
            btn.classList.add('bg-primary', 'text-white', 'border-primary', 'scale-105', 'hover:text-white');

            const category = btn.getAttribute('data-category');
            
            // Filter Items
            items.forEach(item => {
                if (category === 'GALÉRIA_1' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });

            // Reset Scroll
            container.scrollLeft = 0;

            // Update Text
            const infoArray = texts[category] || texts['GALÉRIA_1'];
            textContainer.innerHTML = infoArray.map(info => `
                <div class="mb-8 animate-in">
                    <h3 class="text-xl font-serif font-semibold mb-2 text-primary">${info.title}</h3>
                    <p class="text-muted-foreground leading-relaxed">${info.text}</p>
                </div>
            `).join('');
        });
    });

    // Initialize text for default selection (All)
    const defaultInfo = texts['GALÉRIA_1'];
    textContainer.innerHTML = defaultInfo.map(info => `
        <div class="mb-8 animate-in">
            <h3 class="text-xl font-serif font-semibold mb-2 text-primary">${info.title}</h3>
            <p class="text-muted-foreground leading-relaxed">${info.text}</p>
        </div>
    `).join('');

    // Scroll Logic
    prevBtn.addEventListener('click', () => {
        stopGalleryAutoScroll();
        container.scrollBy({ left: -500, behavior: 'smooth' });
        // Restart auto scroll after interaction
        setTimeout(startGalleryAutoScroll, 4000);
    });

    nextBtn.addEventListener('click', () => {
        stopGalleryAutoScroll();
        container.scrollBy({ left: 500, behavior: 'smooth' });
        // Restart auto scroll after interaction
        setTimeout(startGalleryAutoScroll, 4000);
    });

    // Auto Scroll (Simple version)
    let autoScrollInterval;
    function startGalleryAutoScroll() {
        stopGalleryAutoScroll();
        autoScrollInterval = setInterval(() => {
            if (container.scrollLeft >= container.scrollWidth - container.clientWidth - 5) {
                container.scrollLeft = 0;
            } else {
                container.scrollLeft += 1;
            }
        }, 20);
    }
    
    function stopGalleryAutoScroll() {
        if (autoScrollInterval) clearInterval(autoScrollInterval);
    }

    container.addEventListener('mouseenter', stopGalleryAutoScroll);
    container.addEventListener('mouseleave', startGalleryAutoScroll);
    
    // Initial start after delay
    setTimeout(startGalleryAutoScroll, 2000);

    // --- Drag to Scroll Logic ---
    let isDown = false;
    let startX;
    let scrollLeft;

    container.addEventListener('mousedown', (e) => {
        isDown = true;
        container.classList.add('cursor-grabbing');
        container.classList.remove('cursor-grab');
        startX = e.pageX - container.offsetLeft;
        scrollLeft = container.scrollLeft;
        stopGalleryAutoScroll(); // Stop auto-scroll on interaction
    });

    container.addEventListener('mouseleave', () => {
        isDown = false;
        container.classList.remove('cursor-grabbing');
        container.classList.add('cursor-grab');
        startGalleryAutoScroll(); // Resume auto-scroll
    });

    container.addEventListener('mouseup', () => {
        isDown = false;
        container.classList.remove('cursor-grabbing');
        container.classList.add('cursor-grab');
        startGalleryAutoScroll(); // Resume auto-scroll
    });

    container.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault(); // Prevent text selection or other defaults
        const x = e.pageX - container.offsetLeft;
        const walk = (x - startX) * 2; // Scroll-fast multiplier
        container.scrollLeft = scrollLeft - walk;
    });

    // Touch support is handled natively by 'overflow-x-auto', but we stop auto-scroll on touch
    container.addEventListener('touchstart', () => {
        stopGalleryAutoScroll();
    }, { passive: true });

    container.addEventListener('touchend', () => {
        setTimeout(startGalleryAutoScroll, 2000); // Resume after a short delay
    });
}

// --- Tabs (Features) ---
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-tab');

            // Active Btn
            tabBtns.forEach(b => {
                b.classList.remove('bg-primary', 'text-white', 'border-primary', 'scale-110', 'shadow-lg');
                b.classList.add('bg-white', 'text-foreground', 'border-border');
            });
            btn.classList.add('bg-primary', 'text-white', 'border-primary', 'scale-110', 'shadow-lg');
            btn.classList.remove('bg-white', 'text-foreground', 'border-border');

            // Active Content
            tabContents.forEach(c => {
                c.classList.add('hidden');
                c.classList.remove('block', 'animate-in');
            });
            const content = document.getElementById(`tab-${id}`);
            if (content) {
                content.classList.remove('hidden');
                content.classList.add('block', 'animate-in');
            }
        });
    });
}

// --- Expandable Text ---
function initExpandableText() {
    const btns = document.querySelectorAll('.expand-btn');
    
    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            const container = btn.parentElement;
            const text = container.querySelector('.expand-text');
            const overlay = container.querySelector('.expand-overlay');
            const isExpanded = text.classList.contains('max-h-none');

            if (isExpanded) {
                // Collapse
                text.classList.remove('max-h-none');
                text.classList.add('max-h-[120px]');
                overlay.classList.remove('opacity-0');
                btn.textContent = 'Čítať viac';
                
                // Scroll back to top of the section container
                // We use a small offset to account for the fixed header (approx 100px)
                const headerOffset = 120;
                const elementPosition = container.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            } else {
                // Expand
                text.classList.add('max-h-none');
                text.classList.remove('max-h-[120px]');
                overlay.classList.add('opacity-0');
                btn.textContent = 'Zavrieť';
            }
        });
    });
}
