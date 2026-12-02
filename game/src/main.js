import { createGame } from './state.js';
import { render } from './render.js';
import { connectInput } from './input.js';
import { stageShot } from './shots.js';
const params = new URLSearchParams(location.search); const shot = params.get('shot');
if (shot) document.documentElement.classList.add('shot');
const game = shot ? stageShot(shot, Number(params.get('seed')) || 1) : createGame();
const redraw = () => render(game); connectInput(game, redraw); redraw();
if (shot) { requestAnimationFrame(() => { redraw(); requestAnimationFrame(() => { window.__shotReady = true; }); }); }
else { let last = performance.now(); setInterval(() => { const now = performance.now(); if (game.screen === 'playing') { game.tick((now - last) / 1000); redraw(); } last = now; }, 100); }
