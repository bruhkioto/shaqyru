(() => {
const css = `
#intro{position:fixed;inset:0;z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:24px;background:radial-gradient(circle,#fff4fa,#efcde6 55%,#cdb4e8);transition:opacity 1s .9s,visibility 0s 1.9s}
#intro.open{opacity:0;visibility:hidden}
#intro h2{margin:0;font-size:36px}
#intro svg.fl{width:150px;height:150px}
#intro .btn{animation:pulse 1.6s infinite}
.fl{animation:sway 5s ease-in-out infinite;pointer-events:none}
section,header,footer{position:relative}
.corner{position:absolute;width:74px;height:74px;top:-20px;opacity:0;scale:0;transition:1.2s;z-index:1}
.corner.l{left:-18px}.corner.r{right:-18px}
.corner.show{opacity:.95;scale:1}
.orn{display:block;width:85%;height:34px;margin:8px auto}
.bf{position:fixed;z-index:11;bottom:-50px;font-size:0;pointer-events:none;animation:fly 4s ease-out forwards}
.bf svg{width:46px;animation:flap .25s infinite alternate}
.petal{position:fixed;top:-20px;width:12px;height:16px;border-radius:80% 0;background:#eea6c8;opacity:.7;pointer-events:none;z-index:3;animation:fall 11s linear infinite}
.photo{display:block;width:240px;height:320px;object-fit:cover;margin:24px auto;border:6px solid #fff;outline:2px solid #d4b063;border-radius:120px 120px 16px 16px}
.flower{display:flex;justify-content:center;align-items:center;background:none}
.flower svg{width:100px;height:100px;margin:0 -14px}
@keyframes sway{50%{transform:rotate(14deg) scale(1.06)}}
@keyframes pulse{50%{transform:scale(1.07)}}
@keyframes flap{to{transform:scaleX(.3)}}
@keyframes fly{30%{translate:var(--x) -40vh}65%{translate:calc(var(--x) * -.5) -75vh}to{translate:var(--x) -125vh}}
@keyframes fall{to{transform:translate(60px,108vh) rotate(540deg)}}
@media(prefers-reduced-motion:reduce){.fl,.petal,.bf,#intro .btn{animation:none}.petal,.bf{display:none}}`;
document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

const flower = (c = '#e88fb8', cls = '') => `<svg class="fl ${cls}" viewBox="-50 -50 100 100" aria-hidden="true">
<g fill="${c}">${[0,60,120,180,240,300].map(a => `<ellipse cy="-25" rx="14" ry="23" transform="rotate(${a})"/>`).join('')}</g>
<g fill="#fff" opacity=".55">${[30,90,150,210,270,330].map(a => `<ellipse cy="-14" rx="8" ry="13" transform="rotate(${a})"/>`).join('')}</g>
<circle r="9" fill="#e5bd5c"/></svg>`;

// қошқар мүйіз оюы
const horn = 'M30 30V16C30 4 10 3 9 14C8 23 21 24 21 16M30 16C30 4 50 3 51 14C52 23 39 24 39 16';
const ornament = `<svg class="orn" viewBox="0 0 300 34" fill="none" stroke="#c49a45" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
${[0,60,120,180,240].map(x => `<path transform="translate(${x})" d="${horn}"/>`).join('')}<path d="M0 32H300"/></svg>`;

const $$ = s => document.querySelectorAll(s);
$$('.flower').forEach(el => el.innerHTML = flower('#c99be0') + flower() + flower('#f2aecb'));
$$('section').forEach((s, i) => {
  s.insertAdjacentHTML('afterbegin', ornament);
  s.insertAdjacentHTML('beforeend', flower(i % 2 ? '#c99be0' : '#eea0c4', `corner ${i % 2 ? 'l' : 'r'}`));
});
const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('show')));
$$('.corner').forEach(el => seen.observe(el));

// Фото: photo.jpg файлын папкаға салыңыз
const img = new Image();
img.className = 'photo';
img.alt = 'Гульзира';
img.onload = () => document.querySelector('header').after(img);
img.src = 'photo.jpg';

for (let i = 0; i < 12; i++)
  document.body.insertAdjacentHTML('beforeend', `<i class="petal" style="left:${i * 8.5}%;animation-delay:${-i * 1.7}s"></i>`);

const butterfly = c => `<svg viewBox="-30 -25 60 50"><path fill="${c}" d="M0 0C-8-26-32-24-27-6C-25 4-12 3 0 0C-20 4-22 24-9 21C-3 19 0 8 0 0C0 8 3 19 9 21C22 24 20 4 0 0C12 3 25 4 27-6C32-24 8-26 0 0Z"/><path stroke="#56365f" stroke-width="3" d="M0-9V11"/></svg>`;

document.body.insertAdjacentHTML('beforeend', `<div id="intro">${flower()}
<h2>Сізге шақыру келді</h2>${ornament}<button class="btn" type="button">Шақыруды ашу</button></div>`);
document.body.style.overflow = 'hidden';
const intro = document.getElementById('intro');
intro.querySelector('button').onclick = () => {
  document.getElementById('music').play().catch(() => {});
  intro.classList.add('open');
  document.body.style.overflow = '';
  for (let i = 0; i < 24; i++) {
    const b = document.createElement('i');
    b.className = 'bf';
    b.style.cssText = `left:${Math.random() * 90}%;--x:${Math.random() * 160 - 80}px;animation-delay:${Math.random() * 1.2}s`;
    b.innerHTML = butterfly(['#b57bd6', '#ee8fbd', '#d9a94e'][i % 3]);
    document.body.append(b);
    setTimeout(() => b.remove(), 5500);
  }
};
})();
