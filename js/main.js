// ===== MAIN JAVASCRIPT FILE =====
// MitraKios Website - Optimized and Modern

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ===== INITIALIZATION =====
    initializeApp();

    // ===== MAIN INITIALIZATION FUNCTION =====
    function initializeApp() {
        // Initialize all components
        initializeCarousel();
        initializeContactForm();
        initializeImageGallery();
        initializeMarquee();
        initializePerformanceOptimizations();
        initializeAccessibility();
        
        // Add event listeners
        addEventListeners();
        
        // Initialize service worker for PWA capabilities
        initializeServiceWorker();
    }

    // ===== CAROUSEL INITIALIZATION =====
    function initializeCarousel() {
        const carousel = $('#featuresCarousel');
        
        if (carousel.length) {
            carousel.owlCarousel({
                rewind: true,
                margin: 26,
                nav: false,
                dots: false,
                autoplay: true,
                autoplayTimeout: 3000,
                autoplayHoverPause: true,
                stagePadding: 0,
                loop: true,
                responsive: {
                    0: {
                        items: 2,
                        margin: 15
                    },
                    480: {
                        items: 3,
                        margin: 20
                    },
                    768: {
                        items: 4,
                        margin: 25
                    },
                    1080: {
                        items: 6,
                        margin: 26
                    }
                }
            });

            // Add click handler to open modal
            carousel.on('click', '.item', function() {
                const modal = new bootstrap.Modal(document.getElementById('imageGalleryModal'));
                modal.show();
            });
        }
    }

    // ===== CONTACT FORM HANDLING =====
    function initializeContactForm() {
        const contactForm = document.getElementById('contactForm');
        
        if (contactForm) {
            contactForm.addEventListener('submit', handleContactFormSubmit);
        }
    }

    function handleContactFormSubmit(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');

        // Validate form data
        if (!validateFormData(name, email, message)) {
            return;
        }

        // Create mailto URL
        const mailtoUrl = createMailtoUrl(name, email, subject, message);
        
        // Open email client
        window.location.href = mailtoUrl;
        
        // Close offcanvas
        const offcanvas = bootstrap.Offcanvas.getInstance(document.getElementById('contactOffcanvas'));
        if (offcanvas) {
            offcanvas.hide();
        }
        
        // Show success message
        showNotification('Pesan berhasil dikirim!', 'success');
        
        // Reset form
        event.target.reset();
    }

    function validateFormData(name, email, message) {
        if (!name || !email || !message) {
            showNotification('Mohon lengkapi semua field yang diperlukan.', 'error');
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Format email tidak valid.', 'error');
            return false;
        }

        return true;
    }

    function createMailtoUrl(name, email, subject, message) {
        const body = `${message}\n\n---\nDikirim oleh: ${name} (${email})`;
        return `mailto:mitrakiosid@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    // ===== IMAGE GALLERY MODAL =====
    function initializeImageGallery() {
        const imageCarousel = document.getElementById('imageCarousel');
        
        if (imageCarousel) {
            // Initialize Bootstrap carousel
            const carousel = new bootstrap.Carousel(imageCarousel, {
                interval: false,
                wrap: true
            });
        }
    }

    // ===== MARQUEE ANIMATION =====
    function initializeMarquee() {
        const marquees = document.querySelectorAll('.marquee');
        
        marquees.forEach(marquee => {
            // Clone content for seamless loop
            const content = marquee.innerHTML;
            marquee.innerHTML = content + content;
            
            // Pause animation on hover
            marquee.addEventListener('mouseenter', () => {
                marquee.style.animationPlayState = 'paused';
            });
            
            marquee.addEventListener('mouseleave', () => {
                marquee.style.animationPlayState = 'running';
            });
        });
    }

    // ===== PERFORMANCE OPTIMIZATIONS =====
    function initializePerformanceOptimizations() {
        // Lazy load images
        initializeLazyLoading();
        
        // Intersection Observer for animations
        initializeIntersectionObserver();
        
        // Debounce scroll events
        debounceScrollEvents();
    }

    function initializeLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for older browsers
            images.forEach(img => {
                img.src = img.dataset.src;
                img.classList.remove('lazy');
            });
        }
    }

    function initializeIntersectionObserver() {
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animated');
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            animatedElements.forEach(el => observer.observe(el));
        }
    }

    function debounceScrollEvents() {
        let ticking = false;
        
        function updateOnScroll() {
            // Add scroll-based animations here
            ticking = false;
        }
        
        function requestTick() {
            if (!ticking) {
                requestAnimationFrame(updateOnScroll);
                ticking = true;
            }
        }
        
        window.addEventListener('scroll', requestTick);
    }

    // ===== ACCESSIBILITY FEATURES =====
    function initializeAccessibility() {
        // Skip to main content link
        addSkipLink();
        
        // Keyboard navigation
        initializeKeyboardNavigation();
        
        // Focus management
        initializeFocusManagement();
    }

    function addSkipLink() {
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.textContent = 'Skip to main content';
        skipLink.className = 'skip-link sr-only sr-only-focusable';
        document.body.insertBefore(skipLink, document.body.firstChild);
    }

    function initializeKeyboardNavigation() {
        // Handle keyboard navigation for modals
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                const modals = document.querySelectorAll('.modal.show');
                modals.forEach(modal => {
                    const modalInstance = bootstrap.Modal.getInstance(modal);
                    if (modalInstance) {
                        modalInstance.hide();
                    }
                });
            }
        });
    }

    function initializeFocusManagement() {
        // Trap focus in modals
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.addEventListener('shown.bs.modal', () => {
                const focusableElements = modal.querySelectorAll(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                if (focusableElements.length > 0) {
                    focusableElements[0].focus();
                }
            });
        });
    }

    // ===== SERVICE WORKER FOR PWA =====
    function initializeServiceWorker() {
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

    // ===== EVENT LISTENERS =====
    function addEventListeners() {
        // Download button tracking
        const downloadButton = document.querySelector('.download-button');
        if (downloadButton) {
            downloadButton.addEventListener('click', trackDownload);
        }

        // Customer service button
        const customerServiceBtn = document.querySelector('.customer-service-btn');
        if (customerServiceBtn) {
            customerServiceBtn.addEventListener('click', trackCustomerService);
        }

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Window resize handler
        window.addEventListener('resize', debounce(handleResize, 250));
    }

    // ===== ANALYTICS & TRACKING =====
    function trackDownload() {
        // Track download button click
        if (typeof gtag !== 'undefined') {
            gtag('event', 'download', {
                'event_category': 'engagement',
                'event_label': 'MitraKios App Download'
            });
        }
    }

    function trackCustomerService() {
        // Track customer service button click
        if (typeof gtag !== 'undefined') {
            gtag('event', 'contact', {
                'event_category': 'engagement',
                'event_label': 'Customer Service Contact'
            });
        }
    }

    // ===== UTILITY FUNCTIONS =====
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 9999;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 300px;
        `;
        
        // Set background color based on type
        const colors = {
            success: '#28a745',
            error: '#dc3545',
            warning: '#ffc107',
            info: '#17a2b8'
        };
        notification.style.backgroundColor = colors[type] || colors.info;
        
        // Add to DOM
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    function debounce(func, wait) {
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

    function handleResize() {
        // Handle responsive behavior on resize
        const carousel = $('#featuresCarousel');
        if (carousel.length) {
            carousel.trigger('refresh.owl.carousel');
        }
    }

    // ===== ERROR HANDLING =====
    window.addEventListener('error', function(event) {
        console.error('JavaScript error:', event.error);
        // You can add error reporting here
    });

    // ===== PERFORMANCE MONITORING =====
    if ('performance' in window) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
            }, 0);
        });
    }
});

// ===== POLYFILLS FOR OLDER BROWSERS =====
if (!Element.prototype.matches) {
    Element.prototype.matches = Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector;
}

if (!Element.prototype.closest) {
    Element.prototype.closest = function(s) {
        let el = this;
        do {
            if (el.matches(s)) return el;
            el = el.parentElement || el.parentNode;
        } while (el !== null && el.nodeType === 1);
        return null;
    };
}
