import type { LevelConfig } from '../game/types';
import { LEVEL_LENS_RADIUS_PX, publicAsset } from './constants';

export const level09: LevelConfig = {
  id: '09',
  title: '梗图风 · 脑子升级',
  imageSrc: publicAsset('goofy/meme-brain.svg'),
  canvasCssWidth: 420,
  canvasCssHeight: 315,
  lensRadiusPx: LEVEL_LENS_RADIUS_PX,
  targetStack: [
    { type: 'magnifier', variant: 'C', position: { x: 0.42, y: 0.32 } },
    { type: 'magnifier', variant: 'B', position: { x: 0.68, y: 0.58 } },
    { type: 'magnifier', variant: 'A', position: { x: 0.3, y: 0.78 } },
  ],
  playerStack: [
    { type: 'magnifier', variant: 'C', position: { x: 0.78, y: 0.2 } },
    { type: 'magnifier', variant: 'B', position: { x: 0.22, y: 0.42 } },
    { type: 'magnifier', variant: 'A', position: { x: 0.58, y: 0.85 } },
  ],
};
