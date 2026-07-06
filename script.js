/* ==========================================================================
   DriveNest - Premium Car Rental Website Script
   ========================================================================== */

// --- Global Car Database ---
const carsDatabase = [
    {
        id: 1,
        brand: "Porsche",
        model: "911 Carrera",
        year: 2025,
        category: "Sports",
        fuel: "Petrol",
        transmission: "Automatic",
        seats: 4,
        price: 350,
        rating: 4.9,
        reviewsCount: 38,
        availability: true,
        image: "assets/images/cars/sports_car.png",
        specs: {
            engine: "3.0L Twin-Turbo H6",
            mileage: "18 mpg",
            safety: "5-Star Euro NCAP"
        },
        features: ["Air Conditioning", "GPS Navigation", "Bluetooth", "Backup Camera", "Launch Control", "Premium Sound System"]
    },
    {
        id: 2,
        brand: "Mercedes-Benz",
        model: "S-Class",
        year: 2025,
        category: "Luxury",
        fuel: "Hybrid",
        transmission: "Automatic",
        seats: 5,
        price: 280,
        rating: 4.8,
        reviewsCount: 42,
        availability: true,
        image: "assets/images/cars/luxury_sedan.png",
        specs: {
            engine: "3.0L I6 Turbo with EQ Boost",
            mileage: "24 mpg",
            safety: "5-Star Safety Rating"
        },
        features: ["Air Conditioning", "GPS Navigation", "Bluetooth", "Massage Seats", "Autonomous Cruise Control", "Active Air Suspension"]
    },
    {
        id: 3,
        brand: "Tesla",
        model: "Model Y",
        year: 2025,
        category: "Electric",
        fuel: "Electric",
        transmission: "Automatic",
        seats: 5,
        price: 180,
        rating: 4.7,
        reviewsCount: 56,
        availability: true,
        image: "assets/images/cars/electric_car.png",
        specs: {
            engine: "Dual Motor AWD Electric",
            mileage: "320 mi range",
            safety: "5-Star NHTSA Rating"
        },
        features: ["Air Conditioning", "GPS Navigation", "Bluetooth", "Autopilot Mode", "Panoramic Glass Roof", "Heated Seats"]
    },
    {
        id: 4,
        brand: "Range Rover",
        model: "Sport",
        year: 2025,
        category: "SUV",
        fuel: "Diesel",
        transmission: "Automatic",
        seats: 7,
        price: 250,
        rating: 4.8,
        reviewsCount: 29,
        availability: true,
        image: "assets/images/cars/suv.png",
        specs: {
            engine: "3.0L Turbocharged Diesel I6",
            mileage: "22 mpg",
            safety: "5-Star Euro NCAP"
        },
        features: ["Air Conditioning", "GPS Navigation", "Bluetooth", "All-Wheel Drive", "Air Suspension", "Terrain Response 2"]
    },
    {
        id: 5,
        brand: "Mini Cooper",
        model: "S Hatch",
        year: 2024,
        category: "Hatchback",
        fuel: "Petrol",
        transmission: "Manual",
        seats: 4,
        price: 90,
        rating: 4.5,
        reviewsCount: 18,
        availability: true,
        image: "assets/images/cars/hatchback.png",
        specs: {
            engine: "2.0L Turbocharged I4",
            mileage: "31 mpg",
            safety: "4-Star Euro NCAP"
        },
        features: ["Air Conditioning", "Bluetooth", "Sport Styling Package", "Rear Parking Sensors", "Ambient Lighting"]
    },
    {
        id: 6,
        brand: "Ford",
        model: "Mustang Shelby GT500",
        year: 2024,
        category: "Sports",
        fuel: "Petrol",
        transmission: "Automatic",
        seats: 4,
        price: 320,
        rating: 4.9,
        reviewsCount: 31,
        availability: false,
        image: "assets/images/cars/sports_car.png",
        specs: {
            engine: "5.2L Supercharged V8",
            mileage: "14 mpg",
            safety: "4-Star Safety Rating"
        },
        features: ["Air Conditioning", "GPS Navigation", "Bluetooth", "Track Mode Apps", "Brembo High Performance Brakes", "Active Valve Exhaust"]
    },
    {
        id: 7,
        brand: "BMW",
        model: "i7 M70",
        year: 2025,
        category: "Luxury",
        fuel: "Electric",
        transmission: "Automatic",
        seats: 5,
        price: 300,
        rating: 4.9,
        reviewsCount: 15,
        availability: true,
        image: "assets/images/cars/electric_car.png",
        specs: {
            engine: "Dual Electric Motors (650 hp)",
            mileage: "295 mi range",
            safety: "5-Star Euro NCAP"
        },
        features: ["Air Conditioning", "GPS Navigation", "Bluetooth", "Rear Executive Lounge Seats", "BMW Theatre Screen 31\"", "Iconic Sounds Electric"]
    },
    {
        id: 8,
        brand: "Volkswagen",
        model: "Golf R",
        year: 2024,
        category: "Hatchback",
        fuel: "Petrol",
        transmission: "Automatic",
        seats: 5,
        price: 110,
        rating: 4.6,
        reviewsCount: 22,
        availability: true,
        image: "assets/images/cars/hatchback.png",
        specs: {
            engine: "2.0L TSI Turbocharged I4",
            mileage: "26 mpg",
            safety: "5-Star Safety Rating"
        },
        features: ["Air Conditioning", "GPS Navigation", "Bluetooth", "4MOTION Torque Vectoring AWD", "Dynamic Chassis Control", "Digital Cockpit Pro"]
    }
];

// --- Helpers & Path Resolver ---
const isSubpage = window.location.pathname.includes('/pages/');
const getImagePath = (path) => isSubpage ? '../' + path : path;
const getPageLink = (page) => isSubpage ? page : 'pages/' + page;
const getHomeLink = () => isSubpage ? '../index.html' : 'index.html';

// --- State Handlers ---
let favorites = JSON.parse(localStorage.getItem('driveNestFavorites')) || [];
let comparisonList = JSON.parse(localStorage.getItem('driveNestCompare')) || [];
let theme = localStorage.getItem('driveNestTheme') || 'light';
let lastSearch = JSON.parse(localStorage.getItem('driveNestLastSearch')) || {};

// --- Helper: Save States ---
const saveFavorites = () => localStorage.setItem('driveNestFavorites', JSON.stringify(favorites));
const saveComparison = () => localStorage.setItem('driveNestCompare', JSON.stringify(comparisonList));
const saveTheme = () => localStorage.setItem('driveNestTheme', theme);

// --- Initialization ---
document.addEventListener("DOMContentLoaded", () => {
    initPreloader();
    initTheme();
    initNavbar();
    initScrollAnimations();
    initBackToTop();
    initGlobalToasts();
    
    // Page-specific initializations
    if (document.getElementById('home-page')) {
        initHomePage();
    } else if (document.getElementById('cars-page')) {
        initCarsPage();
    } else if (document.getElementById('booking-page')) {
        initBookingPage();
    } else if (document.getElementById('offers-page')) {
        initOffersPage();
    } else if (document.getElementById('faq-page')) {
        initFAQPage();
    } else if (document.getElementById('contact-page')) {
        initContactPage();
    }
});

// ==========================================================================
// Centralized Page Loader / Preloader
// ==========================================================================
const initPreloader = () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
            }, 600);
        });
    }
};

// ==========================================================================
// Theme Management (Light/Dark Mode)
// ==========================================================================
const initTheme = () => {
    document.documentElement.setAttribute('data-theme', theme);
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            theme = theme === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', theme);
            saveTheme();
            showToast(theme === 'dark' ? 'Dark Mode Enabled' : 'Light Mode Enabled', 'success');
        });
    }
};

// ==========================================================================
// Navigation & Active Links Highlight
// ==========================================================================
const initNavbar = () => {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    // Sticky Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Hamburger Toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.querySelector('i').classList.toggle('fa-bars');
            hamburger.querySelector('i').classList.toggle('fa-xmark');
        });
    }

    // Highlight Active Link based on path
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname;
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (currentPath.includes(href) && href !== 'index.html' && href !== '../index.html') {
            link.classList.add('active');
        } else if ((currentPath.endsWith('/') || currentPath.endsWith('index.html')) && (href === 'index.html' || href === '../index.html')) {
            link.classList.add('active');
        }
    });
};

// ==========================================================================
// Back To Top & Smooth Animations Triggers
// ==========================================================================
const initBackToTop = () => {
    const backBtn = document.getElementById('back-to-top-btn');
    if (backBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backBtn.classList.add('visible');
            } else {
                backBtn.classList.remove('visible');
            }
        });
        backBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
};

const initScrollAnimations = () => {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));
};

// ==========================================================================
// Dynamic Toast Notifications
// ==========================================================================
let toastContainer;
const initGlobalToasts = () => {
    toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }
};

const showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type} glass-panel`;
    
    let iconClass = 'fa-circle-check';
    if (type === 'warning') iconClass = 'fa-triangle-exclamation';
    if (type === 'danger') iconClass = 'fa-circle-xmark';

    toast.innerHTML = `
        <i class="fa-solid ${iconClass}"></i>
        <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('fade-out');
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 3000);
};

// ==========================================================================
// Favorites Management
// ==========================================================================
const toggleFavorite = (carId) => {
    carId = parseInt(carId);
    const index = favorites.indexOf(carId);
    if (index === -1) {
        favorites.push(carId);
        showToast('Added to Favorites!', 'success');
    } else {
        favorites.splice(index, 1);
        showToast('Removed from Favorites!', 'warning');
    }
    saveFavorites();
    updateFavoriteBtns(carId);
};

const updateFavoriteBtns = (carId) => {
    const btns = document.querySelectorAll(`.favorite-btn[data-car-id="${carId}"]`);
    const isFav = favorites.includes(carId);
    btns.forEach(btn => {
        const icon = btn.querySelector('i');
        if (isFav) {
            icon.className = 'fa-solid fa-heart';
            btn.style.color = '#ef4444';
        } else {
            icon.className = 'fa-regular fa-heart';
            btn.style.color = '';
        }
    });
};

// ==========================================================================
// Comparison Management
// ==========================================================================
const toggleComparison = (carId) => {
    carId = parseInt(carId);
    const index = comparisonList.indexOf(carId);
    const car = carsDatabase.find(c => c.id === carId);

    if (index === -1) {
        if (comparisonList.length >= 2) {
            showToast('You can compare maximum of 2 cars. Remove one first!', 'warning');
            return;
        }
        comparisonList.push(carId);
        showToast(`Added ${car.brand} ${car.model} to compare!`, 'success');
    } else {
        comparisonList.splice(index, 1);
        showToast(`Removed ${car.brand} ${car.model} from compare!`, 'warning');
    }
    saveComparison();
    updateComparisonDrawer();
    updateCompareButtons();
};

const updateCompareButtons = () => {
    const compareButtons = document.querySelectorAll('.compare-toggle-btn');
    compareButtons.forEach(btn => {
        const carId = parseInt(btn.dataset.carId);
        if (comparisonList.includes(carId)) {
            btn.textContent = 'Remove Compare';
            btn.classList.replace('btn-outline', 'btn-secondary');
        } else {
            btn.textContent = 'Compare';
            btn.classList.replace('btn-secondary', 'btn-outline');
        }
    });
};

const updateComparisonDrawer = () => {
    let drawer = document.getElementById('comparison-drawer');
    if (!drawer) {
        drawer = document.createElement('div');
        drawer.id = 'comparison-drawer';
        drawer.className = 'compare-drawer glass-panel';
        document.body.appendChild(drawer);
    }
    
    if (comparisonList.length === 0) {
        drawer.classList.remove('active');
        return;
    }

    const count = comparisonList.length;
    drawer.innerHTML = `
        <div class="compare-drawer-info">
            <h5>Comparing ${count} Car${count > 1 ? 's' : ''}</h5>
            <span>Select ${2 - count} more to compare side-by-side</span>
        </div>
        <div style="display:flex; gap:0.75rem;">
            ${count === 2 ? `<button class="btn btn-primary btn-sm" onclick="openCompareModal()">Compare Now</button>` : ''}
            <button class="btn btn-secondary btn-sm" onclick="clearComparison()">Clear</button>
        </div>
    `;
    drawer.classList.add('active');
};

const clearComparison = () => {
    comparisonList = [];
    saveComparison();
    updateComparisonDrawer();
    updateCompareButtons();
    showToast('Comparison list cleared', 'warning');
};

const openCompareModal = () => {
    if (comparisonList.length !== 2) return;
    const car1 = carsDatabase.find(c => c.id === comparisonList[0]);
    const car2 = carsDatabase.find(c => c.id === comparisonList[1]);
    
    const modal = createModalOverlay();
    
    modal.innerHTML = `
        <div class="modal-container glass-panel" style="max-width: 800px;">
            <button class="modal-close-btn" onclick="closeModalOverlay()"><i class="fa-solid fa-xmark"></i></button>
            <div class="modal-body">
                <h3 class="text-center" style="margin-bottom: 2rem;">Compare Vehicles</h3>
                <div class="compare-table-container">
                    <table class="compare-table">
                        <thead>
                            <tr>
                                <th>Specification</th>
                                <th class="compare-header-cell">
                                    <img src="${getImagePath(car1.image)}" alt="${car1.brand}">
                                    <h4>${car1.brand} ${car1.model}</h4>
                                    <button class="compare-remove-btn" onclick="removeCompareItem(${car1.id})">Remove</button>
                                </th>
                                <th class="compare-header-cell">
                                    <img src="${getImagePath(car2.image)}" alt="${car2.brand}">
                                    <h4>${car2.brand} ${car2.model}</h4>
                                    <button class="compare-remove-btn" onclick="removeCompareItem(${car2.id})">Remove</button>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Price Per Day</strong></td>
                                <td class="text-center" style="color:var(--accent-primary); font-weight:700;">$${car1.price}</td>
                                <td class="text-center" style="color:var(--accent-primary); font-weight:700;">$${car2.price}</td>
                            </tr>
                            <tr>
                                <td><strong>Seating Capacity</strong></td>
                                <td class="text-center">${car1.seats} Seats</td>
                                <td class="text-center">${car2.seats} Seats</td>
                            </tr>
                            <tr>
                                <td><strong>Fuel Type</strong></td>
                                <td class="text-center">${car1.fuel}</td>
                                <td class="text-center">${car2.fuel}</td>
                            </tr>
                            <tr>
                                <td><strong>Transmission</strong></td>
                                <td class="text-center">${car1.transmission}</td>
                                <td class="text-center">${car2.transmission}</td>
                            </tr>
                            <tr>
                                <td><strong>Engine / Powertrain</strong></td>
                                <td class="text-center">${car1.specs.engine}</td>
                                <td class="text-center">${car2.specs.engine}</td>
                            </tr>
                            <tr>
                                <td><strong>Fuel Economy / Range</strong></td>
                                <td class="text-center">${car1.specs.mileage}</td>
                                <td class="text-center">${car2.specs.mileage}</td>
                            </tr>
                            <tr>
                                <td><strong>Safety Rating</strong></td>
                                <td class="text-center">${car1.specs.safety}</td>
                                <td class="text-center">${car2.specs.safety}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
    modal.classList.add('active');
};

const removeCompareItem = (carId) => {
    toggleComparison(carId);
    closeModalOverlay();
    if (comparisonList.length === 2) {
        openCompareModal();
    }
};

// ==========================================================================
// Image Details Quick View & Modal System
// ==========================================================================
let activeModalOverlay = null;

const createModalOverlay = () => {
    closeModalOverlay();
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'dynamic-modal';
    document.body.appendChild(overlay);
    activeModalOverlay = overlay;
    
    // Close on overlay click
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeModalOverlay();
        }
    });

    return overlay;
};

const closeModalOverlay = () => {
    if (activeModalOverlay) {
        activeModalOverlay.classList.remove('active');
        const overlayToRemove = activeModalOverlay;
        setTimeout(() => {
            overlayToRemove.remove();
        }, 300);
        activeModalOverlay = null;
    }
};

const openQuickView = (carId) => {
    const car = carsDatabase.find(c => c.id === carId);
    if (!car) return;
    
    const modal = createModalOverlay();
    
    // Set up mock image gallery paths
    const images = [
        getImagePath(car.image),
        getImagePath("assets/images/banners/hero_bg.png"),
        getImagePath("assets/images/cars/suv.png"),
        getImagePath("assets/images/cars/luxury_sedan.png")
    ];
    
    let activeImgIndex = 0;

    modal.innerHTML = `
        <div class="modal-container glass-panel">
            <button class="modal-close-btn" onclick="closeModalOverlay()"><i class="fa-solid fa-xmark"></i></button>
            <div class="modal-body">
                <div class="gallery-layout">
                    <!-- Gallery Viewer -->
                    <div class="gallery-viewer">
                        <div class="main-image-container">
                            <img id="modal-main-img" src="${images[0]}" alt="${car.brand} ${car.model}">
                            <button class="gallery-nav-btn gallery-nav-prev" id="gallery-prev"><i class="fa-solid fa-angle-left"></i></button>
                            <button class="gallery-nav-btn gallery-nav-next" id="gallery-next"><i class="fa-solid fa-angle-right"></i></button>
                        </div>
                        <div class="gallery-thumbnails" id="gallery-thumbs">
                            ${images.map((img, idx) => `
                                <img class="thumbnail-img ${idx === 0 ? 'active' : ''}" src="${img}" data-idx="${idx}" alt="Thumb">
                            `).join('')}
                        </div>
                    </div>
                    
                    <!-- Specifications details panel -->
                    <div class="details-info-layout">
                        <span class="details-brand">${car.brand}</span>
                        <h3>${car.model}</h3>
                        <div class="details-rating">
                            <i class="fa-solid fa-star"></i> <span>${car.rating} (${car.reviewsCount} reviews)</span>
                        </div>
                        <div class="details-price">$${car.price} <span>/ Day</span></div>
                        
                        <div class="details-specs-list">
                            <div class="details-spec-item">Category: <strong>${car.category}</strong></div>
                            <div class="details-spec-item">Year: <strong>${car.year}</strong></div>
                            <div class="details-spec-item">Transmission: <strong>${car.transmission}</strong></div>
                            <div class="details-spec-item">Fuel: <strong>${car.fuel}</strong></div>
                            <div class="details-spec-item">Seats: <strong>${car.seats} Seats</strong></div>
                            <div class="details-spec-item">Mileage: <strong>${car.specs.mileage}</strong></div>
                        </div>
                        
                        <h5 style="margin-bottom: 0.5rem;">Key Features:</h5>
                        <div class="features-tags">
                            ${car.features.map(f => `
                                <span class="feature-tag"><i class="fa-solid fa-circle-check"></i> ${f}</span>
                            `).join('')}
                        </div>
                        
                        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:0.75rem;">
                            <button class="btn btn-primary" onclick="proceedToBooking(${car.id})">Book Now</button>
                            <button class="btn btn-outline compare-toggle-btn" data-car-id="${car.id}" onclick="toggleComparison(${car.id})">Compare</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Modal Active
    modal.classList.add('active');
    updateCompareButtons();

    // Gallery Actions
    const mainImg = modal.querySelector('#modal-main-img');
    const thumbnails = modal.querySelectorAll('.thumbnail-img');
    const prevBtn = modal.querySelector('#gallery-prev');
    const nextBtn = modal.querySelector('#gallery-next');

    const updateGalleryImage = (idx) => {
        activeImgIndex = idx;
        mainImg.src = images[activeImgIndex];
        thumbnails.forEach(t => t.classList.remove('active'));
        thumbnails[activeImgIndex].classList.add('active');
    };

    thumbnails.forEach(t => {
        t.addEventListener('click', () => {
            updateGalleryImage(parseInt(t.dataset.idx));
        });
    });

    prevBtn.addEventListener('click', () => {
        let prev = activeImgIndex - 1;
        if (prev < 0) prev = images.length - 1;
        updateGalleryImage(prev);
    });

    nextBtn.addEventListener('click', () => {
        let next = activeImgIndex + 1;
        if (next >= images.length) next = 0;
        updateGalleryImage(next);
    });
};

const proceedToBooking = (carId) => {
    localStorage.setItem('driveNestSelectedCarId', carId);
    closeModalOverlay();
    window.location.href = getPageLink('booking.html');
};

// ==========================================================================
// FAQ Accordion Toggle Action
// ==========================================================================
const initFAQPage = () => {
    const triggers = document.querySelectorAll('.faq-trigger');
    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const item = trigger.closest('.faq-item');
            const isActive = item.classList.contains('active');
            
            // Close other items
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
};

// ==========================================================================
// Homepage Logic (Featured Cars rendering, Quick search widget redirection)
// ==========================================================================
const initHomePage = () => {
    // Featured cars listing (first 3 cars in DB)
    const container = document.getElementById('featured-cars-grid');
    if (container) {
        const featuredCars = carsDatabase.slice(0, 3);
        renderCarCards(featuredCars, container);
    }

    // Hero Widget Search trigger
    const searchForm = document.getElementById('hero-search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const brand = document.getElementById('hero-brand').value;
            const category = document.getElementById('hero-category').value;
            const price = document.getElementById('hero-price').value;
            
            // Save search params
            lastSearch = { brand, category, price };
            localStorage.setItem('driveNestLastSearch', JSON.stringify(lastSearch));
            
            // Redirect
            window.location.href = getPageLink('cars.html');
        });
    }
};

// ==========================================================================
// Render Car Cards Engine
// ==========================================================================
const renderCarCards = (cars, container) => {
    container.innerHTML = '';
    if (cars.length === 0) {
        container.innerHTML = `<div class="text-center" style="grid-column: span 3; padding: 4rem 0; color: var(--text-muted);">
            <i class="fa-solid fa-circle-exclamation" style="font-size: 3rem; margin-bottom: 1rem; color: var(--accent-secondary);"></i>
            <h3>No Vehicles Match Your Search</h3>
            <p>Try adjusting your search criteria or filters.</p>
        </div>`;
        return;
    }

    cars.forEach(car => {
        const card = document.createElement('div');
        card.className = 'car-card glass-panel glass-panel-hover animate-on-scroll animate-slide-up animated';
        
        const isFav = favorites.includes(car.id);
        const availabilityBadge = car.availability 
            ? `<span class="car-badge badge-available">Available</span>`
            : `<span class="car-badge badge-rented">Rented</span>`;

        card.innerHTML = `
            ${availabilityBadge}
            <button class="car-favorite-btn favorite-btn" data-car-id="${car.id}" onclick="toggleFavorite(${car.id})">
                <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </button>
            <div class="car-card-img">
                <img src="${getImagePath(car.image)}" alt="${car.brand} ${car.model}">
            </div>
            <div class="car-card-info">
                <div class="car-card-header">
                    <div>
                        <span class="car-brand">${car.brand}</span>
                        <h3>${car.model}</h3>
                    </div>
                    <div class="car-rating">
                        <i class="fa-solid fa-star"></i>
                        <span>${car.rating}</span>
                    </div>
                </div>
                <div class="car-price">$${car.price} <span>/ day</span></div>
                <div class="car-specs-grid">
                    <div class="spec-item"><i class="fa-solid fa-gas-pump"></i>${car.fuel}</div>
                    <div class="spec-item"><i class="fa-solid fa-gears"></i>${car.transmission}</div>
                    <div class="spec-item"><i class="fa-solid fa-users"></i>${car.seats} Seats</div>
                </div>
                <div class="car-card-actions">
                    <button class="btn btn-secondary btn-sm" onclick="openQuickView(${car.id})">View Details</button>
                    ${car.availability 
                        ? `<button class="btn btn-primary btn-sm" onclick="proceedToBooking(${car.id})">Book Now</button>`
                        : `<button class="btn btn-primary btn-sm" disabled style="opacity:0.5; cursor:not-allowed;">Rented</button>`
                    }
                </div>
            </div>
        `;
        container.appendChild(card);
    });
};

// ==========================================================================
// Listing Page filters, search, and dynamic updates
// ==========================================================================
const initCarsPage = () => {
    const gridContainer = document.getElementById('cars-listing-grid');
    const searchInput = document.getElementById('search-input');
    const priceRange = document.getElementById('price-range');
    const priceDisplay = document.getElementById('price-limit-display');
    const categoryFilters = document.querySelectorAll('.category-check');
    const fuelFilters = document.querySelectorAll('.fuel-check');
    const transmissionFilters = document.querySelectorAll('.trans-check');
    const seatsFilter = document.getElementById('seats-filter');
    const ratingFilter = document.getElementById('rating-filter');
    const availabilityFilter = document.getElementById('avail-filter');

    // Restore widget search if exists
    if (Object.keys(lastSearch).length > 0) {
        if (lastSearch.brand) {
            searchInput.value = lastSearch.brand;
        }
        if (lastSearch.price) {
            priceRange.value = lastSearch.price;
        }
        if (lastSearch.category) {
            categoryFilters.forEach(chk => {
                if (chk.value.toLowerCase() === lastSearch.category.toLowerCase()) {
                    chk.checked = true;
                }
            });
        }
        // Clear search parameters
        localStorage.removeItem('driveNestLastSearch');
        lastSearch = {};
    }

    const applyFilters = () => {
        const query = searchInput.value.toLowerCase();
        const maxPrice = parseInt(priceRange.value);
        priceDisplay.textContent = `$${maxPrice}`;

        // Get checked options
        const activeCategories = Array.from(categoryFilters).filter(c => c.checked).map(c => c.value);
        const activeFuels = Array.from(fuelFilters).filter(f => f.checked).map(f => f.value);
        const activeTransmissions = Array.from(transmissionFilters).filter(t => t.checked).map(t => t.value);
        const minSeats = parseInt(seatsFilter.value) || 0;
        const minRating = parseFloat(ratingFilter.value) || 0;
        const availOnly = availabilityFilter.checked;

        const filtered = carsDatabase.filter(car => {
            // Search Brand or Model
            const matchesQuery = car.brand.toLowerCase().includes(query) || car.model.toLowerCase().includes(query);
            // Price Filter
            const matchesPrice = car.price <= maxPrice;
            // Category Filter
            const matchesCategory = activeCategories.length === 0 || activeCategories.includes(car.category);
            // Fuel Filter
            const matchesFuel = activeFuels.length === 0 || activeFuels.includes(car.fuel);
            // Transmission Filter
            const matchesTrans = activeTransmissions.length === 0 || activeTransmissions.includes(car.transmission);
            // Seating capacity
            const matchesSeats = car.seats >= minSeats;
            // Ratings filter
            const matchesRating = car.rating >= minRating;
            // Availability filter
            const matchesAvail = !availOnly || car.availability;

            return matchesQuery && matchesPrice && matchesCategory && matchesFuel && matchesTrans && matchesSeats && matchesRating && matchesAvail;
        });

        renderCarCards(filtered, gridContainer);
    };

    // Events attachment
    searchInput.addEventListener('input', applyFilters);
    priceRange.addEventListener('input', () => {
        priceDisplay.textContent = `$${priceRange.value}`;
        applyFilters();
    });
    categoryFilters.forEach(c => c.addEventListener('change', applyFilters));
    fuelFilters.forEach(f => f.addEventListener('change', applyFilters));
    transmissionFilters.forEach(t => t.addEventListener('change', applyFilters));
    seatsFilter.addEventListener('change', applyFilters);
    ratingFilter.addEventListener('change', applyFilters);
    availabilityFilter.addEventListener('change', applyFilters);

    // Initial Listing Rendering
    applyFilters();
    updateComparisonDrawer();
};

// ==========================================================================
// Booking Form, calculator, validations and local drafts
// ==========================================================================
let currentBookingCar = null;

const initBookingPage = () => {
    const carId = parseInt(localStorage.getItem('driveNestSelectedCarId')) || 1;
    currentBookingCar = carsDatabase.find(c => c.id === carId);

    // Default dates setup (Today and Tomorrow)
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const formatDateStr = (d) => d.toISOString().split('T')[0];

    const pickupDateInput = document.getElementById('pickup-date');
    const returnDateInput = document.getElementById('return-date');
    
    if (pickupDateInput && returnDateInput) {
        pickupDateInput.min = formatDateStr(today);
        pickupDateInput.value = formatDateStr(today);
        
        returnDateInput.min = formatDateStr(tomorrow);
        returnDateInput.value = formatDateStr(tomorrow);
        
        pickupDateInput.addEventListener('change', () => {
            const pickD = new Date(pickupDateInput.value);
            const retD = new Date(returnDateInput.value);
            
            const nextDay = new Date(pickD);
            nextDay.setDate(nextDay.getDate() + 1);
            returnDateInput.min = formatDateStr(nextDay);
            
            if (retD <= pickD) {
                returnDateInput.value = formatDateStr(nextDay);
            }
            calculateBookingPrice();
        });
        
        returnDateInput.addEventListener('change', calculateBookingPrice);
    }

    // Additional Requests events
    document.querySelectorAll('.request-addon').forEach(el => {
        el.addEventListener('change', calculateBookingPrice);
    });

    // Populate car selectors
    const carSelect = document.getElementById('booking-car-select');
    if (carSelect) {
        carSelect.innerHTML = carsDatabase.map(c => `
            <option value="${c.id}" ${c.id === carId ? 'selected' : ''}>${c.brand} ${c.model} - $${c.price}/day</option>
        `).join('');
        
        carSelect.addEventListener('change', (e) => {
            const newId = parseInt(e.target.value);
            localStorage.setItem('driveNestSelectedCarId', newId);
            currentBookingCar = carsDatabase.find(c => c.id === newId);
            updateBookingCarPanel();
            calculateBookingPrice();
        });
    }

    // Restore draft fields if any
    restoreBookingDraft();
    updateBookingCarPanel();
    calculateBookingPrice();

    // Attach Calculator Code Claim Event
    const promoBtn = document.getElementById('apply-promo-btn');
    if (promoBtn) {
        promoBtn.addEventListener('click', () => {
            calculateBookingPrice();
        });
    }

    // Attach Draft Save on field change
    const formFields = ['cust-name', 'cust-email', 'cust-phone', 'pickup-loc', 'pickup-time', 'return-time', 'additional-notes'];
    formFields.forEach(f => {
        const input = document.getElementById(f);
        if (input) {
            input.addEventListener('change', saveBookingDraft);
        }
    });

    // Submit Validation
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (validateBookingForm()) {
                confirmBooking();
            }
        });
    }
};

const updateBookingCarPanel = () => {
    if (!currentBookingCar) return;
    const card = document.getElementById('selected-car-card');
    if (card) {
        card.innerHTML = `
            <div class="calc-selected-car">
                <img src="${getImagePath(currentBookingCar.image)}" alt="${currentBookingCar.brand}">
                <div>
                    <h4>${currentBookingCar.brand} ${currentBookingCar.model}</h4>
                    <span>$${currentBookingCar.price} / Day</span>
                </div>
            </div>
        `;
    }
};

const calculateBookingPrice = () => {
    if (!currentBookingCar) return;
    
    const pickupDateStr = document.getElementById('pickup-date').value;
    const returnDateStr = document.getElementById('return-date').value;
    
    if (!pickupDateStr || !returnDateStr) return;
    
    const pickD = new Date(pickupDateStr);
    const retD = new Date(returnDateStr);
    
    // Total Rental Days (Diff)
    const diffTime = Math.abs(retD - pickD);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    
    // Elements references
    const rateDisplay = document.getElementById('bill-rate');
    const daysDisplay = document.getElementById('bill-days');
    const baseSubtotalDisplay = document.getElementById('bill-subtotal');
    const insuranceDisplay = document.getElementById('bill-insurance');
    const discountRow = document.getElementById('bill-discount-row');
    const discountDisplay = document.getElementById('bill-discount');
    const taxDisplay = document.getElementById('bill-tax');
    const totalDisplay = document.getElementById('bill-total');
    
    // Subtotal
    const baseRate = currentBookingCar.price;
    const baseSubtotal = baseRate * diffDays;
    
    rateDisplay.textContent = `$${baseRate}`;
    daysDisplay.textContent = diffDays;
    baseSubtotalDisplay.textContent = `$${baseSubtotal}`;

    // Addons / Insurance Calculation
    let addonCharge = 0;
    const isInsurance = document.getElementById('req-insurance')?.checked;
    if (isInsurance) addonCharge += 25 * diffDays;
    
    const isGPS = document.getElementById('req-gps')?.checked;
    if (isGPS) addonCharge += 10 * diffDays;

    const isChild = document.getElementById('req-child')?.checked;
    if (isChild) addonCharge += 8 * diffDays;

    insuranceDisplay.textContent = `$${addonCharge}`;

    // Discount calculations
    let discountPct = 0;
    
    // Duration-based discount
    if (diffDays >= 10) {
        discountPct = 0.15; // 15% discount for long terms
    } else if (diffDays >= 5) {
        discountPct = 0.10; // 10% discount
    }

    // Promo code discount override
    const promoInput = document.getElementById('promo-code')?.value.toUpperCase().trim() || "";
    let appliedPromo = false;
    
    const offersDiscounts = {
        "WEEKEND10": 0.10,
        "FESTIVAL15": 0.15,
        "STUDENT12": 0.12,
        "CORP20": 0.20,
        "LONGTERM25": 0.25
    };

    if (promoInput && offersDiscounts[promoInput]) {
        discountPct = offersDiscounts[promoInput];
        appliedPromo = true;
    }

    const discountAmount = Math.round(baseSubtotal * discountPct);
    if (discountAmount > 0) {
        discountRow.style.display = 'flex';
        discountDisplay.textContent = `-$${discountAmount} (${discountPct * 100}%)`;
        if (appliedPromo) {
            showToast(`Promo Code ${promoInput} Applied!`, 'success');
        }
    } else {
        discountRow.style.display = 'none';
    }

    // Taxes (10%)
    const taxableSubtotal = (baseSubtotal + addonCharge) - discountAmount;
    const taxes = Math.round(taxableSubtotal * 0.10);
    taxDisplay.textContent = `$${taxes}`;

    // Total Amount
    const grandTotal = taxableSubtotal + taxes;
    totalDisplay.textContent = `$${grandTotal}`;
};

const saveBookingDraft = () => {
    const draft = {
        name: document.getElementById('cust-name').value,
        email: document.getElementById('cust-email').value,
        phone: document.getElementById('cust-phone').value,
        pickupLoc: document.getElementById('pickup-loc').value,
        pickupTime: document.getElementById('pickup-time').value,
        returnTime: document.getElementById('return-time').value,
        notes: document.getElementById('additional-notes').value,
        selectedCarId: localStorage.getItem('driveNestSelectedCarId')
    };
    localStorage.setItem('driveNestBookingDraft', JSON.stringify(draft));
};

const restoreBookingDraft = () => {
    const draft = JSON.parse(localStorage.getItem('driveNestBookingDraft'));
    if (draft) {
        if (document.getElementById('cust-name')) document.getElementById('cust-name').value = draft.name || "";
        if (document.getElementById('cust-email')) document.getElementById('cust-email').value = draft.email || "";
        if (document.getElementById('cust-phone')) document.getElementById('cust-phone').value = draft.phone || "";
        if (document.getElementById('pickup-loc')) document.getElementById('pickup-loc').value = draft.pickupLoc || "Airport Terminal 1";
        if (document.getElementById('pickup-time')) document.getElementById('pickup-time').value = draft.pickupTime || "10:00";
        if (document.getElementById('return-time')) document.getElementById('return-time').value = draft.returnTime || "10:00";
        if (document.getElementById('additional-notes')) document.getElementById('additional-notes').value = draft.notes || "";
    }
};

const validateBookingForm = () => {
    const name = document.getElementById('cust-name').value.trim();
    const email = document.getElementById('cust-email').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const pickupDate = document.getElementById('pickup-date').value;
    const returnDate = document.getElementById('return-date').value;

    if (!name || !email || !phone || !pickupDate || !returnDate) {
        showToast('Please fill out all required fields', 'danger');
        return false;
    }

    // Email Pattern Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast('Please enter a valid email address', 'danger');
        return false;
    }

    // Phone Validation (simple)
    const phoneRegex = /^\+?[0-9\s\-]{8,15}$/;
    if (!phoneRegex.test(phone)) {
        showToast('Please enter a valid phone number', 'danger');
        return false;
    }

    // Date logical check
    const pickD = new Date(pickupDate);
    const retD = new Date(returnDate);
    if (retD <= pickD) {
        showToast('Return date must be after pickup date', 'danger');
        return false;
    }

    return true;
};

const confirmBooking = () => {
    const code = 'DN-' + Math.floor(1000 + Math.random() * 9000) + '-' + String.fromCharCode(65 + Math.floor(Math.random() * 26));
    const name = document.getElementById('cust-name').value;
    const pickupDate = document.getElementById('pickup-date').value;
    const returnDate = document.getElementById('return-date').value;
    const total = document.getElementById('bill-total').textContent;

    const modal = createModalOverlay();
    modal.innerHTML = `
        <div class="modal-container glass-panel" style="max-width: 500px; text-align: center;">
            <div class="modal-body" style="padding: 3rem 2rem;">
                <i class="fa-solid fa-circle-check" style="font-size: 4rem; color: var(--status-available); margin-bottom: 1.5rem;"></i>
                <h3 style="font-size: 1.75rem; margin-bottom: 0.5rem;">Booking Confirmed!</h3>
                <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">Thank you, ${name}. Your rental code is <strong>${code}</strong>.</p>
                
                <div class="glass-panel" style="padding: 1.25rem; margin-bottom: 2rem; background: var(--bg-secondary); text-align: left; font-size: 0.95rem;">
                    <div style="margin-bottom: 0.5rem;">Vehicle: <strong>${currentBookingCar.brand} ${currentBookingCar.model}</strong></div>
                    <div style="margin-bottom: 0.5rem;">Pickup Date: <strong>${pickupDate}</strong></div>
                    <div style="margin-bottom: 0.5rem;">Return Date: <strong>${returnDate}</strong></div>
                    <div style="border-top: 1px solid var(--border-color); padding-top: 0.5rem; margin-top: 0.5rem; display: flex; justify-content: space-between;">
                        <span>Total Paid:</span> <strong style="color: var(--accent-primary);">${total}</strong>
                    </div>
                </div>
                
                <button class="btn btn-primary" onclick="finalizeBookingProcess()" style="width:100%;">Done</button>
            </div>
        </div>
    `;
    modal.classList.add('active');
};

const finalizeBookingProcess = () => {
    localStorage.removeItem('driveNestBookingDraft');
    closeModalOverlay();
    window.location.href = getHomeLink();
};

// ==========================================================================
// Offers Claim Logic
// ==========================================================================
const initOffersPage = () => {
    const codes = document.querySelectorAll('.offer-code');
    codes.forEach(c => {
        c.addEventListener('click', () => {
            const promo = c.dataset.code;
            navigator.clipboard.writeText(promo).then(() => {
                showToast(`Promo code ${promo} copied to clipboard!`, 'success');
                setTimeout(() => {
                    window.location.href = getPageLink('booking.html');
                }, 1000);
            });
        });
    });
};

// ==========================================================================
// Contact Form Submission Action
// ==========================================================================
const initContactPage = () => {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const subject = document.getElementById('contact-subject').value.trim();
            const message = document.getElementById('contact-msg').value.trim();

            if (!name || !email || !subject || !message) {
                showToast('Please fill in all contact fields', 'danger');
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showToast('Please enter a valid email address', 'danger');
                return;
            }

            showToast('Message sent successfully! We will get back to you shortly.', 'success');
            contactForm.reset();
        });
    }

    // Branch locations highlights
    const branchCards = document.querySelectorAll('.branch-card');
    branchCards.forEach(card => {
        card.addEventListener('click', () => {
            branchCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            
            // In a real-world project we would pan the map to this coordinate
            const city = card.querySelector('h4').textContent;
            showToast(`Focusing map on branch location: ${city}`, 'success');
        });
    });
};
