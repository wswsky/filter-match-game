import type { LevelConfig } from '../game/types';
import { LEVEL_LENS_RADIUS_PX, unsplashCrop } from './constants';

export const level05: LevelConfig = {
  id: '05',
  title: '试玩图 · 建筑',
  imageSrc: unsplashCrop('photo-1487958449943-2429e8be8625'),
  canvasCssWidth: 420,
  canvasCssHeight: 315,
  lensRadiusPx: LEVEL_LENS_RADIUS_PX,
  targetStack: [
    { type: 'magnifier', variant: 'B', position: { x: 0.5, y: 0.38 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.22, y: 0.52 } },
    { type: 'magnifier', variant: 'A', position: { x: 0.65, y: 0.7 } },
  ],
  playerStack: [
    { type: 'magnifier', variant: 'B', position: { x: 0.35, y: 0.12 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.82, y: 0.55 } },
    { type: 'magnifier', variant: 'A', position: { x: 0.15, y: 0.82 } },
  ],
};
