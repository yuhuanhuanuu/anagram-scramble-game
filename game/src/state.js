import { WORDS } from './words.js';
import { dealRound, shuffleLetters } from './letters.js';
import { comboFor, scoreFor } from './scoring.js';
export function createGame(random = Math.random) {
  const game = { screen: 'title', time: 60, score: 0, streak: 0, bestStreak: 0, level: 1, found: [], used: [], selected: [], feedback: 'Make your first word to start a streak.', feedbackType: '', best: 0 };
  try { game.best = Number(localStorage.getItem('letterstorm-best')) || 0; } catch {}
  game.deal = () => { Object.assign(game, dealRound(random, game.level)); game.selected = []; game.used = []; };
  game.start = () => { Object.assign(game, { screen: 'playing', time: 60, score: 0, streak: 0, bestStreak: 0, level: 1, found: [], feedback: 'Make your first word to start a streak.', feedbackType: '' }); game.deal(); };
  game.pick = i => { if (game.screen === 'playing' && !game.selected.includes(i)) game.selected.push(i); };
  game.unpick = () => { game.selected.pop(); };
  game.shuffle = () => { game.letters = shuffleLetters(game.letters, random); game.selected = []; };
  game.submit = () => {
    if (game.screen !== 'playing') return;
    const word = game.selected.map(i => game.letters[i]).join('');
    if (word.length < 3 || !WORDS.has(word) || game.used.includes(word)) {
      game.streak = 0; game.feedbackType = game.used.includes(word) ? 'repeat' : 'invalid';
      game.feedback = game.feedbackType === 'repeat' ? 'Already found — streak reset.' : 'Not in the word list — try another.';
      game.selected = []; return;
    }
    game.streak++; game.bestStreak = Math.max(game.bestStreak, game.streak);
    const points = scoreFor(word, comboFor(game.streak)); const storm = word === game.answer;
    game.score += points + (storm ? 150 : 0); game.used.push(word); game.found.unshift({ word, points: points + (storm ? 150 : 0), storm });
    game.feedback = storm ? 'STORM! +150 bonus and +15 seconds' : `Nice find! +${points.toLocaleString()} points`;
    game.feedbackType = storm ? 'storm' : 'valid'; game.selected = [];
    if (storm) { game.time += 15; game.level++; game.deal(); }
  };
  game.tick = seconds => { if (game.screen !== 'playing') return; game.time = Math.max(0, game.time - seconds); if (!game.time) game.end(); };
  game.end = () => { game.screen = 'over'; game.best = Math.max(game.best, game.score); try { localStorage.setItem('letterstorm-best', String(game.best)); } catch {} };
  return game;
}
