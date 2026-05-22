document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const headerContent = document.querySelector('.header-content');

    if (mobileMenuToggle && headerContent) {
        mobileMenuToggle.addEventListener('click', () => {
            headerContent.classList.toggle('mobile-menu-open');
        });
    }
});
