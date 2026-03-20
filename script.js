document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Smooth Scroll Entrance ---
    const observerOptions = {
        threshold: 0.1
    };

    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Apply to features and gallery items
    const animateElements = document.querySelectorAll('.feature, .gallery-item, #mission');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        fadeInObserver.observe(el);
    });

    // --- 2. Image Gallery Lightbox ---
    const galleryImages = document.querySelectorAll('.gallery-item img');

    // Create Lightbox Container
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    // Style the lightbox overlay via JS for simplicity
    Object.assign(lightbox.style, {
        position: 'fixed', zIndex: '1000', top: '0', left: '0',
        width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.8)',
        display: 'none', justifyContent: 'center', alignItems: 'center',
        cursor: 'pointer', transition: 'opacity 0.4s ease'
    });
    document.body.appendChild(lightbox);

    const lightboxImg = document.createElement('img');
    lightboxImg.style.maxWidth = '80%';
    lightboxImg.style.maxHeight = '80%';
    lightboxImg.style.borderRadius = '10px';
    lightboxImg.style.boxShadow = '0 0 20px rgba(0,0,0,0.5)';
    lightbox.appendChild(lightboxImg);

    galleryImages.forEach(image => {
        image.style.cursor = 'zoom-in';
        image.addEventListener('click', () => {
            lightboxImg.src = image.src;
            lightbox.style.display = 'flex';
            setTimeout(() => { lightbox.style.opacity = '1'; }, 10);
        });
    });

    lightbox.addEventListener('click', () => {
        lightbox.style.opacity = '0';
        setTimeout(() => { lightbox.style.display = 'none'; }, 400);
    });

    // --- 3. Button Click Ripple Effect ---
    const buttons = document.querySelectorAll('nav a, footer p');
    buttons.forEach(btn => {
        btn.addEventListener('mousedown', function (e) {
            this.style.transform = 'scale(0.95)';
            this.style.transition = 'transform 0.1s';
        });
        btn.addEventListener('mouseup', function (e) {
            this.style.transform = 'scale(1)';
        });
    });
});