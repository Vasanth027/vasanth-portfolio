document.documentElement.classList.add('js');
const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (event.target !== menu && !nav.contains(event.target)) toggleMenu(false);
});
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
function updateSection() {
  const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const current = bottom ? sections.at(-1) : sections.filter(s => s.getBoundingClientRect().top <= 110).pop();
  links.forEach(link => {
    if (current && link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateSection, {passive:true});
window.addEventListener('resize', updateSection);
updateSection();

let feedbackTimer;
document.querySelector('#copy').addEventListener('click', async () => {
  const email = document.querySelector('.email-link').href.split('?')[0].slice(7);
  const feedback = document.querySelector('#feedback');
  try {
    await navigator.clipboard.writeText(email);
    feedback.textContent = 'Email copied';
  } catch {
    feedback.textContent = email;
  }
  clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => { feedback.textContent = ''; }, 5000);
});
