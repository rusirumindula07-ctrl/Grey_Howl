const $ = s => document.querySelector(s);
const nav = $('#nav');
const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// Download confirmation. The browser handles the file and shows its own progress.
let timer;
document.querySelectorAll('.dl').forEach(a => a.addEventListener('click', () => {
  const t = $('#toast');
  t.textContent = `Download requested: ${a.getAttribute('download')}. Check your browser’s downloads.`;
  t.classList.add('on'); clearTimeout(timer);
  timer = setTimeout(() => t.classList.remove('on'), 6000);
}));

const box = $('#box');
document.querySelectorAll('.shots button').forEach(b => b.addEventListener('click', () => {
  const img = b.querySelector('img');
  Object.assign(box.querySelector('img'), { src: img.src, alt: img.alt });
  box.showModal();
}));
box.addEventListener('click', e => { if (e.target.tagName !== 'IMG') box.close(); });

const canvas = $('#dust'), ctx = canvas.getContext('2d');
let visible = true;
const dots = Array.from({ length: innerWidth < 760 ? 25 : 60 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + .4, v: Math.random() * .0006 + .0002 }));
new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(canvas);
(function draw() {
  if (visible) {
    const w = canvas.width = canvas.clientWidth, h = canvas.height = canvas.clientHeight;
    ctx.fillStyle = 'rgba(197,208,197,.45)';
    for (const d of dots) {
      d.y = (d.y - d.v + 1) % 1;
      ctx.beginPath(); ctx.arc(d.x * w + Math.sin(d.y * 12) * 12, d.y * h, d.r, 0, 7); ctx.fill();
    }
  }
  requestAnimationFrame(draw);
})();
