import './style.css';
import { setupCounter } from './counter.js';

document.querySelector('#app').innerHTML += `
  <p>Проект собран с помощью <strong>Vite</strong></p>
  <p>Деплой на Netlify/Vercel</p>
`;

setupCounter(document.querySelector('#counter'));
