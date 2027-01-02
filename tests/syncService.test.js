import crypto from 'node:crypto';
import { beforeEach, describe, expect, it } from 'vitest';
import { syncBanksFromGitHub } from '../src/core/syncService.js';
import { saveManifest } from '../src/core/storage.js';

function sha256(text) {
  return crypto.createHash('sha256').update(text, 'utf8').digest('hex');
}

function makeResponse(body, { status = 200, ok = status >= 200 && status < 300 } = {}) {
  return {
    ok,
    status,
    json: async () => (typeof body === 'string' ? JSON.parse(body) : body),
    text: async () => (typeof body === 'string' ? body : JSON.stringify(body)),
  };
}

describe('syncBanksFromGitHub', () => {
  const baseManifest = {
    schema_version: '2026.12.3',
    assets: {
      B: { file: 'questions_b.json', sha256: sha256('[{"id":"B1"}]'), count: 1 },
    },
  };

  beforeEach(async () => {
    await saveManifest(baseManifest);
  });

  it('returns up_to_date when tag and manifest match local version', async () => {
    const fetchFn = async (url) => {
      if (url.includes('/releases/latest')) {
        return makeResponse({
          tag_name: 'v1.1.1',
          html_url: 'https://github.com/NGR-Devs/ApruebApp/releases/tag/v1.1.1',
          assets: [
            { name: 'ApruebApp.apk', browser_download_url: 'https://example.com/ApruebApp.apk' },
            { name: 'manifest.json', browser_download_url: 'https://example.com/manifest.json' },
          ],
        });
      }
      if (url === 'https://example.com/manifest.json') {
        return makeResponse(baseManifest);
      }
      throw new Error(`Unexpected URL: ${url}`);
    };

    const res = await syncBanksFromGitHub({ fetchFn, currentAppVersion: '1.1.1' });
    expect(res.status).toBe('up_to_date');
    expect(res.appUpdate.available).toBe(false);
    expect(res.updated).toEqual([]);
  });

  it('returns app_update_available when a newer APK release exists with same bank', async () => {
    const fetchFn = async (url) => {
      if (url.includes('/releases/latest')) {
        return makeResponse({
          tag_name: 'v1.2.0',
          html_url: 'https://github.com/NGR-Devs/ApruebApp/releases/tag/v1.2.0',
          assets: [
            { name: 'ApruebApp-v1.2.0.apk', browser_download_url: 'https://example.com/ApruebApp-v1.2.0.apk' },
            { name: 'ApruebApp.apk', browser_download_url: 'https://example.com/ApruebApp.apk' },
            { name: 'manifest.json', browser_download_url: 'https://example.com/manifest.json' },
          ],
        });
      }
      if (url === 'https://example.com/manifest.json') {
        return makeResponse(baseManifest);
      }
      throw new Error(`Unexpected URL: ${url}`);
    };

    const res = await syncBanksFromGitHub({ fetchFn, currentAppVersion: '1.1.1' });
    expect(res.status).toBe('app_update_available');
    expect(res.appUpdate).toEqual({
      available: true,
      version: '1.2.0',
      tagName: 'v1.2.0',
      apkUrl: 'https://example.com/ApruebApp.apk',
      releaseUrl: 'https://github.com/NGR-Devs/ApruebApp/releases/tag/v1.2.0',
    });
  });

  it('updates changed bank when SHA-256 matches and reports app update if newer tag exists', async () => {
    const nextBankText = JSON.stringify([{ id: 'B-NEW-1' }]);
    const nextManifest = {
      schema_version: '2026.12.4',
      assets: {
        B: { file: 'questions_b.json', sha256: sha256(nextBankText), count: 1 },
      },
    };

    const fetchFn = async (url) => {
      if (url.includes('/releases/latest')) {
        return makeResponse({
          tag_name: 'v1.2.0',
          assets: [
            { name: 'ApruebApp.apk', browser_download_url: 'https://example.com/ApruebApp.apk' },
            { name: 'manifest.json', browser_download_url: 'https://example.com/manifest.json' },
            { name: 'questions_b.json', browser_download_url: 'https://example.com/questions_b.json' },
          ],
        });
      }
      if (url === 'https://example.com/manifest.json') return makeResponse(nextManifest);
      if (url === 'https://example.com/questions_b.json') return makeResponse(nextBankText);
      throw new Error(`Unexpected URL: ${url}`);
    };

    const res = await syncBanksFromGitHub({ fetchFn, currentAppVersion: '1.1.1' });
    expect(res.status).toBe('updated');
    expect(res.updated).toEqual(['B']);
    expect(res.downloadedBanks.B).toEqual([{ id: 'B-NEW-1' }]);
    expect(res.appUpdate.available).toBe(true);
    expect(res.message).toMatch(/v1\.2\.0/);
  });

  it('aborts with checksum_error when downloaded bank SHA-256 does not match', async () => {
    const nextManifest = {
      schema_version: '2026.12.5',
      assets: {
        B: { file: 'questions_b.json', sha256: 'deadbeef', count: 1 },
      },
    };

    const fetchFn = async (url) => {
      if (url.includes('/releases/latest')) {
        return makeResponse({
          tag_name: 'v1.1.1',
          assets: [
            { name: 'manifest.json', browser_download_url: 'https://example.com/manifest.json' },
            { name: 'questions_b.json', browser_download_url: 'https://example.com/questions_b.json' },
          ],
        });
      }
      if (url === 'https://example.com/manifest.json') return makeResponse(nextManifest);
      if (url === 'https://example.com/questions_b.json') return makeResponse('[{"id":"CORRUPT"}]');
      throw new Error(`Unexpected URL: ${url}`);
    };

    const res = await syncBanksFromGitHub({ fetchFn, currentAppVersion: '1.1.1' });
    expect(res.status).toBe('checksum_error');
    expect(res.updated).toEqual([]);
  });

  it('propagates apk sha256, bytes and signed_release from manifest.json when versions match', async () => {
    const apkHash = sha256('fake-apk-binary');
    const manifestWithApk = {
      ...baseManifest,
      apk: {
        file: 'ApruebApp.apk',
        version: '1.2.2',
        tag: 'v1.2.2',
        sha256: apkHash.toUpperCase(),
        bytes: 3123456,
        signed_release: true,
      },
    };

    const fetchFn = async (url) => {
      if (url.includes('/releases/latest')) {
        return makeResponse({
          tag_name: 'v1.2.2',
          html_url: 'https://github.com/NGR-Devs/ApruebApp/releases/tag/v1.2.2',
          assets: [
            {
              name: 'ApruebApp.apk',
              size: 3120000,
              browser_download_url: 'https://github.com/NGR-Devs/ApruebApp/releases/download/v1.2.2/ApruebApp.apk',
            },
            {
              name: 'manifest.json',
              browser_download_url: 'https://github.com/NGR-Devs/ApruebApp/releases/download/v1.2.2/manifest.json',
            },
          ],
        });
      }
      if (url.endsWith('/manifest.json')) return makeResponse(manifestWithApk);
      throw new Error(`Unexpected URL: ${url}`);
    };

    const res = await syncBanksFromGitHub({ fetchFn, currentAppVersion: '1.2.1' });
    expect(res.status).toBe('app_update_available');
    expect(res.appUpdate).toEqual({
      available: true,
      version: '1.2.2',
      tagName: 'v1.2.2',
      apkUrl: 'https://github.com/NGR-Devs/ApruebApp/releases/download/v1.2.2/ApruebApp.apk',
      releaseUrl: 'https://github.com/NGR-Devs/ApruebApp/releases/tag/v1.2.2',
      bytes: 3123456,
      sha256: apkHash,
      signedRelease: true,
    });
  });

  it('ignores manifest apk sha256 when manifest apk version does not match release tag', async () => {
    const manifestWrongApk = {
      ...baseManifest,
      apk: {
        file: 'ApruebApp.apk',
        version: '1.2.0',
        tag: 'v1.2.0',
        sha256: sha256('old-apk'),
        bytes: 2999999,
        signed_release: false,
      },
    };

    const fetchFn = async (url) => {
      if (url.includes('/releases/latest')) {
        return makeResponse({
          tag_name: 'v1.2.2',
          html_url: 'https://github.com/NGR-Devs/ApruebApp/releases/tag/v1.2.2',
          assets: [
            {
              name: 'ApruebApp.apk',
              size: 3120000,
              browser_download_url: 'https://github.com/NGR-Devs/ApruebApp/releases/download/v1.2.2/ApruebApp.apk',
            },
            {
              name: 'manifest.json',
              browser_download_url: 'https://github.com/NGR-Devs/ApruebApp/releases/download/v1.2.2/manifest.json',
            },
          ],
        });
      }
      if (url.endsWith('/manifest.json')) return makeResponse(manifestWrongApk);
      throw new Error(`Unexpected URL: ${url}`);
    };

    const res = await syncBanksFromGitHub({ fetchFn, currentAppVersion: '1.2.1' });
    expect(res.status).toBe('app_update_available');
    expect(res.appUpdate.sha256).toBeUndefined();
    expect(res.appUpdate.signedRelease).toBeUndefined();
    expect(res.appUpdate.bytes).toBe(3120000);
  });
});
