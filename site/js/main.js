
const burgerBtn = document.getElementById('burger-btn');
const mainNav = document.getElementById('main-nav');


if (burgerBtn) {
    burgerBtn.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });
}