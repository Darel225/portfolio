// ====================================
// PROJET PORTFOLIO - JAVASCRIPT
// Interactions simples mais professionnelles
// ====================================

/**
 * Fonction principale exécutée au chargement du DOM
 * Cette approche garantit que tous les éléments HTML sont disponibles
 */
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialisation de toutes les fonctionnalités
    initSkillBars();
    initSmoothScroll();
    initNavigationHighlight();
    initCardAnimations();
    
    console.log('Portfolio chargé avec succès');
});


// ====================================
// ANIMATION DES BARRES DE COMPÉTENCES
// ====================================

/**
 * Anime les barres de progression lorsque la section devient visible
 * Utilise l'Intersection Observer API pour détecter la visibilité
 */
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    // Configuration de l'observer pour détecter quand les barres sont visibles
    const observerOptions = {
        threshold: 0.5, // Déclenche quand 50% de l'élément est visible
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            // Si l'élément est visible et n'a pas encore été animé
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const progressBar = entry.target;
                const targetWidth = progressBar.getAttribute('data-progress');
                
                // Animer la largeur de la barre
                setTimeout(() => {
                    progressBar.style.width = targetWidth + '%';
                    progressBar.classList.add('animated');
                }, 100);
            }
        });
    }, observerOptions);
    
    // Observer chaque barre de compétence
    skillBars.forEach(bar => observer.observe(bar));
}


// ====================================
// SCROLL FLUIDE POUR LA NAVIGATION
// ====================================

/**
 * Ajoute un comportement de scroll fluide personnalisé
 * Améliore l'expérience utilisateur lors de la navigation
 */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Vérifier si le lien pointe vers une ancre de la page
            const href = this.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault(); // Empêcher le comportement par défaut
                
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    // Calculer la position avec offset pour l'en-tête fixe
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight - 20;
                    
                    // Scroll fluide vers la section
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}


// ====================================
// MISE EN SURBRILLANCE DE LA NAVIGATION ACTIVE
// ====================================

/**
 * Met en surbrillance le lien de navigation correspondant à la section visible
 * Améliore l'orientation de l'utilisateur sur la page
 */
function initNavigationHighlight() {
    const sections = document.querySelectorAll('.section, .hero');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Observer les sections pour détecter celle qui est visible
    const observerOptions = {
        threshold: 0.3, // Considère la section active si 30% est visible
        rootMargin: '-100px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                
                // Retirer la classe active de tous les liens
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    
                    // Ajouter la classe active au lien correspondant
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    // Observer toutes les sections
    sections.forEach(section => {
        if (section.id) {
            observer.observe(section);
        }
    });
}


// ====================================
// ANIMATIONS AU SURVOL DES CARTES
// ====================================

/**
 * Ajoute des interactions subtiles aux cartes de passion
 * Améliore l'engagement visuel sans être trop chargé
 */
function initCardAnimations() {
    const cards = document.querySelectorAll('.passion-card');
    
    cards.forEach(card => {
        // Animation à l'entrée de la souris
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
        
        // Réinitialisation à la sortie de la souris
        card.addEventListener('mouseleave', function() {
            this.style.transition = 'all 0.3s ease';
        });
        
        // Effet de "click" léger pour le feedback tactile (mobile)
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}


// ====================================
// FONCTIONNALITÉ BONUS : THÈME SOMBRE (Optionnel)
// ====================================

/**
 * Cette fonction peut être activée ultérieurement pour ajouter un toggle thème clair/sombre
 * Décommentez et ajoutez un bouton dans le HTML pour l'utiliser
 */
/*
function initThemeToggle() {
    const toggleButton = document.getElementById('theme-toggle');
    
    if (toggleButton) {
        toggleButton.addEventListener('click', function() {
            document.body.classList.toggle('dark-theme');
            
            // Sauvegarder la préférence dans le localStorage
            const isDark = document.body.classList.contains('dark-theme');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
        
        // Charger le thème sauvegardé au démarrage
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
        }
    }
}
*/


// ====================================
// GESTION DES ERREURS GLOBALES
// ====================================

/**
 * Gestion basique des erreurs JavaScript
 * Utile pour le débogage en développement
 */
window.addEventListener('error', function(e) {
    console.error('Erreur détectée:', e.message);
    // En production, vous pourriez envoyer cette erreur à un service de monitoring
});


// ====================================
// PERFORMANCE : LAZY LOADING DES IMAGES (Si vous en ajoutez)
// ====================================

/**
 * Si vous ajoutez des images plus tard, cette fonction optimise leur chargement
 * Les images ne se chargent que lorsqu'elles deviennent visibles
 */
/*
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}
*/