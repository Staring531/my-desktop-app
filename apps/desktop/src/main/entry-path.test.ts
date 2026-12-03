import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const here = dirname(fileURLToPath(import.meta.url));
const entrySource = readFileSync(join(here, 'index.ts'), 'utf8');

describe('personal-time product entry source', () => {
  it('does not import or call the retired team product path', () => {
    expect(entrySource).not.toMatch(/createCoordinator/);
    expect(entrySource).not.toMatch(/createFileStore/);
    expect(entrySource).not.toMatch(/focusWriter/);
    expect(entrySource).not.toMatch(/DESKTOP_CHANNELS/);
    expect(entrySource).not.toMatch(/ipcMain/);
    expect(entrySource).not.toMatch(/webPreferences\s*:\s*\{[^}]*preload/s);
    expect(entrySource).not.toMatch(/preload\s*:/);
    expect(entrySource).not.toMatch(/ELECTRON_RENDERER_URL/);
    expect(entrySource).not.toMatch(/renderer\/index\.html/);
  });

  it('loads the resolved website origin and Soft Signal shell failure', () => {
    expect(entrySource).toMatch(/resolveWebsiteOrigin/);
    expect(entrySource).toMatch(/WEBSITE_ORIGIN/);
    expect(entrySource).toMatch(/shellFailureDataUrl/);
    expect(entrySource).toMatch(/will-navigate/);
    expect(entrySource).toMatch(/setWindowOpenHandler/);
    expect(entrySource).toMatch(/setPermissionRequestHandler/);
  });
});
