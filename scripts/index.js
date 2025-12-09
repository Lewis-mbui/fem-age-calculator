const submitButton = document.querySelector('.js-button');
const years = document.querySelector('.js-years');
const months = document.querySelector('.js-months');
const days = document.querySelector('.js-days');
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

// VALIDATION
function checkRequiredFields() {
  Object.values(inputs).forEach((input) => {
    if (!input.value) showError(input, 'This field is required');
    else removeError(input);
  });
}

// EVENT LISTENERS
Object.values(inputs).forEach((input) => {
  input.addEventListener('input', () => {
    if (!input.value) input.value = '';
  })
});


form.addEventListener('submit', (e) => {
  e.preventDefault();
  checkRequiredFields();
})