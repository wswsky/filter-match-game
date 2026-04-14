import type { LevelConfig } from '../game/types';
import { LEVEL_LENS_RADIUS_PX, publicAsset } from './constants';

export const level10: LevelConfig = {
  id: '10',
  title: '梗图风 · Drake 二选一',
  imageSrc: publicAsset('goofy/meme-drake.svg'),
  canvasCssWidth: 420,
  canvasCssHeight: 315,
  lensRadiusPx: LEVEL_LENS_RADIUS_PX,
  targetStack: [
    { type: 'magnifier', variant: 'A', position: { x: 0.5, y: 0.28 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.72, y: 0.78 } },
    { type: 'magnifier', variant: 'B', position: { x: 0.28, y: 0.78 } },
  ],
  playerStack: [
    { type: 'magnifier', variant: 'A', position: { x: 0.25, y: 0.2 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.75, y: 0.2 } },
    { type: 'magnifier', variant: 'B', position: { x: 0.5, y: 0.9 } },
  ],
};
