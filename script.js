const body=document.body;
const menuToggle=document.getElementById('menuToggle');
const navLinks=document.getElementById('navLinks');
const themeToggle=document.getElementById('themeToggle');

menuToggle?.addEventListener('click',()=>{
  const open=navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded',String(open));
});

document.querySelectorAll('.nav-links a').forEach(link=>link.addEventListener('click',()=>navLinks.classList.remove('open')));

const savedTheme=localStorage.getItem('portfolio-theme');
if(savedTheme==='light') body.classList.add('light');
function updateThemeIcon(){themeToggle.textContent=body.classList.contains('light')?'☾':'☀';}
updateThemeIcon();
themeToggle?.addEventListener('click',()=>{
  body.classList.toggle('light');
  localStorage.setItem('portfolio-theme',body.classList.contains('light')?'light':'dark');
  updateThemeIcon();
});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}});
},{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const filterButtons=document.querySelectorAll('.filter-btn');
const cards=document.querySelectorAll('.certificate-card');
filterButtons.forEach(button=>button.addEventListener('click',()=>{
  filterButtons.forEach(b=>b.classList.remove('active'));
  button.classList.add('active');
  const filter=button.dataset.filter;
  cards.forEach(card=>{
    const show=filter==='all'||card.dataset.category===filter;
    card.classList.toggle('hidden',!show);
  });
}));

document.getElementById('year').textContent=new Date().getFullYear();
