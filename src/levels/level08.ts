import type { LevelConfig } from '../game/types';
import { LEVEL_LENS_RADIUS_PX, publicAsset } from './constants';

export const level08: LevelConfig = {
  id: '08',
  title: '梗图风 · Stonks 线图',
  imageSrc: publicAsset('goofy/meme-stonks.svg'),
  canvasCssWidth: 420,
  canvasCssHeight: 315,
  lensRadiusPx: LEVEL_LENS_RADIUS_PX,
  targetStack: [
    { type: 'magnifier', variant: 'B', position: { x: 0.35, y: 0.48 } },
    { type: 'magnifier', variant: 'A', position: { x: 0.72, y: 0.38 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.52, y: 0.68 } },
  ],
  playerStack: [
    { type: 'magnifier', variant: 'B', position: { x: 0.15, y: 0.3 } },
    { type: 'magnifier', variant: 'A', position: { x: 0.88, y: 0.72 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.42, y: 0.18 } },
  ],
};
