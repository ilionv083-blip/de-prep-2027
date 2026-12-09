document.addEventListener('DOMContentLoaded', () => {

    const track = document.querySelector('.slider__track');
    

    if (!track) return; 

    let index = 0;
    const slides = track.children.length;
    const dots = document.querySelectorAll('.slider__dot');
    const prevBtn = document.querySelector('.slider__prev');
    const nextBtn = document.querySelector('.slider__next');
    const box = document.querySelector('.slider');

    function go(i) {
        index = (i + slides) % slides;
        track.style.transform = 'translateX(-' + index * 100 + '%)';
        dots.forEach((d, k) => d.classList.toggle('active', k === index));
    }


    if (prevBtn) prevBtn.addEventListener('click', () => go(index - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => go(index + 1));
    dots.forEach((d, k) => d.addEventListener('click', () => go(k)));


    let timer = setInterval(() => go(index + 1), 4000);
    
    if (box) {
        box.addEventListener('mouseenter', () => clearInterval(timer));
        box.addEventListener('mouseleave', () => {
            clearInterval(timer);
            timer = setInterval(() => go(index + 1), 4000);
        });
    }
});