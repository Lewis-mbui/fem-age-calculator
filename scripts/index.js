// const dateInfo = getDateInfo();
// console.log(dateInfo);

const submitButton = document.querySelector('.js-button');
const yearsTag = document.querySelector('.js-years');
const monthsTag = document.querySelector('.js-months');
const daysTag = document.querySelector('.js-days');
const form = document.querySelector('.form');


const inputs = {
  dayInput: document.querySelector('.js-day'),
  monthInput: document.querySelector('.js-month'),
  yearInput: document.querySelector('.js-year')
}

// UTILITY FUNCTIONS
function showError(elem, message) {
  const formControl = elem.closest('.form-control');
  const errorTag = formControl.querySelector('.error-message');
  formControl.classList.add('error');
  errorTag.innerText = message;
}

function removeError(elem) {
  const formControl = elem.closest('.form-control');
  const errorTag = formControl.querySelector('.error-message');

  formControl.classList.remove('error');
  errorTag.innerText='';
}

function getDateInfo() {
  const d = new Date();
  const day = d.getDate();
  const month = d.getMonth() + 1;
  const year = d.getFullYear();

  return {day, month, year};
}

function calculateAge() {
  const birthDay = Number(inputs.dayInput.value);
  const birthMonth = Number(inputs.monthInput.value) - 1;
  const birthYear = Number(inputs.yearInput.value);
  const today = new Date();

  let years = today.getFullYear() - birthYear;
  let months = today.getMonth() - birthMonth;
  let days = today.getDate() - birthDay;

  console.log(today.getMonth(), birthMonth);

  if (months < 0) {
    months += 12;
    years--;
  }

  if (days < 0) {
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
    months--;
  }

  return {years, months, days};
}

function showAge(years, months, days) {
  let y = 0, m = 0, d = 0;

  setInterval(() => {
    if (y > years) return;
    yearsTag.innerText = (y.toString()).padStart(2, 0);
    y++;
  }, 1);

  setInterval(() => {
    if (m > months) return;
    monthsTag.innerText = (m.toString()).padStart(2, 0);
    m++;
  }, 1);

  setInterval(() => {
    if (d > days) return;
    daysTag.innerText = (d.toString()).padStart(2, 0);
    d++;
  }, 1);
}

function clearAge() {
  yearsTag.innerText = '--';
  monthsTag.innerText = '--';
  daysTag.innerText = '--';
}

// VALIDATION
function checkRequiredFields() {
  Object.values(inputs).forEach((input) => {
    if (!input.value) showError(input, 'This field is required');
    else removeError(input);
  });
}

function checkDay() {
  const dayVal = Number(inputs.dayInput.value);

  if (dayVal > 31 || dayVal <= 0) 
    showError(inputs.dayInput, 'Must be a valid day');
}

function checkMonth() {
  const monthVal = Number(inputs.monthInput.value);

  if (monthVal > 12 || monthVal <= 0) 
    showError(inputs.monthInput, 'Must be a valid month');
}

function checkYear() {
  const yearVal = Number(inputs.yearInput.value);
  const monthVal = Number(inputs.monthInput.value);
  const dayVal = Number(inputs.dayInput.value);
  
  const {day, month, year} = getDateInfo();

  if (
    (yearVal > year) ||
    (yearVal === year && monthVal > month) ||
    (yearVal === year && monthVal === month && dayVal > day)
  )
    showError(inputs.yearInput, 'Must be in the past');
}

// EVENT LISTENERS
Object.values(inputs).forEach((input) => {
  input.addEventListener('input', () => {
    if (!input.value) input.value = '';
  })
});


form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearAge();

  checkRequiredFields();
  checkDay();
  checkMonth();
  checkYear();

  const allFieldsValid = Object.values(inputs).every((input) => {
    const formControl = input.closest('.form-control');

    return (!formControl.classList.contains('error'));
  })

  if (allFieldsValid) {
    console.log('all fields valid');
    const {years, months, days} = calculateAge();
    showAge(years, months, days);
    submitButton.disabled = true;

    setTimeout(() => {
      submitButton.disabled = false;
    }, 2000)
  } else {
    return;
  }
})