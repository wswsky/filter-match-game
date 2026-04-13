import './style.css';
import { ALL_LEVELS } from './levels';
import { mountApp } from './ui/App';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) {
  throw new Error('#app not found');
}

app.innerHTML = `
  <div class="app-shell">
    <div class="level-picker" id="level-picker" role="tablist" aria-label="选择试玩图片"></div>
    <div id="game-root"></div>
  </div>
`;

const picker = app.querySelector<HTMLDivElement>('#level-picker')!;
const gameRoot = app.querySelector<HTMLDivElement>('#game-root')!;

let activeIndex = 0;

function setActiveButton(index: number) {
  picker.querySelectorAll('button').forEach((btn, i) => {
    btn.classList.toggle('level-picker__btn--active', i === index);
    btn.setAttribute('aria-selected', i === index ? 'true' : 'false');
  });
}

async function showLevel(index: number) {
  activeIndex = index;
  setActiveButton(index);
  gameRoot.innerHTML = '';
  await mountApp(gameRoot, ALL_LEVELS[index]!);
}

function levelTabLabel(lv: (typeof ALL_LEVELS)[number]): string {
  const sep = lv.title.indexOf('·');
  const short = sep >= 0 ? lv.title.slice(sep + 1).trim() : lv.title;
  return `${lv.id} · ${short}`;
}

picker.innerHTML = ALL_LEVELS.map(
  (lv, i) =>
    `<button type="button" class="level-picker__btn" role="tab" aria-selected="false" data-index="${i}">${levelTabLabel(lv)}</button>`,
).join('');

picker.addEventListener('click', (ev) => {
  const t = (ev.target as HTMLElement).closest('button[data-index]');
  if (!t) return;
  const idx = Number(t.getAttribute('data-index'));
  if (Number.isNaN(idx) || idx === activeIndex) return;
  void showLevel(idx);
});

void showLevel(0);
