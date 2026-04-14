import type { LevelConfig } from '../game/types';
import { LEVEL_LENS_RADIUS_PX, publicAsset } from './constants';

export const level11: LevelConfig = {
  id: '11',
  title: '梗图风 · This is fine',
  imageSrc: publicAsset('goofy/meme-is-fine.svg'),
  canvasCssWidth: 420,
  canvasCssHeight: 315,
  lensRadiusPx: LEVEL_LENS_RADIUS_PX,
  targetStack: [
    { type: 'magnifier', variant: 'B', position: { x: 0.48, y: 0.35 } },
    { type: 'magnifier', variant: 'A', position: { x: 0.72, y: 0.55 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.32, y: 0.72 } },
  ],
  playerStack: [
    { type: 'magnifier', variant: 'B', position: { x: 0.2, y: 0.78 } },
    { type: 'magnifier', variant: 'A', position: { x: 0.85, y: 0.35 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.45, y: 0.15 } },
  ],
};
