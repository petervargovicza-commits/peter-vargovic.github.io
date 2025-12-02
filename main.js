document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------
    // 1. DYNAMICKÁ HLAVIČKA NA SCROLL (HEADER) + SCROLL TO TOP
    // ----------------------------------------------------
    const topBar = document.getElementById('top-bar');
    const scrollTopBtn = document.getElementById('scroll-top-btn');
    const scrollThreshold = 50; 

    window.addEventListener('scroll', () => {
        if (window.scrollY > scrollThreshold) {
            // Skryje Top Bar
            if (topBar) topBar.classList.add('hidden-on-scroll'); 
            
            // Zobrazí Scroll Top Button
            if (scrollTopBtn) {
                scrollTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'scale-75');
                scrollTopBtn.classList.add('opacity-100', 'scale-100');
            }
        } else {
            // Zobrazí Top Bar
            if (topBar) topBar.classList.remove('hidden-on-scroll');

            // Skryje Scroll Top Button
            if (scrollTopBtn) {
                scrollTopBtn.classList.add('opacity-0', 'pointer-events-none', 'scale-75');
                scrollTopBtn.classList.remove('opacity-100', 'scale-100');
            }
        }
    });


    // ----------------------------------------------------
    // 2. MOBILNÉ MENU TOGGLE
    // ----------------------------------------------------
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuCloseBtn = document.getElementById('mobile-menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

    const toggleMobileMenu = () => {
        if (!mobileMenu) return;

        const isVisible = mobileMenu.classList.contains('translate-y-0');
        
        // Zobrazí/Skryje menu
        mobileMenu.classList.toggle('translate-y-[-100%]', isVisible);
        mobileMenu.classList.toggle('opacity-0', isVisible);
        mobileMenu.classList.toggle('invisible', isVisible);
        
        mobileMenu.classList.toggle('translate-y-0', !isVisible);
        mobileMenu.classList.toggle('opacity-100', !isVisible);
        mobileMenu.classList.toggle('visible', !isVisible);

        document.body.style.overflow = isVisible ? '' : 'hidden'; // Zablokuje scroll na pozadí
    };

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    if (mobileMenuCloseBtn) mobileMenuCloseBtn.addEventListener('click', toggleMobileMenu);

    // Zatvorenie menu po kliknutí na link
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (!mobileMenu.classList.contains('translate-y-[-100%]')) {
                toggleMobileMenu();
            }
        });
    });


    // ----------------------------------------------------
    // 3. HERO SLIDER LOGIKA
    // ----------------------------------------------------
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.hero-indicator');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    let currentSlideIndex = 0;
    const intervalTime = 5000; // 5 sekúnd

    if (slides.length > 0) {
        
        const showSlide = (index) => {
            slides.forEach((slide, i) => {
                const isActive = i === index;
                // Nastaví z-index a opacity
                slide.style.zIndex = isActive ? 1 : 0;
                slide.style.opacity = isActive ? 1 : 0;

                // Aktualizuje indikátory
                if (indicators[i]) {
                    indicators[i].classList.toggle('w-8', isActive);
                    indicators[i].classList.toggle('w-2', !isActive);
                    indicators[i].classList.toggle('bg-white', isActive);
                    indicators[i].classList.toggle('bg-white/40', !isActive);
                }
            });
        };

        const nextSlide = () => {
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            showSlide(currentSlideIndex);
        };

        const prevSlide = () => {
            currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
            showSlide(currentSlideIndex);
        };

        // Manuálne ovládanie
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        
        // Klikanie na indikátory
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentSlideIndex = index;
                showSlide(currentSlideIndex);
                // Reset timer po manuálnej akcii
                resetInterval();
            });
        });

        // Automatické posúvanie
        let slideInterval = setInterval(nextSlide, intervalTime);

        const resetInterval = () => {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, intervalTime);
        };

        // Zobrazí prvý slide pri načítaní
        showSlide(currentSlideIndex);
    }

    // ----------------------------------------------------
    // 4. SCROLL REVEAL (Moved BEFORE Gallery to support dynamic items)
    // ----------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-bottom');

    const observerOptions = {
        root: null, // Viewport
        rootMargin: '0px',
        threshold: 0.15 // Spustí sa, keď je 15% elementu viditeľných
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Zastaví sledovanie, keď sa raz zobrazí
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        observer.observe(el);
    });

    // ----------------------------------------------------
    // 5. GALÉRIA - Drag to Scroll & Auto Scroll
    // ----------------------------------------------------
    const galleryContainer = document.getElementById('gallery-container');
    let galleryAutoScrollInterval;

    if (galleryContainer) {
        // Drag Logic
        let isDown = false;
        let startX;
        let scrollLeft;

        const stopAutoScroll = () => {
            clearInterval(galleryAutoScrollInterval);
        };

        const startAutoScroll = () => {
            stopAutoScroll();
            galleryAutoScrollInterval = setInterval(() => {
                // Ak sme na konci, vrátime sa na začiatok (cyklenie)
                if (galleryContainer.scrollLeft + galleryContainer.clientWidth >= galleryContainer.scrollWidth - 5) {
                     galleryContainer.scrollLeft = 0;
                } else {
                    galleryContainer.scrollLeft += 1; // Pomalý posun vpred
                }
            }, 20); // 20ms = 50fps
        };

        galleryContainer.addEventListener('mousedown', (e) => {
            isDown = true;
            stopAutoScroll(); // Zastaví auto-scroll pri interakcii
            galleryContainer.classList.add('active-drag');
            galleryContainer.classList.add('cursor-grabbing');
            galleryContainer.classList.remove('cursor-grab');
            startX = e.pageX - galleryContainer.offsetLeft;
            scrollLeft = galleryContainer.scrollLeft;
        });

        galleryContainer.addEventListener('mouseleave', () => {
            isDown = false;
            startAutoScroll(); // Obnoví auto-scroll po opustení
            galleryContainer.classList.remove('active-drag');
            galleryContainer.classList.remove('cursor-grabbing');
            galleryContainer.classList.add('cursor-grab');
        });

        galleryContainer.addEventListener('mouseup', () => {
            isDown = false;
            startAutoScroll(); // Obnoví auto-scroll po pustení
            galleryContainer.classList.remove('active-drag');
            galleryContainer.classList.remove('cursor-grabbing');
            galleryContainer.classList.add('cursor-grab');
        });

        galleryContainer.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - galleryContainer.offsetLeft;
            const walk = (x - startX) * 2; // Rýchlejší posun
            galleryContainer.scrollLeft = scrollLeft - walk;
        });

        // Mobile Touch Support
        galleryContainer.addEventListener('touchstart', stopAutoScroll);
        galleryContainer.addEventListener('touchend', startAutoScroll);

        // Hover Support (Pause on hover)
        galleryContainer.addEventListener('mouseenter', stopAutoScroll);

        
        // Manuálne ovládanie šípkami
        const galleryPrev = document.getElementById('gallery-prev');
        const galleryNext = document.getElementById('gallery-next');
        const scrollAmount = 500; // Počet pixelov na posun

        if (galleryPrev) {
            galleryPrev.addEventListener('click', () => {
                galleryContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
                stopAutoScroll();
                setTimeout(startAutoScroll, 2000); // Pauza po kliku
            });
        }

        if (galleryNext) {
            galleryNext.addEventListener('click', () => {
                galleryContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
                stopAutoScroll();
                setTimeout(startAutoScroll, 2000); // Pauza po kliku
            });
        }

        // Start auto scroll init
        startAutoScroll();
    }

    // ----------------------------------------------------
    // 6. ROZBAĽOVACÍ TEXT (ČÍTAŤ VIAC)
    // ----------------------------------------------------
    document.querySelectorAll('.expand-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const wrapper = e.target.closest('div');
            if (!wrapper) return;

            const textElement = wrapper.querySelector('.expand-text');
            const overlay = wrapper.querySelector('.expand-overlay');

            if (textElement.classList.contains('max-h-[120px]')) {
                // Rozbalenie
                textElement.classList.remove('max-h-[120px]');
                textElement.style.maxHeight = `${textElement.scrollHeight}px`; // Nastaví presnú výšku
                if (overlay) overlay.classList.add('opacity-0', 'invisible');
                e.target.textContent = 'Čítať menej';
            } else {
                // Zbalenie
                textElement.style.maxHeight = '120px';
                textElement.classList.add('max-h-[120px]');
                if (overlay) overlay.classList.remove('opacity-0', 'invisible');
                e.target.textContent = 'Čítať viac';
            }
        });
    });

    // ----------------------------------------------------
    // 7. GALÉRIA - Dynamické plnenie obrázkami + TEXT UPDATE
    // ----------------------------------------------------
    const imageCount = 64;
    const categoryMap = {
        'GALÉRIA_1': [1, 2, 3, 4, 5, 6], // Všetky
        'GALÉRIA_2': [1, 3, 5],
        'GALÉRIA_3': [2, 4, 6],
        'GALÉRIA_4': [1, 2, 4],
    };

    const dummyImagePaths = [
        'images/img1.webp', 'images/img2.webp', 'images/img3.webp', 
        'images/img4.webp', 'images/img5.webp', 'images/img6.webp'
    ];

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
    const textContainer = document.getElementById('gallery-text-content');

    const updateGalleryText = (category) => {
         if(!textContainer) return;
         const infoArray = texts[category] || texts['GALÉRIA_1'];
         textContainer.innerHTML = infoArray.map(info => `
            <div class="mb-8 animate-in">
                <h3 class="text-xl font-serif font-semibold mb-2 text-primary">${info.title}</h3>
                <p class="text-muted-foreground leading-relaxed">${info.text}</p>
            </div>
        `).join('');
    }
    
    const populateGallery = (category) => {
        if (!galleryContainer) return;
        
        galleryContainer.innerHTML = '';
        
        const indices = categoryMap[category] || categoryMap['GALÉRIA_1'];
        
        for (let i = 0; i < imageCount; i++) {
            // Použije cyklicky dummyImagePaths pre vizuálny efekt
            const imageIndex = indices[i % indices.length] - 1;
            const imagePath = dummyImagePaths[imageIndex % dummyImagePaths.length];

            // Optimalizácia načítania: Prvé 4 obrázky (viditeľné na začiatku) EAGER, zvyšok LAZY
            const loadingAttr = i < 4 ? 'eager' : 'lazy';

            const item = document.createElement('div');
            item.className = 'gallery-item reveal-bottom flex-shrink-0 w-[85vw] md:w-[499px] aspect-[499/293] relative overflow-hidden rounded-sm group shadow-md hover:shadow-xl transition-all duration-300 cursor-grab';
            
            item.innerHTML = `
                <img src="${imagePath}" alt="Projekt ${i + 1}" loading="${loadingAttr}" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500 pointer-events-none">
                 <div class="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                <div class="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <span class="text-white text-xs font-medium tracking-widest uppercase">
                      ${category.replace('_', ' ')}
                    </span>
                </div>
            `;
            galleryContainer.appendChild(item);
            
            // FIX: Observe newly created elements so they become visible
            observer.observe(item);
        }
        updateGalleryText(category);
    }
    
    populateGallery('GALÉRIA_1'); // Inicializácia
    
    // Filtrovanie Galérie
    document.querySelectorAll('.gallery-filter').forEach(button => {
        button.addEventListener('click', (e) => {
            const category = e.target.getAttribute('data-category');
            
            // Odstránenie aktívneho štýlu zo všetkých
            document.querySelectorAll('.gallery-filter').forEach(btn => {
                btn.classList.remove('bg-primary', 'text-white', 'border-primary', 'scale-105', 'shadow-md');
                btn.classList.add('bg-background', 'text-muted-foreground', 'border-border', 'hover:border-primary', 'hover:text-primary');
            });

            // Pridanie aktívneho štýlu na kliknuté tlačidlo
            e.target.classList.add('bg-primary', 'text-white', 'border-primary', 'scale-105', 'shadow-md');
            e.target.classList.remove('bg-background', 'text-muted-foreground', 'border-border', 'hover:border-primary', 'hover:text-primary');

            populateGallery(category);
            galleryContainer.scrollLeft = 0;
        });
    });

    // ----------------------------------------------------
    // 9. TABS LOGIC
    // ----------------------------------------------------
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-tab');

            tabBtns.forEach(b => {
                b.classList.remove('bg-primary', 'text-white', 'border-primary', 'scale-110', 'shadow-lg');
                b.classList.add('bg-white', 'text-foreground', 'border-border');
            });
            btn.classList.add('bg-primary', 'text-white', 'border-primary', 'scale-110', 'shadow-lg');
            btn.classList.remove('bg-white', 'text-foreground', 'border-border');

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
});
