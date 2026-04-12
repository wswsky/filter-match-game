import './style.css';
import { level01 } from './levels/level01';
import { mountApp } from './ui/App';

const app = document.querySelector<HTMLDivElement>('#app');
if (app) {
  void mountApp(app, level01);
}
