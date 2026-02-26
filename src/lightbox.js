(() => {
    const backdrop = document.createElement('div');
    backdrop.className = 'lightbox-backdrop';
    backdrop.innerHTML = '<img class="lightbox-image" alt="Apercu">';

    document.addEventListener('DOMContentLoaded', () => {
        document.body.appendChild(backdrop);
    });

    const getImage = () => backdrop.querySelector('.lightbox-image');

    const openLightbox = (src, altText) => {
        const image = getImage();
        if (!image) {
            return;
        }
        image.src = src;
        image.alt = altText || 'Apercu';
        backdrop.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        const image = getImage();
        if (image) {
            image.removeAttribute('src');
        }
        backdrop.classList.remove('open');
        document.body.style.overflow = '';
    };

    document.addEventListener('click', (event) => {
        const target = event.target;
        if (!(target instanceof Element)) {
            return;
        }
        const image = target.closest('.gallery img');
        if (image) {
            event.preventDefault();
            openLightbox(image.getAttribute('src'), image.getAttribute('alt'));
            return;
        }
        if (target === backdrop) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && backdrop.classList.contains('open')) {
            closeLightbox();
        }
    });
})();
