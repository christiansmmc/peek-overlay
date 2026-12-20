import type { DriverState } from '../types';

interface Props {
  driver: DriverState;
  onInstall(): void;
  onClose(): void;
}

/** Bottom sheet that offers the PawnIO driver and follows the install through `driver`. */
export function DriverSheet({ driver, onInstall, onClose }: Props) {
  return (
    // The scrim closes the sheet, except while installing.
    <div class="scrim" onClick={() => driver !== 'installing' && onClose()}>
      <div class="sheet" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        {driver === 'installing' ? (
          <>
            <div class="sheet-installing">
              <span class="spinner" />
              <span class="sheet-title">Installing PawnIO…</span>
            </div>
            <span class="sheet-text">If Windows asks for permission, click “Yes”. Don't close this window.</span>
            <div class="progress">
              <div class="progress-bar" />
            </div>
          </>
        ) : driver === 'failed' ? (
          <>
            <span class="sheet-title err">Couldn't install the driver</span>
            <span class="sheet-text">
              Administrator permission was denied, or an antivirus blocked the install. The other metrics keep working.
            </span>
            <div class="sheet-actions">
              <button class="btn-secondary" onClick={onClose}>
                Not now
              </button>
              <button class="btn-primary" onClick={onInstall}>
                Try again
              </button>
            </div>
          </>
        ) : (
          <>
            <span class="sheet-title">CPU temperature needs a driver</span>
            <span class="sheet-text">
              To read the CPU sensor, Peek uses PawnIO, a free, digitally signed driver. It installs in a few seconds, and Windows will ask for administrator permission.
            </span>
            <div class="sheet-actions">
              <button class="btn-secondary" onClick={onClose}>
                Not now
              </button>
              <button class="btn-primary" onClick={onInstall}>
                Install
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
