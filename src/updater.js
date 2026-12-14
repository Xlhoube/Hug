export const REPO_SLUG = 'Xlhoube/Hug';
export const RELEASES_API_URL = `https://api.github.com/repos/${REPO_SLUG}/releases/latest`;
export const RELEASES_PAGE_URL = `https://github.com/${REPO_SLUG}/releases/latest`;

const ALLOWED_DOWNLOAD_HOSTS = new Set([
  'github.com',
  'objects.githubusercontent.com',
  'release-assets.githubusercontent.com'
]);

export function parseSemver(versionStr) {
  const clean = String(versionStr || '').trim().replace(/^v/i, '');
  const parts = clean.split('.').map((n) => parseInt(n, 10));
  return [parts[0] || 0, parts[1] || 0, parts[2] || 0];
}

export function isNewerVersion(remoteVersion, currentVersion) {
  const r = parseSemver(remoteVersion);
  const c = parseSemver(currentVersion);
  for (let i = 0; i < 3; i++) {
    if (r[i] > c[i]) return true;
    if (r[i] < c[i]) return false;
  }
  return false;
}

export function isAllowedDownloadUrl(urlStr) {
  if (!urlStr || typeof urlStr !== 'string') return false;
  try {
    const u = new URL(urlStr);
    if (u.protocol !== 'https:') return false;
    const host = u.hostname.toLowerCase();
    return ALLOWED_DOWNLOAD_HOSTS.has(host) || host.endsWith('.githubusercontent.com');
  } catch {
    return false;
  }
}

function extractSha256(digest) {
  if (typeof digest !== 'string') return '';
  const trimmed = digest.trim().toLowerCase();
  if (trimmed.startsWith('sha256:')) {
    return trimmed.slice('sha256:'.length);
  }
  return /^[0-9a-f]{64}$/.test(trimmed) ? trimmed : '';
}

export async function checkForAppUpdate(currentVersion, fetchImpl = typeof fetch === 'function' ? fetch : null) {
  if (!fetchImpl) {
    return { status: 'unavailable', currentVersion };
  }
  try {
    const res = await fetchImpl(RELEASES_API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-store'
    });
    if (!res.ok) {
      if (res.status === 404) {
        return { status: 'private_or_not_found', currentVersion, httpStatus: 404 };
      }
      if (res.status === 403) {
        return { status: 'rate_limited', currentVersion, httpStatus: 403 };
      }
      return { status: 'error', currentVersion, httpStatus: res.status };
    }
    const data = await res.json();
    const latestTag = data.tag_name || '';
    const apkAsset = Array.isArray(data.assets)
      ? data.assets.find((a) => typeof a.name === 'string' && a.name.toLowerCase().endsWith('.apk'))
      : null;
    const assetUrl = apkAsset && isAllowedDownloadUrl(apkAsset.browser_download_url)
      ? apkAsset.browser_download_url
      : null;
    const safeHtmlUrl = isAllowedDownloadUrl(data.html_url) ? data.html_url : RELEASES_PAGE_URL;
    const downloadUrl = assetUrl || safeHtmlUrl;
    const sha256 = apkAsset ? extractSha256(apkAsset.digest) : '';
    const hasUpdate = isNewerVersion(latestTag, currentVersion);
    return {
      status: hasUpdate ? 'update_available' : 'up_to_date',
      currentVersion,
      latestVersion: latestTag.replace(/^v/i, ''),
      downloadUrl,
      isDirectApk: Boolean(assetUrl),
      releaseUrl: safeHtmlUrl,
      sha256,
      releaseNotes: typeof data.body === 'string' ? data.body : ''
    };
  } catch {
    return { status: 'offline', currentVersion };
  }
}

export function getNativeUpdaterPlugin() {
  if (typeof window === 'undefined') return null;
  return window.Capacitor?.Plugins?.AppUpdater || null;
}

export async function getEffectiveAppVersion(fallbackVersion) {
  const plugin = getNativeUpdaterPlugin();
  if (!plugin || typeof plugin.getInstalledVersion !== 'function') {
    return fallbackVersion;
  }
  try {
    const info = await plugin.getInstalledVersion();
    if (info && typeof info.versionName === 'string' && info.versionName.trim()) {
      return info.versionName.trim();
    }
  } catch {
    // ignore native bridge lookup failures
  }
  return fallbackVersion;
}

export async function installAppUpdate(updateInfo, onProgress) {
  if (!updateInfo || !isAllowedDownloadUrl(updateInfo.downloadUrl)) {
    throw new Error('Untrusted download URL');
  }
  const plugin = getNativeUpdaterPlugin();
  if (plugin && typeof plugin.downloadAndInstall === 'function' && updateInfo.isDirectApk !== false) {
    let listenerHandle = null;
    if (typeof onProgress === 'function' && typeof plugin.addListener === 'function') {
      listenerHandle = await plugin.addListener('downloadProgress', (ev) => {
        onProgress(ev);
      });
    }
    try {
      return await plugin.downloadAndInstall({
        url: updateInfo.downloadUrl,
        sha256: updateInfo.sha256 || ''
      });
    } finally {
      if (listenerHandle && typeof listenerHandle.remove === 'function') {
        try {
          await listenerHandle.remove();
        } catch {
          // ignore cleanup failure
        }
      }
    }
  }
  if (typeof window !== 'undefined' && typeof window.open === 'function') {
    window.open(updateInfo.downloadUrl, '_blank', 'noopener,noreferrer');
    return { status: 'opened_browser' };
  }
  return { status: 'unavailable' };
}
