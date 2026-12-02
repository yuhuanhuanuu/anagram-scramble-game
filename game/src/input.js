export function connectInput(game, redraw) {
  document.addEventListener('click', e => {
    const tile = e.target.closest('[data-pick]'); const action = e.target.closest('[data-action]')?.dataset.action;
    if (tile) game.pick(Number(tile.dataset.pick));
    if (action === 'start') game.start(); if (action === 'shuffle') game.shuffle(); if (action === 'back') game.unpick(); if (action === 'submit') game.submit();
    if (tile || action) redraw();
  });
  document.addEventListener('keydown', e => {
    if (game.screen !== 'playing' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^[a-z]$/i.test(e.key)) { const i = game.letters.findIndex((l, index) => l === e.key.toLowerCase() && !game.selected.includes(index)); if (i >= 0) game.pick(i); }
    else if (e.key === 'Backspace') { e.preventDefault(); game.unpick(); }
    else if (e.key === 'Enter') game.submit(); else if (e.key === 'Escape') game.shuffle(); else return;
    redraw();
  });
}
