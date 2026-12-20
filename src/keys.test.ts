import { expect, test } from 'vitest';
import { keyName, mods, validateCombo } from './keys';

test('keyName maps like the prototype', () => {
  const k = (code: string, key = '') => keyName({ code, key });
  expect(k('KeyO')).toBe('O');
  expect(k('Digit5')).toBe('5');
  expect(k('F12')).toBe('F12');
  expect(k('Numpad3')).toBe('Num 3');
  expect(k('Space')).toBe('Space');
  expect(k('ArrowUp')).toBe('↑');
  expect(k('Backquote')).toBe('`');
});
test('mods in a fixed order', () => {
  expect(mods({ ctrlKey: true, altKey: true, shiftKey: true, metaKey: true })).toEqual(['Ctrl', 'Alt', 'Shift', 'Win']);
});
test('validateCombo requires a modifier', () => {
  expect(validateCombo(['O'])).toBe('Use at least Ctrl, Alt or Shift with the key.');
  expect(validateCombo(['Ctrl', 'O'])).toBeNull();
});
