
const reviews = [
    {
        name: "Анна Иванова",
        course: "Курс испанского",
        text: "Отличная школа! Очень нравится преподаватель, занятия проходят легко и интересно.",
        img: "img/avatar1.jpg" 
    },
    {
        name: "Дмитрий Смирнов",
        course: "Бизнес-английский",
        text: "Очень удобный график. Занимаюсь индивидуально, прогресс чувствуется уже через месяц!",
        img: "img/avatar2.jpg" 
    },
    {
        name: "Елена Попова",
        course: "Китайский язык",
        text: "Сдала экзамен на отлично! Огромное спасибо педагогам за терпение и качественную подготовку.",
        img: "img/avatar3.jpg" 
    }
];

let currentIndex = 0;

// 2. Находим элементы на странице по их ID
const nameEl = document.getElementById('rev-name');
const courseEl = document.getElementById('rev-course');
const textEl = document.getElementById('rev-text');
const avatarEl = document.getElementById('rev-avatar'); 


function showReview(index) {
    nameEl.textContent = reviews[index].name;
    courseEl.textContent = reviews[index].course;
    textEl.textContent = reviews[index].text;
    avatarEl.src = reviews[index].img;
}

document.getElementById('btn-prev').addEventListener('click', () => {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = reviews.length - 1;
    }
    showReview(currentIndex);
});


document.getElementById('btn-next').addEventListener('click', () => {
    currentIndex++;
    if (currentIndex >= reviews.length) {
        currentIndex = 0;
    }
    showReview(currentIndex);
});