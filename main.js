// ASCII floating letters
const characters = ['#', '@', '&', '%', '$', '+', '*', '=', '?', '!', '^'];
const colors = ['#ff6', '#f66', '#6f6', '#6ff', '#f6f', '#ccc'];

function createAsciiChar() {
  const span = document.createElement('span');
  span.className = 'ascii';
  span.innerText = characters[Math.floor(Math.random() * characters.length)];
  span.style.left = `${Math.random() * 100}vw`;
  span.style.top = `${Math.random() * 100}vh`;
  span.style.color = colors[Math.floor(Math.random() * colors.length)];
  span.style.fontSize = `${Math.random() * 1.5 + 0.5}rem`;
  span.style.animationDuration = `${Math.random() * 20 + 10}s`;
  document.getElementById('ascii-container').appendChild(span);
}
for (let i = 0; i < 150; i++) createAsciiChar();

// Smooth scroll
const grid = document.querySelector('.grid');
const introSection = document.querySelector('.intro-section');
const arrow = document.getElementById('scroll-down-arrow');

arrow.addEventListener('click', () => {
  window.scrollTo({ top: introSection.offsetHeight, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY;
  const triggerPoint = introSection.offsetHeight / 2;
  grid.classList.toggle('visible', scrollPos > triggerPoint);
});

// Expand/Collapse
document.querySelectorAll('.expand-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const wrapper = btn.closest('.canvas-wrapper');
    wrapper.classList.add('expanded');
    window.dispatchEvent(new Event('resize'));
  });
});
document.querySelectorAll('.collapse-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const wrapper = btn.closest('.canvas-wrapper');
    wrapper.classList.remove('expanded');
    window.dispatchEvent(new Event('resize'));
  });
});

// Optional: wrap intro text letters (if using animation later)
function wrapLetters(id) {
  const el = document.getElementById(id);
  const text = el.innerText;
  el.innerHTML = '';
  text.split('').forEach(char => {
    const span = document.createElement('span');
    span.classList.add('letter-span');
    span.innerText = char === ' ' ? '\u00A0' : char;
    el.appendChild(span);
  });
}
wrapLetters('hello-text');
wrapLetters('desc-text');
