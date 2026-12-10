const dialog = document.querySelector('#booking');
const form = document.querySelector('#booking-form');
const status = document.querySelector('.form-status');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.header nav');
let bookingTrigger;
const today = new Date();
form.elements.date.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
document.querySelectorAll('[data-book]').forEach(button => {
  button.addEventListener('click', () => {
    bookingTrigger = button;
    if (button.dataset.service) form.elements.service.value = button.dataset.service;
    if (button.dataset.master) form.elements.master.value = button.dataset.master;
    status.textContent = '';
    dialog.showModal();
    document.body.classList.add('modal-open');
  });
});
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  bookingTrigger?.focus();
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const selection = Object.fromEntries(new FormData(form));
  try {
    localStorage.setItem('takt-visit-preference', JSON.stringify(selection));
    status.textContent = `${selection.name}, выбор сохранён на этом устройстве. ${selection.service}, ${selection.master.toLowerCase() === 'любой мастер' ? 'любой мастер' : 'мастер ' + selection.master}, ${new Date(selection.date + 'T12:00:00').toLocaleDateString('ru-RU')}. Визит ещё не подтверждён.`;
  } catch {
    status.textContent = 'Браузер запретил сохранение. Ваш выбор остаётся в форме до закрытия страницы.';
  }
});
menu.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!expanded));
  menu.textContent = expanded ? 'Меню' : 'Закрыть';
  nav.classList.toggle('open', !expanded);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', 'false');
  menu.textContent = 'Меню';
  nav.classList.remove('open');
}));
const comparison = document.querySelector('.compare');
const comparisonSlider = document.querySelector('#compare-slider');

function updateComparison(position) {
  comparisonSlider.value = String(position);
  comparison.style.setProperty('--position', `${position}%`);
  comparisonSlider.setAttribute('aria-valuetext', `До ${position}%, после ${100 - position}%`);
}

comparisonSlider.addEventListener('input', event => {
  updateComparison(Number(event.target.value));
});

document.querySelectorAll('[data-comparison-position]').forEach(button => {
  button.addEventListener('click', () => {
    updateComparison(Number(button.dataset.comparisonPosition));
  });
});

const reviewExamples = [
  {
    category: 'Первый визит',
    quote: '«Перед сеансом мы обсудили мои пожелания. Мастер объясняла, что будет делать, и спрашивала об ощущениях. Мне было комфортно».',
  },
  {
    category: 'Знакомство с мастером',
    quote: '«Было важно выбрать своего специалиста. На первом визите получилось задать все вопросы и спокойно познакомиться с процедурой».',
  },
  {
    category: 'Атмосфера студии',
    quote: '«Понравились тёплый свет и уютный кабинет. Получилось выделить время для себя и провести этот час без спешки».',
  },
];
let currentReview = 0;
const reviewButtons = document.querySelectorAll('[data-review]');

function showReview(index) {
  currentReview = index;
  document.querySelector('#review-category').textContent = reviewExamples[index].category;
  document.querySelector('#review-quote').textContent = reviewExamples[index].quote;
  reviewButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(Number(button.dataset.review) === index));
  });
}

reviewButtons.forEach(button => {
  button.addEventListener('click', () => showReview(Number(button.dataset.review)));
});
document.querySelector('#next-review').addEventListener('click', () => {
  showReview((currentReview + 1) % reviewExamples.length);
});
