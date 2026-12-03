/**
 * Personal Time desktop entry (section 2A / TD-PT-4 / PTD-001–PTD-006).
 * Loads the website origin. No preload, no coordinator, no team path.
 */
import { app, BrowserWindow, session } from 'electron';
import { startOwner } from './owner.js';
import { shellFailureDataUrl } from './shell-failure.js';
import { isSameWebsiteOrigin, resolveWebsiteOrigin } from './website-origin.js';

const e2eUserDataDir = process.env.DESKTOP_E2E_USER_DATA_DIR;
if (e2eUserDataDir !== undefined) app.setPath('userData', e2eUserDataDir);

const websiteOrigin = resolveWebsiteOrigin(process.env.WEBSITE_ORIGIN);

function begin(): {
  openWindow: () => void;
  focusExisting: () => void;
  windowCount: () => number;
} {
  return {
    openWindow: () => {
      void openWebsiteWindow();
    },
    focusExisting: () => {
      const existing = BrowserWindow.getAllWindows()[0];
      if (existing === undefined) return;
      if (existing.isMinimized()) existing.restore();
      existing.show();
      existing.focus();
    },
    windowCount: () => BrowserWindow.getAllWindows().length,
  };
}

async function openWebsiteWindow(): Promise<void> {
  const window = new BrowserWindow({
    width: 1200,
    height: 800,
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  attachNavigationGuards(window, websiteOrigin);
  denyUnusedPermissions();

  let showedShellFailure = false;

  const showShellFailure = async (): Promise<void> => {
    if (showedShellFailure || window.isDestroyed()) return;
    showedShellFailure = true;
    await window.loadURL(shellFailureDataUrl());
    if (!window.isDestroyed() && !window.isVisible()) window.show();
  };

  window.webContents.on('did-fail-load', (_event, _code, _desc, url, isMainFrame) => {
    if (!isMainFrame || showedShellFailure) return;
    if (url.startsWith('data:')) return;
    void showShellFailure();
  });

  window.webContents.on('did-finish-load', () => {
    if (!window.isDestroyed() && !window.isVisible()) window.show();
  });

  try {
    await window.loadURL(websiteOrigin);
  } catch {
    await showShellFailure();
  }
}

function attachNavigationGuards(window: BrowserWindow, allowedOrigin: string): void {
  window.webContents.on('will-navigate', (event, url) => {
    if (url.startsWith('data:text/html')) return;
    if (!isSameWebsiteOrigin(url, allowedOrigin)) {
      event.preventDefault();
    }
  });

  window.webContents.on('will-redirect', (event, url) => {
    if (!isSameWebsiteOrigin(url, allowedOrigin)) {
      event.preventDefault();
    }
  });

  window.webContents.setWindowOpenHandler(({ url }) => {
    if (isSameWebsiteOrigin(url, allowedOrigin)) {
      return { action: 'allow' };
    }
    return { action: 'deny' };
  });
}

function denyUnusedPermissions(): void {
  session.defaultSession.setPermissionRequestHandler((_webContents, _permission, callback) => {
    callback(false);
  });
}

startOwner({
  requestLock: () => app.requestSingleInstanceLock(),
  onSecondInstance: (handler) => app.on('second-instance', handler),
  quit: () => app.quit(),
  whenReady: (start) => {
    void app.whenReady().then(start);
  },
  onActivate: (handler) => app.on('activate', handler),
  onAllClosed: (handler) => app.on('window-all-closed', handler),
  platform: process.platform,
  begin,
});
