import type { Settings } from '../types';

type General = Settings['general'];

const ROWS: [keyof General, string][] = [
  ['startup', 'Start with Windows'],
  ['minimized', 'Start minimized to the tray'],
  ['autoShow', 'Show the overlay when a game opens'],
  ['hideOutsideGame', 'Hide outside the game'],
];

interface Props {
  general: General;
  onToggle(k: keyof General): void;
}

/** "General": four switches; the whole row is clickable. */
export function GeneralToggles({ general, onToggle }: Props) {
  return (
    <div class="general">
      <span class="section-label">General</span>
      {ROWS.map(([k, label]) => (
        <div key={k} class={general[k] ? 'toggle-row on' : 'toggle-row'} role="switch" aria-checked={general[k]} onClick={() => onToggle(k)}>
          <span class="toggle-label">{label}</span>
          <span class="switch">
            <span class="switch-knob" />
          </span>
        </div>
      ))}
    </div>
  );
}
