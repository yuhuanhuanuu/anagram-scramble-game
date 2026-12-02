import { STORM_WORDS } from './words.js';
export function shuffleLetters(letters, random = Math.random) {
  const result = [...letters];
  for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]]; }
  return result;
}
export function dealRound(random = Math.random, level = 1) {
  const pool = level < 3 ? STORM_WORDS.slice(0, Math.ceil(STORM_WORDS.length * .7)) : STORM_WORDS;
  const answer = pool[Math.floor(random() * pool.length)];
  return { answer, letters: shuffleLetters(answer, random) };
}
