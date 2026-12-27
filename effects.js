(() => {
// СІЗДІҢ СУРЕТТЕР (index.html қасында тұрады):
// bg.jpg - фон; flower1.png, flower2.png, flower3.png - фонсыз гүлдер
// butterfly.png - фонсыз көбелек (жоғарыдан түсірілген, симметриялы)
const css = `
body{background:#eadcf3}
body::before{content:'';position:fixed;inset:0;z-index:-1;background:url(bg.jpg) center/cover;opacity:.25}
main{background:rgba(255,248,252,.55)}
header,footer{background:none}
section{margin:18px 12px;border:1px solid #ffffffb0;border-radius:24px;background:rgba(255,255,255,.55);backdrop-filter:blur(6px)}
body,input,.btn,#play{font-family:'Cormorant Garamond',serif!important;font-size:19px}
h2,.name{font-family:'Playfair Display',serif!important;font-weight:500;font-style:italic;color:#8e3f86}
h2{font-size:31px}.name{font-size:44px}
.flower{display:none}
.orn{display:block;width:85%;height:34px;margin:8px auto}
#intro{position:fixed;inset:0;z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(245,225,245,.6);backdrop-filter:blur(10px);transition:opacity 1.2s .8s,visibility 0s 2s}
#intro.open{opacity:0;visibility:hidden}
#intro img{width:min(270px,55vw);animation:float 5s ease-in-out infinite}
.float{position:fixed;z-index:3;pointer-events:none;animation:float 7s ease-in-out infinite}
.drift{position:fixed;top:-120px;width:min(85px,12vw);z-index:3;pointer-events:none;opacity:1;animation:drift 16s linear infinite}
.frame{width:250px;height:320px;margin:40px auto;border:5px solid #fff;border-radius:125px 125px 20px 20px;overflow:hidden;box-shadow:0 14px 40px #8e4f9155;background:#ffffff88;display:grid;place-items:center;position:relative;animation:float 8s ease-in-out infinite}
.frame img{position:absolute;width:100%;height:100%;object-fit:cover}
.bf{position:fixed;z-index:11;width:90px;pointer-events:none;perspective:300px;filter:drop-shadow(0 0 6px #fff) drop-shadow(0 0 16px #c77dff);animation:path 14s ease-in-out infinite}
.bf .wings{position:relative;aspect-ratio:1;transform-style:preserve-3d;transform:rotateX(35deg)}
.bf .wings>*{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transform-origin:50% 50%;animation:flapL .28s ease-in-out infinite alternate}
.bf .wings>:first-child{clip-path:inset(0 50% 0 0)}
.bf .wings>:last-child{clip-path:inset(0 0 0 50%);animation-name:flapR}
@keyframes flapL{to{transform:rotateY(70deg)}}
@keyframes flapR{to{transform:rotateY(-70deg)}}
@keyframes float{50%{translate:0 -16px;rotate:3deg}}
@keyframes drift{to{translate:80px calc(100vh + 240px);rotate:300deg}}
@keyframes burst{0%{scale:.2;opacity:0}15%{opacity:1}to{translate:var(--x) var(--y);scale:1.2;opacity:0}}
@keyframes hover{33%{translate:14vw -10vh;rotate:20deg}66%{translate:-12vw 8vh;rotate:-20deg}}
@keyframes path{0%{translate:0 105vh;rotate:12deg}25%{translate:2vw 75vh;rotate:-12deg}50%{translate:0 45vh;rotate:12deg}75%{translate:2vw 15vh;rotate:-12deg}to{translate:0 -20vh;rotate:12deg}}
@media(prefers-reduced-motion:reduce){.drift,.bf{display:none}.float,.frame,#intro img{animation:none}}`;
document.head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,500&family=Cormorant+Garamond:wght@500;700&display=swap"><style>${css}</style>`);
const add = html => document.body.insertAdjacentHTML('beforeend', html);
const pic = (src, attrs = '') => `<img src="${src}" alt="" onerror="this.remove()" ${attrs}>`;

// қошқар мүйіз оюы
const horn = 'M30 30V16C30 4 10 3 9 14C8 23 21 24 21 16M30 16C30 4 50 3 51 14C52 23 39 24 39 16';
const ornament = `<svg class="orn" viewBox="0 0 300 34" fill="none" stroke="#c49a45" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
${[0,60,120,180,240].map(x => `<path transform="translate(${x})" d="${horn}"/>`).join('')}<path d="M0 32H300"/></svg>`;

document.querySelectorAll('section').forEach(s => s.insertAdjacentHTML('afterbegin', ornament));

// бұрыштарда қалқитын гүлдер
add(pic('flower1.png', 'class="float" style="width:min(220px,32vw);left:-8vw;top:-20px"'));
add(pic('flower2.png', 'class="float" style="width:min(210px,30vw);right:-8vw;top:35%;animation-delay:-2s"'));
add(pic('flower3.png', 'class="float" style="width:min(220px,32vw);left:-8vw;bottom:-20px;animation-delay:-4s"'));
// жоғарыдан төмен жүзетін гүлдер
for (let i = 0; i < 6; i++)
  add(pic(`flower${i % 3 + 1}.png`, `class="drift" style="left:${i * 17}%;animation-delay:${-i * 2.7}s"`));

add(`<div id="intro">${pic('flower1.png')}<h2>Сізге шақыру келді</h2>${ornament}<button class="btn" type="button">Шақыруды ашу</button></div>`);
document.body.style.overflow = 'hidden';
const intro = document.getElementById('intro');
intro.querySelector('button').onclick = () => {
  document.getElementById('music').play().catch(() => {});
  intro.classList.add('open');
  document.body.style.overflow = '';
  const test = new Image();
  test.onload = () => {
    const bf = (style) => {
      add(`<div class="bf" style="${style}"><div class="wings">${pic('butterfly.png')}${pic('butterfly.png')}</div></div>`);
      return document.body.lastElementChild;
    };
    // батырмадан кейін ортадан ұшып шығады
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * 6.283, r = 35 + i % 3 * 15;
      const b = bf(`left:calc(50% - 30px);top:45%;width:${45 + i % 3 * 15}px;--x:${Math.cos(a) * r * 1.3}vw;--y:${Math.sin(a) * r}vh;animation:burst 3s ease-out ${i % 4 * .15}s both`);
      setTimeout(() => b.remove(), 3800);
    }
    setTimeout(() => {
      // бүйірдегілер
      for (let i = 0; i < 5; i++)
        bf(`${i % 2 ? 'right' : 'left'}:-3vw;top:0;width:${36 + i % 3 * 8}px;animation-delay:${-i * 2.8}s`);
      // ортада аздап, мөлдір
      for (let i = 0; i < 2; i++)
        bf(`left:${30 + i * 32}%;top:${25 + i * 40}%;width:30px;opacity:.45;animation:hover 12s ease-in-out ${-i * 5}s infinite`);
    }, 2500);
  };
  test.src = 'butterfly.png';
};
})();
