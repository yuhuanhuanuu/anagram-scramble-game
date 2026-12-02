export function comboFor(streak) { return streak >= 6 ? 5 : streak >= 4 ? 3 : streak >= 2 ? 2 : 1; }
export function scoreFor(word, combo) { return word.length ** 2 * 10 * combo; }
