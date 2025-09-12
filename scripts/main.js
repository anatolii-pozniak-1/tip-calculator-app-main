import { formatToDecimal, formatToInteger } from './formats.js';
import TipsMediator from './mediator.js';

const tipsView = document.getElementById('tip-amount-value');
const totalView = document.getElementById('total-amount-value');
const resetButton = document.getElementById('reset-button');

const billInput = document.getElementById('bill');
const peopleInput = document.getElementById('people');
const peopleError = document.getElementById('people-error');
const tipOptions = document.getElementById('tip-options');
const tipCustom = document.getElementById('tip-custom')

tipCustom.checked = true;
const mediator = new TipsMediator(tipsView, totalView, resetButton);

/* Event Listeners */
billInput.addEventListener('input', (event) => {
    let value = formatToDecimal(event.target);
    mediator.notify(TipsMediator.BillChangedEvent, value);
});

peopleInput.addEventListener('input', (event) => {
    let value = formatToInteger(event.target);

    if (value === 0) {
        event.target.classList.add("error");
    } else {
        event.target.classList.remove("error");
    }

    mediator.notify(TipsMediator.PersonsChangedEvent, value);
});

tipOptions.addEventListener('change', function (event) {
    const tipValue = event.target.value;
    mediator.notify(TipsMediator.TipsChangedEvent, parseFloat(tipValue) || 0.0);
});

resetButton.addEventListener('click', () => {
    mediator.notify(TipsMediator.ResetEvent, 0);
    billInput.value = '';
    peopleInput.value = '';
    tipOptions.querySelector('input[type="radio"]:checked').checked = false;
});