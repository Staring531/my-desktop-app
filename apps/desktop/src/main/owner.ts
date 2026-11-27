/** Personal-time desktop process owner (TD-PT-4 / PTD-003). No focusWriter. */

export type OwnerApp = {
  openWindow: () => void;
  focusExisting: () => void;
  windowCount: () => number;
};

export function startOwner(deps: {
  requestLock: () => boolean;
  onSecondInstance: (handler: () => void) => void;
  quit: () => void;
  whenReady: (start: () => void) => void;
  onActivate: (handler: () => void) => void;
  onAllClosed: (handler: () => void) => void;
  platform: string;
  begin: () => OwnerApp;
}): void {
  if (!deps.requestLock()) {
    deps.quit();
    return;
  }
  let owner: OwnerApp | undefined;
  deps.onSecondInstance(() => owner?.focusExisting());
  deps.whenReady(() => {
    owner = deps.begin();
    deps.onActivate(() => {
      if (owner !== undefined && owner.windowCount() === 0) owner.openWindow();
    });
    owner.openWindow();
  });
  deps.onAllClosed(() => {
    if (deps.platform !== 'darwin') deps.quit();
  });
}
