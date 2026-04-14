import type { LevelConfig } from '../game/types';
import { LEVEL_LENS_RADIUS_PX, publicAsset } from './constants';

export const level07: LevelConfig = {
  id: '07',
  title: '梗图风 · Doge vibes',
  imageSrc: publicAsset('goofy/meme-doge-vibes.svg'),
  canvasCssWidth: 420,
  canvasCssHeight: 315,
  lensRadiusPx: LEVEL_LENS_RADIUS_PX,
  targetStack: [
    { type: 'magnifier', variant: 'A', position: { x: 0.28, y: 0.35 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.62, y: 0.4 } },
    { type: 'magnifier', variant: 'B', position: { x: 0.48, y: 0.72 } },
  ],
  playerStack: [
    { type: 'magnifier', variant: 'A', position: { x: 0.82, y: 0.22 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.2, y: 0.55 } },
    { type: 'magnifier', variant: 'B', position: { x: 0.55, y: 0.88 } },
  ],
};
