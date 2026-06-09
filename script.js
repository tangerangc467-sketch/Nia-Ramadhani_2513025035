/**
 * Nia's Portfolio Engine (Safe Local Run Version)
 */
document.addEventListener('DOMContentLoaded', () => {

    // 1. SCROLL DETECTOR UNTUK MENGAKTIFKAN MENU DOCK
    const sections = document.querySelectorAll('section');
    const dockLinks = document.querySelectorAll('.dock-link');

    window.addEventListener('scroll', () => {
        let activeSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= (sectionTop - 200)) {
                activeSectionId = section.getAttribute('id');
            }
        });
        dockLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(activeSectionId)) {
                link.classList.add('active');
            }
        });
    });

    // 2. ANIMASI KARTU MUNCUL HALUS (FADE IN ON SCROLL)
    const fadeElements = document.querySelectorAll('.visual-fade');
    const checkScrollAnimation = () => {
        const triggerPoint = window.innerHeight * 0.85;
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < triggerPoint) {
                element.classList.add('appear');
            }
        });
    };
    checkScrollAnimation();
    window.addEventListener('scroll', checkScrollAnimation);

    // 3. LIGHTBOX MODAL UNTUK GALERI FOTO
    const lightboxModal = document.getElementById('customLightbox');
    const lightboxImg = document.getElementById('lightboxMainImage');
    const lightboxDesc = document.getElementById('lightboxDescriptionText');
    const closeBtn = document.querySelector('.close-btn-lightbox');
    const galleryItems = document.querySelectorAll('.mosaic-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const innerImg = item.querySelector('img');
            const itemCaption = item.getAttribute('data-caption');
            lightboxImg.src = innerImg.src;
            lightboxDesc.textContent = itemCaption;
            lightboxModal.style.display = 'flex';
        });
    });

    closeBtn.addEventListener('click', () => { lightboxModal.style.display = 'none'; });
    lightboxModal.addEventListener('click', (event) => {
        if (event.target === lightboxModal) { lightboxModal.style.display = 'none'; }
    });
});