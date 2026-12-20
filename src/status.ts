import type { Status } from './types';

/** Text of the overlay chip: the overlay can be on but hidden until the game is in front. */
export function chipLabel(s: Status): string {
  if (!s.overlayVisible) return 'Overlay hidden';
  return s.overlayWaiting ? 'Overlay on · waiting for a game' : 'Overlay on';
}
