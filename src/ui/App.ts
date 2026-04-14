import type { LevelConfig, MagnifierInstance } from '../game/types';
import { renderStack } from '../game/render/pipeline';
import { scoreDragAlignment } from '../game/render/scoreParam';

const VARIANT_FULL_LABEL: Record<MagnifierInstance['variant'], string> = {
  A: '镜头 A · 轻放大',
  B: '镜头 B · 强放大',
  C: '镜头 C · 鱼眼',
};

const VARIANT_SHORT_LABEL: Record<MagnifierInstance['variant'], string> = {
  A: '镜头 A',
  B: '镜头 B',
  C: '镜头 C',
};

const VARIANT_REVEAL_LABEL: Record<MagnifierInstance['variant'], string> = {
  A: '轻放大',
  B: '强放大',
  C: '鱼眼',
};

function makeProceduralImage(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  if (!g) return c;
  const grd = g.createLinearGradient(0, 0, w, h);
  grd.addColorStop(0, '#1a2744');
  grd.addColorStop(0.5, '#3d2a5c');
  grd.addColorStop(1, '#0d3d35');
  g.fillStyle = grd;
  g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,0.08)';
  for (let i = 0; i < 80; i++) {
    const x = (Math.sin(i * 1.7) * 0.5 + 0.5) * w;
    const y = (Math.cos(i * 2.1) * 0.5 + 0.5) * h;
    g.beginPath();
    g.arc(x, y, 8 + (i % 5) * 3, 0, Math.PI * 2);
    g.fill();
  }
  g.strokeStyle = 'rgba(255,200,120,0.35)';
  g.lineWidth = 3;
  g.strokeRect(12, 12, w - 24, h - 24);
  return c;
}

async function loadImage(src: string): Promise<CanvasImageSource> {
  try {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    await new Promise<void>((resolve, reject) => {
      im.onload = () => resolve();
      im.onerror = () => reject(new Error('image load failed'));
      im.src = src;
    });
    return im;
  } catch {
    return makeProceduralImage(640, 480);
  }
}

function cloneStack(stack: MagnifierInstance[]): MagnifierInstance[] {
  return stack.map((s) => ({
    type: 'magnifier',
    variant: s.variant,
    position: { x: s.position.x, y: s.position.y },
  }));
}

function canvasNormFromClient(
  canvas: HTMLCanvasElement,
  clientX: number,
  clientY: number,
): { x: number; y: number } {
  const r = canvas.getBoundingClientRect();
  return {
    x: (clientX - r.left) / r.width,
    y: (clientY - r.top) / r.height,
  };
}

function hitLensIndex(
  stack: MagnifierInstance[],
  nx: number,
  ny: number,
  cw: number,
  ch: number,
  radiusPx: number,
): number {
  const px = nx * cw;
  const py = ny * ch;
  for (let i = stack.length - 1; i >= 0; i--) {
    const s = stack[i]!;
    const cx = s.position.x * cw;
    const cy = s.position.y * ch;
    if (Math.hypot(px - cx, py - cy) <= radiusPx) return i;
  }
  return -1;
}

export async function mountApp(root: HTMLElement, level: LevelConfig): Promise<void> {
  const img = await loadImage(level.imageSrc);

  root.innerHTML = `
    <div class="game">
      <header class="game__header">
        <h1 class="game__title">Filter Match <span class="game__subtitle">滤镜对齐</span></h1>
        <p class="game__level">${level.title}</p>
      </header>
      <details class="game__hint game__hint--details" id="hint-details">
        <summary class="game__hintSummary">提示（点开查看）</summary>
        <div class="game__hintBody">
          <p class="game__hintText">拖动右侧三个彩色环，对齐左侧目标图。</p>
          <p class="game__hintText">目标与玩家的镜头种类一一对应（默认不展示镜头类型）。</p>
          <ul class="game__hintList">
            <li>${VARIANT_SHORT_LABEL.A}：${VARIANT_REVEAL_LABEL.A}</li>
            <li>${VARIANT_SHORT_LABEL.B}：${VARIANT_REVEAL_LABEL.B}</li>
            <li>${VARIANT_SHORT_LABEL.C}：${VARIANT_REVEAL_LABEL.C}</li>
          </ul>
        </div>
      </details>
      <div class="game__boards">
        <div class="game__panel">
          <span class="game__label">目标</span>
          <canvas class="game__canvas" id="canvas-target" width="${level.canvasCssWidth}" height="${level.canvasCssHeight}"></canvas>
        </div>
        <div class="game__panel">
          <span class="game__label">你的画面</span>
          <canvas class="game__canvas game__canvas--player" id="canvas-player" width="${level.canvasCssWidth}" height="${level.canvasCssHeight}"></canvas>
        </div>
      </div>
      <div class="game__meta">
        <div class="game__score" id="score">相似度 —</div>
        <ul class="game__legend" id="legend"></ul>
      </div>
    </div>
  `;

  const canvasTarget = root.querySelector<HTMLCanvasElement>('#canvas-target')!;
  const canvasPlayer = root.querySelector<HTMLCanvasElement>('#canvas-player')!;
  const scoreEl = root.querySelector<HTMLElement>('#score')!;
  const legendEl = root.querySelector<HTMLElement>('#legend')!;
  const hintDetailsEl = root.querySelector<HTMLDetailsElement>('#hint-details')!;

  const revealColors = ['#6ee7ff', '#fbbf24', '#c4b5fd'];
  const concealedColor = 'rgba(255,255,255,0.55)';
  let isHintOpen = hintDetailsEl.open;

  function getUiColor(i: number): string {
    return isHintOpen ? (revealColors[i] ?? '#fff') : concealedColor;
  }

  function getUiLabel(variant: MagnifierInstance['variant']): string {
    return isHintOpen ? VARIANT_FULL_LABEL[variant] : VARIANT_SHORT_LABEL[variant];
  }

  function renderLegend() {
    legendEl.innerHTML = level.playerStack
      .map(
        (s, i) =>
          `<li><span class="game__swatch" style="background:${getUiColor(i)}"></span>${getUiLabel(s.variant)}</li>`,
      )
      .join('');
  }

  renderLegend();

  const playerStack = cloneStack(level.playerStack);
  let dragIndex: number | null = null;
  let raf = 0;

  function drawPlayerLensGuides() {
    const ctx = canvasPlayer.getContext('2d');
    if (!ctx) return;
    const w = canvasPlayer.width;
    const h = canvasPlayer.height;
    const r = level.lensRadiusPx;
    playerStack.forEach((s, i) => {
      ctx.beginPath();
      ctx.arc(s.position.x * w, s.position.y * h, r, 0, Math.PI * 2);
      ctx.strokeStyle = getUiColor(i);
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.85;
      ctx.stroke();
      ctx.globalAlpha = 1;
    });
  }

  function redraw() {
    renderStack(canvasTarget, img, level.targetStack, level.lensRadiusPx);
    renderStack(canvasPlayer, img, playerStack, level.lensRadiusPx);
    const score = scoreDragAlignment(
      playerStack,
      level.targetStack,
      level.canvasCssWidth,
      level.canvasCssHeight,
      level.lensRadiusPx,
    );
    drawPlayerLensGuides();
    scoreEl.textContent = `相似度 ${score.toFixed(1)} / 100`;
  }

  function scheduleRedraw() {
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      raf = 0;
      redraw();
    });
  }

  hintDetailsEl.addEventListener('toggle', () => {
    isHintOpen = hintDetailsEl.open;
    renderLegend();
    scheduleRedraw();
  });

  redraw();

  function onDown(ev: PointerEvent) {
    const { x, y } = canvasNormFromClient(canvasPlayer, ev.clientX, ev.clientY);
    const idx = hitLensIndex(
      playerStack,
      x,
      y,
      level.canvasCssWidth,
      level.canvasCssHeight,
      level.lensRadiusPx,
    );
    if (idx < 0) return;
    dragIndex = idx;
    canvasPlayer.setPointerCapture(ev.pointerId);
  }

  function onMove(ev: PointerEvent) {
    if (dragIndex === null) return;
    const { x, y } = canvasNormFromClient(canvasPlayer, ev.clientX, ev.clientY);
    const inst = playerStack[dragIndex];
    if (!inst) return;
    inst.position.x = Math.min(1, Math.max(0, x));
    inst.position.y = Math.min(1, Math.max(0, y));
    scheduleRedraw();
  }

  function onUp(ev: PointerEvent) {
    if (dragIndex !== null) {
      try {
        canvasPlayer.releasePointerCapture(ev.pointerId);
      } catch {
        /* already released */
      }
    }
    dragIndex = null;
    scheduleRedraw();
  }

  canvasPlayer.addEventListener('pointerdown', onDown);
  canvasPlayer.addEventListener('pointermove', onMove);
  canvasPlayer.addEventListener('pointerup', onUp);
  canvasPlayer.addEventListener('pointercancel', onUp);
}
