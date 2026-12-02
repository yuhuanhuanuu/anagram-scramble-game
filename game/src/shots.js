import { createGame } from './state.js';
export function stageShot(kind, seed = 1) {
  let value = seed >>> 0; const random = () => ((value = (value * 1664525 + 1013904223) >>> 0) / 4294967296);
  const game = createGame(random);
  if (kind !== 'start') {
    game.start(); game.letters = [...'stareom']; game.answer = 'maestro'; game.time = 38; game.score = 2480; game.streak = 4; game.bestStreak = 6; game.level = 2;
    game.found = [{word:'stare',points:750},{word:'steam',points:500},{word:'more',points:320},{word:'sea',points:180},{word:'star',points:160},{word:'tea',points:90}]; game.used = game.found.map(x => x.word); game.selected = [0,1,2]; game.feedback = 'Nice find! +750 points'; game.feedbackType = 'valid';
    if (kind === 'end') { game.score = 6840; game.best = 6840; game.screen = 'over'; game.found.unshift({word:'maestro',points:1130,storm:true}); }
  }
  return game;
}
