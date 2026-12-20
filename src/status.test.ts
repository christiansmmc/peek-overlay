import { expect, it } from 'vitest';
import { chipLabel } from './status';

const off = { overlayVisible: false, overlayWaiting: false, gameName: null, lastAppName: null };

it('chip label follows the overlay state', () => {
  expect(chipLabel(off)).toBe('Overlay hidden');
  expect(chipLabel({ ...off, overlayVisible: true })).toBe('Overlay on');
  expect(chipLabel({ ...off, overlayVisible: true, overlayWaiting: true })).toBe('Overlay on · waiting for a game');
});
