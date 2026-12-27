// Google Apps Script сілтемесін осында қойыңыз:
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyiahQLPUR2Cm47Qv-BqF7osavuLcnfm5FturjuqXM0RUk8mqGl7eYlifzhTocRunC6/exec';

const $ = id => document.getElementById(id);
const music = $('music');
$('play').onclick = () => {
  if (music.paused) music.play().catch(() => alert('music.mp3 файлы табылмады'));
  else music.pause();
};
music.onplay = () => $('play').textContent = '❚❚ Тоқтату';
music.onpause = () => $('play').textContent = '♫ Әуенді қосу';

function tick() {
  const s = Math.max(0, (new Date('2027-01-23T16:00:00+05:00') - Date.now()) / 1000);
  $('timer').innerHTML = [[s / 86400, 'күн'], [s / 3600 % 24, 'сағат'], [s / 60 % 60, 'минут'], [s % 60, 'секунд']]
    .map(([v, t]) => `<div><b>${Math.floor(v)}</b>${t}</div>`).join('');
}
tick();
setInterval(tick, 1000);

$('rsvp').onsubmit = async e => {
  e.preventDefault();
  const form = e.target, status = $('status');
  if (!SCRIPT_URL) { status.textContent = 'Жауап қабылдау әлі қосылмаған.'; return; }
  const data = new URLSearchParams(new FormData(form));
  data.set('group', $('greeting').textContent);
  form.querySelector('button').disabled = true;
  status.textContent = 'Жіберілуде…';
  try {
    await fetch(SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: data });
    status.textContent = 'Рақмет! Жауабыңыз жіберілді.';
    form.reset();
  } catch {
    status.textContent = 'Жіберілмеді. Интернетті тексеріп, қайта басыңыз.';
  }
  form.querySelector('button').disabled = false;
};
