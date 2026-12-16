// Treat empty contact fields as labels until a destination is supplied.
for (const link of document.querySelectorAll('.socials a[href=""]')) {
  link.removeAttribute('href');
  link.title = 'Coming soon';
}
const page = document.body;
const theme = document.querySelector('#theme');
theme.onclick = () => {
  const dark = page.classList.toggle('dark');
  theme.setAttribute('aria-pressed', dark);
  theme.textContent = dark ? '☀' : '☾';
};

const links = [...document.querySelectorAll('aside nav a')];
function updateNavigation() {
  if (!page.classList.contains('academic')) return;
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  let current = links[0];
  for (const link of links) {
    if (bottom || document.querySelector(link.hash).getBoundingClientRect().top <= 110) current = link;
  }
  for (const link of links) {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', updateNavigation, {passive:true});
window.addEventListener('resize', updateNavigation);
updateNavigation();
