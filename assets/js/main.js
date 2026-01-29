// Main JavaScript file for portfolio website - Mobile First

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio loaded - Mobile First');
    
    // Load navbar and footer components
    loadComponents();
    
    // Initialize typed.js for hero section
    initTypedAnimation();
    
    // Initialize theme toggle functionality
    initThemeToggle();
    
    // Initialize mobile navigation toggle
    initMobileNav();
    
    // Initialize smooth scrolling for anchor links
    initSmoothScroll();
    
    // Initialize animations on scroll
    initScrollAnimations();
    
    // Initialize card interactions
    initCardInteractions();
    
    // Initialize product hover effects
    initProductHover();
    
    // Initialize blog card click events
    initBlogCardEvents();
    
    // Add mobile-specific optimizations
    initMobileOptimizations();
});

// Load navbar and footer from separate files
function loadComponents() {
    console.log('Loading components...');
    
    // Load navbar
    fetch('components/navbar.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('navbar-container').innerHTML = data;
            console.log('Navbar loaded');
            
            // Re-initialize theme toggle after loading navbar
            initThemeToggle();
            
            // Re-initialize mobile nav after loading navbar
            initMobileNav();
            
            // Update active nav link based on current page
            updateActiveNav();
            
            // Add animation delays to nav items
            const navItems = document.querySelectorAll('.nav-item');
            navItems.forEach((item, index) => {
                item.style.setProperty('--item-index', index);
            });
        })
        .catch(error => console.error('Error loading navbar:', error));
    
    // Load footer
    fetch('components/footer.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('footer-container').innerHTML = data;
            console.log('Footer loaded');
            
            // Initialize footer interactions
            initFooterInteractions();
        })
        .catch(error => console.error('Error loading footer:', error));
}

// Update active navigation link based on current page
function updateActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || (currentPage === 'index.html' && linkHref === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Initialize typed.js animation in hero section
function initTypedAnimation() {
    // Check if Typed.js is available
    if (typeof Typed !== 'undefined') {
        const typedElement = document.getElementById('typed-text');
        if (typedElement) {
            new Typed('#typed-text', {
                strings: [
                    'Full-Stack Developer',
                    'UI/UX Designer',
                    'Digital Creator',
                    'Problem Solver',
                    'Tech Enthusiast'
                ],
                typeSpeed: 50,
                backSpeed: 30,
                backDelay: 1500,
                startDelay: 500,
                loop: true,
                showCursor: true,
                cursorChar: '|',
                onBegin: function(self) {
                    console.log('Typed animation started');
                }
            });
        }
    } else {
        // Fallback if Typed.js fails to load
        const typedElement = document.getElementById('typed-text');
        if (typedElement) {
            typedElement.textContent = 'Full-Stack Developer & UI/UX Designer';
        }
    }
}

// Theme toggle functionality
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
        themeToggle.addEventListener('touchstart', function(e) {
            e.preventDefault();
            toggleTheme();
        }, { passive: false });
        
        // Set initial theme icon state
        updateThemeIcon();
    }
}

function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Add transition class for smooth theme change
    html.classList.add('theme-transition');
    
    // Set new theme
    html.setAttribute('data-theme', newTheme);
    
    // Save preference to localStorage
    localStorage.setItem('theme', newTheme);
    
    // Update theme icon
    updateThemeIcon();
    
    // Remove transition class after animation
    setTimeout(() => {
        html.classList.remove('theme-transition');
    }, 300);
    
    // Dispatch custom event for other components that might need to react
    document.dispatchEvent(new CustomEvent('themeChange', { detail: newTheme }));
    
    // Show theme change notification
    showNotification(`Switched to ${newTheme} mode`, 'success');
}

function updateThemeIcon() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const moonIcon = themeToggle.querySelector('.moon-icon');
    const sunIcon = themeToggle.querySelector('.sun-icon');
    
    if (currentTheme === 'dark') {
        if (moonIcon) moonIcon.style.opacity = '1';
        if (sunIcon) sunIcon.style.opacity = '0';
    } else {
        if (moonIcon) moonIcon.style.opacity = '0';
        if (sunIcon) sunIcon.style.opacity = '1';
    }
}

// Mobile navigation toggle
function initMobileNav() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        // Click event
        navToggle.addEventListener('click', toggleMobileNav);
        
        // Touch event for mobile
        navToggle.addEventListener('touchstart', function(e) {
            e.preventDefault();
            toggleMobileNav();
        }, { passive: false });
        
        // Close menu when clicking on a nav link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', closeMobileNav);
            link.addEventListener('touchstart', function(e) {
                e.preventDefault();
                closeMobileNav();
            }, { passive: false });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navMenu.contains(event.target) && !navToggle.contains(event.target) && navMenu.classList.contains('active')) {
                closeMobileNav();
            }
        });
        
        // Prevent body scroll when menu is open
        document.addEventListener('touchmove', function(e) {
            if (navMenu.classList.contains('active')) {
                e.preventDefault();
            }
        }, { passive: false });
    }
}

function toggleMobileNav() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const body = document.body;
    
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    const isExpanded = navToggle.classList.contains('active');
    navToggle.setAttribute('aria-expanded', isExpanded);
    
    // Toggle body scroll
    if (isExpanded) {
        body.style.overflow = 'hidden';
        body.style.height = '100vh';
    } else {
        body.style.overflow = '';
        body.style.height = '';
    }
}

function closeMobileNav() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const body = document.body;
    
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    
    body.style.overflow = '';
    body.style.height = '';
}

// Smooth scrolling for anchor links
function initSmoothScroll() {
    // Select all links with hashes
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        // Skip if it's a button inside a card (handled separately)
        if (anchor.classList.contains('preview-btn') || 
            anchor.classList.contains('buy-btn') || 
            anchor.classList.contains('read-btn')) {
            return;
        }
        
        anchor.addEventListener('click', smoothScroll);
        anchor.addEventListener('touchstart', function(e) {
            e.preventDefault();
            smoothScroll.call(this, e);
        }, { passive: false });
    });
}

function smoothScroll(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        // Calculate header height for offset
        const headerHeight = document.querySelector('.navbar')?.offsetHeight || 80;
        const targetPosition = targetElement.offsetTop - headerHeight;
        
        // Close mobile menu if open
        closeMobileNav();
        
        // Smooth scroll to target
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Initialize card interactions with touch support
function initCardInteractions() {
    // Project card interactions
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        const previewBtn = card.querySelector('.preview-btn');
        
        // Touch events for mobile
        card.addEventListener('touchstart', function() {
            this.classList.add('touched');
        }, { passive: true });
        
        card.addEventListener('touchend', function() {
            this.classList.remove('touched');
        }, { passive: true });
        
        // Click event for entire card
        card.addEventListener('click', function(e) {
            // Don't trigger if click was on a button or link
            if (e.target.closest('.preview-btn') || 
                e.target.closest('a') || 
                e.target.closest('button')) {
                return;
            }
            
            // Navigate to project details page
            const projectLink = card.getAttribute('data-project-link');
            if (projectLink) {
                window.location.href = projectLink;
            }
        });
        
        // Touch event for entire card
        card.addEventListener('touchend', function(e) {
            // Don't trigger if touch was on a button or link
            if (e.target.closest('.preview-btn') || 
                e.target.closest('a') || 
                e.target.closest('button')) {
                return;
            }
            
            // Navigate to project details page
            const projectLink = card.getAttribute('data-project-link');
            if (projectLink) {
                window.location.href = projectLink;
            }
        }, { passive: true });
    });
    
    // Product card interactions
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        const buyBtn = card.querySelector('.buy-btn');
        
        // Touch events for mobile
        card.addEventListener('touchstart', function() {
            this.classList.add('touched');
        }, { passive: true });
        
        card.addEventListener('touchend', function() {
            this.classList.remove('touched');
        }, { passive: true });
        
        // Buy button click handler
        if (buyBtn) {
            buyBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                handleBuyButtonClick(card);
            });
            
            buyBtn.addEventListener('touchend', function(e) {
                e.stopPropagation();
                handleBuyButtonClick(card);
            }, { passive: true });
        }
    });
}

function handleBuyButtonClick(card) {
    const productTitle = card.querySelector('.product-title')?.textContent || 'Product';
    const productPrice = card.querySelector('.product-price')?.textContent || '$0.00';
    
    // Show purchase modal or redirect
    showPurchaseModal(productTitle, productPrice);
}

// Initialize product hover effects with touch support
function initProductHover() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const badge = card.querySelector('.product-badge');
        const priceElement = card.querySelector('.product-price');
        
        // Touch events
        card.addEventListener('touchstart', function() {
            if (badge) {
                badge.style.transform = 'translateY(-3px)';
                badge.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
            }
            
            if (priceElement) {
                priceElement.style.transform = 'scale(1.1)';
                priceElement.style.color = 'var(--highlight-color)';
            }
        }, { passive: true });
        
        card.addEventListener('touchend', function() {
            if (badge) {
                badge.style.transform = 'translateY(0)';
                badge.style.boxShadow = 'none';
            }
            
            if (priceElement) {
                priceElement.style.transform = 'scale(1)';
                priceElement.style.color = '';
            }
        }, { passive: true });
    });
}

// Initialize blog card click events with touch support
function initBlogCardEvents() {
    const blogCards = document.querySelectorAll('.blog-card');
    
    blogCards.forEach(card => {
        const readBtn = card.querySelector('.read-btn');
        
        // Touch events for mobile
        card.addEventListener('touchstart', function() {
            this.classList.add('touched');
        }, { passive: true });
        
        card.addEventListener('touchend', function() {
            this.classList.remove('touched');
        }, { passive: true });
        
        // Read button click handler
        if (readBtn) {
            readBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                handleReadButtonClick(card, this);
            });
            
            readBtn.addEventListener('touchend', function(e) {
                e.stopPropagation();
                handleReadButtonClick(card, this);
            }, { passive: true });
        }
        
        // Format date
        const metaElement = card.querySelector('.blog-meta');
        if (metaElement) {
            const dateText = metaElement.textContent;
            metaElement.textContent = formatDateString(dateText);
        }
    });
}

function handleReadButtonClick(card, button) {
    const articleTitle = card.querySelector('.blog-title')?.textContent || 'Article';
    
    // Show loading state
    button.classList.add('loading');
    const originalHtml = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    
    // Simulate loading delay
    setTimeout(() => {
        button.classList.remove('loading');
        button.innerHTML = originalHtml;
        showArticleModal(articleTitle);
    }, 800);
}

// Format date string for better display
function formatDateString(dateString) {
    try {
        // Try to parse and format date
        const dateParts = dateString.split('•')[0].trim();
        const date = new Date(dateParts);
        if (!isNaN(date)) {
            return date.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
            }) + ' • ' + dateString.split('•')[1];
        }
    } catch (e) {
        // Return original if parsing fails
        console.log('Date formatting error:', e);
    }
    return dateString;
}

// Scroll animations with mobile optimizations
function initScrollAnimations() {
    // Use Intersection Observer for better performance
    if ('IntersectionObserver' in window) {
        // Animate progress bars
        const progressBars = document.querySelectorAll('.progress-fill');
        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const width = bar.style.width || '0%';
                    bar.style.width = width;
                    bar.parentElement.parentElement.classList.add('active');
                    progressObserver.unobserve(bar);
                }
            });
        }, { threshold: 0.5 });
        
        progressBars.forEach(bar => {
            progressObserver.observe(bar);
        });
        
        // Animate cards
        const cards = document.querySelectorAll('.project-card, .product-card, .blog-card, .contact-card');
        const cardObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    cardObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        cards.forEach(card => {
            cardObserver.observe(card);
        });
        
        // Animate sections
        const sections = document.querySelectorAll('.section');
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });
        
        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    } else {
        // Fallback for older browsers
        window.addEventListener('scroll', handleScrollAnimations);
        handleScrollAnimations();
    }
    
    // Add scroll event for navbar effect
    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll();
}

function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
}

function handleScrollAnimations() {
    // Fallback animation logic
    const elements = document.querySelectorAll('.progress-fill, .project-card, .product-card, .blog-card, .contact-card');
    
    elements.forEach(element => {
        const rect = element.getBoundingClientRect();
        const isInView = rect.top <= window.innerHeight * 0.85;
        
        if (isInView) {
            element.classList.add('animated');
        }
    });
}

// Show purchase modal
function showPurchaseModal(productTitle, productPrice) {
    // Create modal HTML
    const modalHTML = `
        <div class="purchase-modal">
            <div class="modal-content">
                <h3>Purchase ${productTitle}</h3>
                <p>Price: ${productPrice}</p>
                <div class="modal-actions">
                    <button class="btn btn-outline cancel-btn">Cancel</button>
                    <button class="btn btn-primary confirm-btn">Confirm Purchase</button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to page
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = modalHTML;
    document.body.appendChild(modalContainer);
    
    // Add modal styles
    const modalStyles = document.createElement('style');
    modalStyles.textContent = `
        .purchase-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            animation: fadeIn 0.3s ease;
            padding: 1rem;
            backdrop-filter: blur(5px);
            -webkit-backdrop-filter: blur(5px);
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        .modal-content {
            background-color: var(--card-color);
            border-radius: var(--border-radius);
            padding: 1.5rem;
            max-width: 400px;
            width: 100%;
            box-shadow: 0 20px 40px var(--shadow-color);
            animation: slideUp 0.3s ease;
            border: 1px solid var(--border-color);
        }
        
        @keyframes slideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        
        .modal-actions {
            display: flex;
            gap: 1rem;
            margin-top: 1.5rem;
            justify-content: flex-end;
            flex-wrap: wrap;
        }
        
        @media (max-width: 480px) {
            .modal-actions {
                flex-direction: column;
            }
            
            .modal-actions .btn {
                width: 100%;
            }
        }
    `;
    document.head.appendChild(modalStyles);
    
    // Add event listeners
    const modal = document.querySelector('.purchase-modal');
    const cancelBtn = modal.querySelector('.cancel-btn');
    const confirmBtn = modal.querySelector('.confirm-btn');
    
    // Touch events
    const handleCancel = function() {
        modal.remove();
        modalStyles.remove();
    };
    
    const handleConfirm = function() {
        // Simulate purchase process
        confirmBtn.classList.add('loading');
        confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        
        setTimeout(() => {
            showNotification(`Successfully purchased ${productTitle}!`, 'success');
            modal.remove();
            modalStyles.remove();
        }, 1500);
    };
    
    cancelBtn.addEventListener('click', handleCancel);
    cancelBtn.addEventListener('touchend', handleCancel, { passive: true });
    
    confirmBtn.addEventListener('click', handleConfirm);
    confirmBtn.addEventListener('touchend', handleConfirm, { passive: true });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
            modalStyles.remove();
        }
    });
    
    // Touch event for outside click
    modal.addEventListener('touchend', function(e) {
        if (e.target === modal) {
            e.preventDefault();
            modal.remove();
            modalStyles.remove();
        }
    }, { passive: false });
    
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    
    // Clean up on modal close
    const cleanup = function() {
        document.body.style.overflow = '';
        if (modal.parentNode) {
            modal.remove();
        }
        if (modalStyles.parentNode) {
            modalStyles.remove();
        }
    };
    
    // Escape key to close
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            cleanup();
        }
    });
}

// Show article modal
function showArticleModal(articleTitle) {
    showNotification(`Opening article: ${articleTitle}`, 'info');
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Close button
    const closeBtn = notification.querySelector('.notification-close');
    const handleClose = function() {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    };
    
    closeBtn.addEventListener('click', handleClose);
    closeBtn.addEventListener('touchend', handleClose, { passive: true });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            handleClose();
        }
    }, 5000);
}

// Get notification icon based on type
function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'check-circle';
        case 'warning': return 'exclamation-triangle';
        case 'error': return 'times-circle';
        case 'info': 
        default: return 'info-circle';
    }
}

// Initialize footer interactions
function initFooterInteractions() {
    // Add smooth scroll to footer links
    const footerLinks = document.querySelectorAll('.footer-link');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = document.querySelector('.navbar')?.offsetHeight || 80;
                    const targetPosition = target.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Mobile-specific optimizations
function initMobileOptimizations() {
    console.log('Initializing mobile optimizations...');
    
    // Add touch feedback classes
    document.addEventListener('touchstart', function() {}, { passive: true });
    
    // Prevent zoom on double tap
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // Fix for iOS 100vh issue
    function setVH() {
        let vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    setVH();
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', setVH);
    
    // Add loaded class to body for CSS animations
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
    
    // Detect touch device
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
        document.body.classList.add('touch-device');
    }
    
    // Handle orientation changes
    window.addEventListener('orientationchange', function() {
        // Force a repaint to fix any layout issues
        setTimeout(() => {
            window.dispatchEvent(new Event('resize'));
        }, 150);
    });
    
    // Add CSS custom properties for mobile
    const mobileStyles = document.createElement('style');
    mobileStyles.textContent = `
        :root {
            --vh: 1vh;
        }
        
        body.loaded .section {
            opacity: 1;
            transform: translateY(0);
        }
        
        .touch-device .project-card:hover,
        .touch-device .product-card:hover,
        .touch-device .blog-card:hover,
        .touch-device .skill-card:hover,
        .touch-device .contact-card:hover {
            transform: none;
        }
        
        .touch-device .project-card:active,
        .touch-device .product-card:active,
        .touch-device .blog-card:active,
        .touch-device .skill-card:active,
        .touch-device .contact-card:active {
            transform: scale(0.98);
        }
        
        .theme-transition * {
            transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease !important;
        }
        
        /* Mobile performance optimizations */
        .hero-section,
        .project-image img,
        .product-image img,
        .blog-image img {
            will-change: transform;
        }
        
        /* Safari specific fixes */
        @supports (-webkit-touch-callout: none) {
            .hero-section {
                min-height: -webkit-fill-available;
            }
        }
    `;
    document.head.appendChild(mobileStyles);
}

// Add global CSS for animations and notifications
const style = document.createElement('style');
style.textContent = `
    /* Mobile-first animations */
    @media (prefers-reduced-motion: no-preference) {
        .section {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .section.visible {
            opacity: 1;
            transform: translateY(0);
        }
        
        .project-card,
        .product-card,
        .blog-card,
        .contact-card {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.4s ease, transform 0.4s ease;
        }
        
        .project-card.animated,
        .product-card.animated,
        .blog-card.animated,
        .contact-card.animated {
            opacity: 1;
            transform: translateY(0);
        }
        
        .progress-fill {
            transition: width 1.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
    }
    
    /* Reduced motion */
    @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
        
        .section,
        .project-card,
        .product-card,
        .blog-card,
        .contact-card {
            opacity: 1;
            transform: none;
            transition: none;
        }
    }
    
    /* Notification styles - Mobile optimized */
    .notification {
        position: fixed;
        top: 1rem;
        right: 1rem;
        left: 1rem;
        background-color: var(--card-color);
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius);
        padding: 1rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        box-shadow: 0 10px 30px var(--shadow-color);
        transform: translateY(-100%);
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        z-index: 2000;
        max-width: 400px;
        margin: 0 auto;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
    }
    
    .notification.show {
        transform: translateY(0);
    }
    
    .notification.success {
        border-left: 4px solid var(--success-color);
    }
    
    .notification.info {
        border-left: 4px solid var(--primary-color);
    }
    
    .notification.warning {
        border-left: 4px solid var(--warning-color);
    }
    
    .notification.error {
        border-left: 4px solid var(--danger-color);
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        flex-grow: 1;
        font-size: 0.95rem;
    }
    
    .notification-content i {
        font-size: 1.25rem;
        flex-shrink: 0;
    }
    
    .notification.success .notification-content i {
        color: var(--success-color);
    }
    
    .notification.info .notification-content i {
        color: var(--primary-color);
    }
    
    .notification.warning .notification-content i {
        color: var(--warning-color);
    }
    
    .notification.error .notification-content i {
        color: var(--danger-color);
    }
    
    .notification-close {
        background: none;
        border: none;
        color: var(--text-muted);
        cursor: pointer;
        padding: 0.25rem;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: color 0.2s ease;
        flex-shrink: 0;
        min-width: 44px;
        min-height: 44px;
    }
    
    .notification-close:hover,
    .notification-close:active {
        color: var(--text-primary);
    }
    
    @media (min-width: 768px) {
        .notification {
            left: auto;
            right: 2rem;
            max-width: 350px;
        }
    }
    
    /* Loading spinner for buttons */
    .loading {
        position: relative;
        pointer-events: none;
    }
    
    .loading::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 20px;
        height: 20px;
        margin: -10px 0 0 -10px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-top-color: white;
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
    }
    
    .btn-outline.loading::after {
        border: 2px solid rgba(37, 99, 235, 0.3);
        border-top-color: var(--primary-color);
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
    
    /* Read button arrow animation */
    .read-btn i,
    .read-btn .arrow-icon {
        transition: transform 0.3s ease;
        display: inline-block;
    }
    
    .read-btn:hover i,
    .read-btn:hover .arrow-icon {
        transform: translateX(5px);
    }
    
    /* Mobile touch feedback */
    .touched {
        opacity: 0.9;
    }
    
    /* Performance optimizations */
    .hero-section,
    .project-image,
    .product-image,
    .blog-image {
        transform: translateZ(0);
        backface-visibility: hidden;
        perspective: 1000;
    }
    
    /* Safe area insets for notch phones */
    @supports (padding: max(0px)) {
        .navbar,
        .footer {
            padding-left: max(1rem, env(safe-area-inset-left));
            padding-right: max(1rem, env(safe-area-inset-right));
        }
        
        .hero-section {
            padding-top: max(80px, env(safe-area-inset-top));
        }
        
        .footer {
            padding-bottom: max(1.5rem, env(safe-area-inset-bottom));
        }
    }
`;
document.head.appendChild(style);

// Initialize animations after components load
setTimeout(() => {
    console.log('Initializing animations...');
    
    // Add animation delays to cards
    const cards = document.querySelectorAll('.project-card, .product-card, .blog-card, .contact-card');
    cards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
    
    // Trigger initial animation check
    if (!('IntersectionObserver' in window)) {
        handleScrollAnimations();
    }
    
    // Add loaded class for entrance animations
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        setTimeout(() => {
            section.classList.add('visible');
        }, 100);
    });
}, 1500);