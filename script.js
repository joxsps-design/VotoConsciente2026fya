// Interactive single-page behavior, scroll animations, large floating colorful dots background
// Navigation active state + smooth scroll
document.querySelectorAll('.navlink').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.navlink').forEach(l=>l.classList.remove('active'));
    link.classList.add('active');
    const id = link.getAttribute('href').slice(1);
    document.getElementById(id).scrollIntoView({behavior:'smooth',block:'start'});
  });
});

// IntersectionObserver for reveal on scroll
const reveals = document.querySelectorAll('.panel, .card, .mini-card');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('reveal','show');
      io.unobserve(entry.target);
    }
  });
},{threshold:0.12});
document.querySelectorAll('.panel, .card').forEach(el => io.observe(el));

// Background dots canvas - soft pastel floating dots (more vivid & denser)
const canvas = document.getElementById('dots');
const ctx = canvas.getContext('2d');
let W = canvas.width = window.innerWidth;
let H = canvas.height = window.innerHeight;
window.addEventListener('resize', ()=>{ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; initDots(); });

let dots = [];
// palette: softer but slightly more vivid
const palette = ['#ff9ad1','#cda0ff','#a18bff','#5bd1ff','#ffd6ea','#f5a3ff'];
function rand(min,max){ return Math.random()*(max-min)+min; }
function initDots(){
  dots = [];
  const count = Math.floor((W*H)/38000); // increased density
  for(let i=0;i<count;i++){
    dots.push({
      x: rand(0,W),
      y: rand(0,H),
      r: rand(2.5,7),
      vx: rand(-0.2,0.2),
      vy: rand(0.2,0.9),
      col: palette[Math.floor(Math.random()*palette.length)],
      a: rand(0.12,0.6)
    });
  }
}
function draw(){
  ctx.clearRect(0,0,W,H);
  for(let d of dots){
    d.x += d.vx;
    d.y += d.vy;
    if(d.y > H + 10){ d.y = -10; d.x = rand(0,W); }
    if(d.x < -10) d.x = W+10;
    if(d.x > W+10) d.x = -10;
    ctx.beginPath();
    ctx.fillStyle = d.col;
    ctx.globalAlpha = d.a;
    ctx.shadowBlur = 14;
    ctx.shadowColor = d.col;
    ctx.arc(d.x, d.y, d.r, 0, Math.PI*2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(draw);
}

// initial
initDots();
draw();

// Accessibility: allow keyboard nav between sections
const navlinks = Array.from(document.querySelectorAll('.navlink'));
document.addEventListener('keydown', (e)=>{
  const activeIndex = navlinks.findIndex(n=>n.classList.contains('active'));
  if(e.key === 'ArrowRight'){ const next = Math.min(navlinks.length-1, activeIndex+1); navlinks[next].click(); }
  if(e.key === 'ArrowLeft'){ const prev = Math.max(0, activeIndex-1); navlinks[prev].click(); }
});
