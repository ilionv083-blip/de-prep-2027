
const RE_FIO = /^[А-Яа-яЁё\s]+$/; 
const RE_PHONE = /^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/; 
const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;


const form = document.getElementById('signup');
const fio = document.getElementById('fio');
const phone = document.getElementById('phone');
const email = document.getElementById('email');
const course = document.getElementById('course');
const consent = document.getElementById('consent');


phone.addEventListener('input', () => {
    let d = phone.value.replace(/\D/g, ''); 
    if (d[0] === '8') d = '7' + d.slice(1); 
    if (d[0] !== '7') d = '7' + d; 
    d = d.slice(0, 11); 
    
    let out = '+7';
    if (d.length > 1) out += '(' + d.slice(1, 4);
    if (d.length >= 4) out += ')';
    if (d.length > 4) out += '-' + d.slice(4, 7);
    if (d.length > 7) out += '-' + d.slice(7, 9);
    if (d.length > 9) out += '-' + d.slice(9, 11);
    
    phone.value = out;
});


function setError(input, msg) {
    const field = input.closest('.field');
    field.classList.toggle('field--error', Boolean(msg));
    field.querySelector('.field__error').textContent = msg || '';
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
}


function validate() {
    let ok = true;
    
    if (!RE_FIO.test(fio.value.trim())) { 
        setError(fio, 'Только кириллица и пробелы'); 
        ok = false; 
    } else setError(fio);

    if (!RE_PHONE.test(phone.value)) { 
        setError(phone, 'Формат +7(XXX)-XXX-XX-XX'); 
        ok = false; 
    } else setError(phone);

    if (!RE_EMAIL.test(email.value.trim())) { 
        setError(email, 'Некорректный e-mail'); 
        ok = false; 
    } else setError(email);

    if (!course.value) { 
        setError(course, 'Выберите курс'); 
        ok = false; 
    } else setError(course);

    if (!consent.checked) { 
        setError(consent, 'Необходимо согласие'); 
        ok = false; 
    } else setError(consent);

    return ok;
}


async function sendToServer() {
    try {
        const res = await fetch('server/save.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                fio: fio.value.trim(),
                phone: phone.value,
                email: email.value.trim(),
                course_id: +course.value
            })
        });
        
        const data = await res.json();
        
        if (data.ok) {
            alert('Вы успешно записаны! Наш менеджер свяжется с вами.');
            form.reset();
            [fio, phone, email, course, consent].forEach(el => setError(el));
        } else {
            Object.entries(data.errors).forEach(([key, msg]) => {
                let fieldEl = key === 'course' ? course : document.getElementById(key);
                if (fieldEl) setError(fieldEl, msg);
            });
        }
    } catch (err) {
        alert('Сервер недоступен. Попробуйте еще раз.');
    }
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return; 
    sendToServer(); 
});