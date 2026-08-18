/**
 * OlivesMaroc - JavaScript Principal
 * Gestion des interactions utilisateur
 */

document.addEventListener('DOMContentLoaded', function() {
    // =============================================
    // PRIX DES PRODUITS
    // =============================================

    // Prix intégrés directement (depuis votre fichier Excel)
    const PRIX = {
        'OVE': { prix: 115, unite: '5kg' },
        'OVR': { prix: 120, unite: '5kg' },
        'OVD': { prix: 120, unite: '5kg' },
        'OVCaB': { prix: 120, unite: '5kg' },
        'OVCaBC': { prix: 120, unite: '5kg' },
        'OVCktM': { prix: 95, unite: '5kg' },
        'OTR': { prix: 115, unite: '5kg' },
        'ONFG': { prix: 125, unite: '5kg' },
        'ONFGD': { prix: null, unite: '5kg' },
        'ONSS': { prix: 125, unite: '5kg' },
        'ONR': { prix: 165, unite: '5kg' },
        'Hr': { prix: 60, unite: '5kg' },
        'HrD': { prix: 60, unite: '5kg' },
        'Cor': { prix: 100, unite: '5kg' },
        'Ctr': { prix: 60, unite: '5kg' },
        'Ail': { prix: null, unite: '5kg' },
        'Oig': { prix: null, unite: '5kg' },
        'Pim': { prix: null, unite: '5kg' },
        'CPR': { prix: 115, unite: '5kg' }
    };

    // Appliquer les prix aux produits
    function appliquerPrix() {
        document.querySelectorAll('[data-code]').forEach(element => {
            const code = element.getAttribute('data-code');
            const produit = PRIX[code];

            if (produit) {
                const prixElement = element.querySelector('.produit-price');
                if (prixElement) {
                    if (produit.prix !== null) {
                        prixElement.innerHTML = `${produit.prix} DH <span>/ ${produit.unite}</span>`;
                    } else {
                        prixElement.innerHTML = `<span class="prix-sur-demande">Sur demande</span>`;
                    }
                }
            }
        });
        console.log('Prix appliqués avec succès');
    }

    // Appliquer les prix
    appliquerPrix();

    // =============================================
    // MODAL PRODUIT
    // =============================================
    const modal = document.getElementById('modalProduit');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalPrice = document.getElementById('modalPrice');
    const modalWhatsapp = document.getElementById('modalWhatsapp');
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = document.querySelector('.modal-overlay');

    // Ouvrir la modale au clic sur l'image d'un produit
    document.querySelectorAll('.produit-card .produit-image').forEach(imageContainer => {
        imageContainer.style.cursor = 'pointer';
        imageContainer.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            const card = this.closest('.produit-card');
            const img = this.querySelector('img');
            const name = card.querySelector('.produit-name').textContent;
            const description = card.querySelector('.produit-description').textContent;
            const price = card.querySelector('.produit-price').innerHTML;
            const whatsappLink = card.querySelector('.btn-whatsapp').href;

            if (modal && img) {
                modalImage.src = img.src;
                modalImage.alt = img.alt;
                modalTitle.textContent = name;
                modalDescription.textContent = description;
                modalPrice.innerHTML = price;
                modalWhatsapp.href = whatsappLink;

                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Fermer la modale
    function closeModal() {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }

    // Fermer avec la touche Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // =============================================
    // MENU MOBILE
    // =============================================
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');
        });

        // Fermer le menu quand on clique sur un lien
        const navItems = navLinks.querySelectorAll('a');
        navItems.forEach(item => {
            item.addEventListener('click', function() {
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            });
        });

        // Fermer le menu quand on clique en dehors
        document.addEventListener('click', function(e) {
            if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        });
    }

    // =============================================
    // HEADER SCROLL EFFECT
    // =============================================
    const header = document.getElementById('header');

    if (header) {
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', function() {
            const currentScrollY = window.scrollY;

            if (currentScrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            lastScrollY = currentScrollY;
        });
    }

    // =============================================
    // FILTRAGE DES PRODUITS
    // =============================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const produitCards = document.querySelectorAll('.produit-card[data-category]');

    if (filterBtns.length > 0 && produitCards.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Retirer la classe active de tous les boutons
                filterBtns.forEach(b => b.classList.remove('active'));
                // Ajouter la classe active au bouton cliqué
                this.classList.add('active');

                const filter = this.getAttribute('data-filter');

                produitCards.forEach(card => {
                    if (filter === 'all') {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 50);
                    } else if (card.getAttribute('data-category') === filter) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // =============================================
    // SMOOTH SCROLL POUR LES ANCRES
    // =============================================
    const anchors = document.querySelectorAll('a[href^="#"]');

    anchors.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // =============================================
    // ANIMATION AU SCROLL (INTERSECTION OBSERVER)
    // =============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observer les éléments à animer
    const animateElements = document.querySelectorAll('.avantage-card, .produit-card, .temoignage-card, .value-card, .timeline-item');

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Ajouter le style pour l'animation
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // =============================================
    // LAZY LOADING DES IMAGES
    // =============================================
    const lazyImages = document.querySelectorAll('img[data-src]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback pour les navigateurs plus anciens
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    }

    // =============================================
    // TRACKING WHATSAPP CLICKS (ANALYTICS)
    // =============================================
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');

    whatsappLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Ici vous pouvez ajouter votre code de tracking
            // Exemple avec Google Analytics:
            // gtag('event', 'click', {
            //     'event_category': 'WhatsApp',
            //     'event_label': this.href
            // });

            console.log('WhatsApp click tracked:', this.href);
        });
    });

    // =============================================
    // TOOLTIP WHATSAPP FLOTTANT
    // =============================================
    const whatsappFloat = document.querySelector('.whatsapp-float');

    if (whatsappFloat) {
        // Afficher le tooltip après quelques secondes
        setTimeout(() => {
            const tooltip = whatsappFloat.querySelector('.whatsapp-tooltip');
            if (tooltip) {
                tooltip.style.opacity = '1';
                tooltip.style.visibility = 'visible';

                // Masquer le tooltip après 5 secondes
                setTimeout(() => {
                    tooltip.style.opacity = '0';
                    tooltip.style.visibility = 'hidden';
                }, 5000);
            }
        }, 3000);
    }

    // =============================================
    // GESTION DES HASH URLS (ANCRES)
    // =============================================
    if (window.location.hash) {
        const hash = window.location.hash;
        const target = document.querySelector(hash);

        if (target) {
            setTimeout(() => {
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }, 100);
        }
    }

    // =============================================
    // PRÉCHARGEMENT DES IMAGES CRITIQUES
    // =============================================
    function preloadImages(urls) {
        urls.forEach(url => {
            const img = new Image();
            img.src = url;
        });
    }

    // Précharger les images importantes (à remplacer par vos vraies images)
    // preloadImages([
    //     'images/hero-olives.jpg',
    //     'images/olives-vertes.jpg',
    //     'images/olives-noires.jpg'
    // ]);

    // =============================================
    // COMPTEUR ANIMÉ (STATS)
    // =============================================
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start) + '+';
            }
        }, 16);
    }

    const statNumbers = document.querySelectorAll('.stat-number');

    if (statNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const text = entry.target.textContent;
                    const number = parseInt(text.replace(/\D/g, ''));

                    if (!isNaN(number) && number > 0) {
                        entry.target.textContent = '0+';
                        animateCounter(entry.target, number);
                    }

                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach(stat => statsObserver.observe(stat));
    }

    // =============================================
    // VALIDATION ET AMÉLIORATION UX
    // =============================================

    // Ajouter aria-current pour la navigation
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navCurrentLink = document.querySelector(`.nav-links a[href="${currentPage}"]`);

    if (navCurrentLink) {
        navCurrentLink.setAttribute('aria-current', 'page');
    }

    // Focus visible pour l'accessibilité
    document.body.addEventListener('mousedown', () => {
        document.body.classList.add('using-mouse');
    });

    document.body.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.remove('using-mouse');
        }
    });

    // Style pour focus visible
    const focusStyle = document.createElement('style');
    focusStyle.textContent = `
        body.using-mouse *:focus {
            outline: none;
        }
        body:not(.using-mouse) *:focus {
            outline: 2px solid var(--vert-olive);
            outline-offset: 2px;
        }
    `;
    document.head.appendChild(focusStyle);

    console.log('OlivesMaroc - Site initialisé avec succès');
});
