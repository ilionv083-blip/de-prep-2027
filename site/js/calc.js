const PRICE = {45: 1100, 60: 1400, 90: 1900}; 
const TARIFF = {value: 1, comfort: 1.35, power: 1.8}; 

function calc() {

    const dur = +document.querySelector('#duration').value;
    const count = +document.querySelector('#count').value || 0; 
    

    const tariffInput = document.querySelector('input[name="tariff"]:checked');
    const tariff = tariffInput ? tariffInput.value : 'value';


    const total = Math.round(PRICE[dur] * count * TARIFF[tariff]);
    
   
    document.querySelector('#total').textContent = 
        new Intl.NumberFormat('ru-RU').format(total) + ' ₽';
}

document.querySelectorAll('#duration, #count, input[name="tariff"]')
    .forEach(el => el.addEventListener('input', calc));


calc();