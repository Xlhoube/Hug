export const REPO_SLUG = 'Xlhoube/Hug';
export const RELEASES_API_URL = `https://api.github.com/repos/${REPO_SLUG}/releases/latest`;
export const RELEASES_PAGE_URL = `https://github.com/${REPO_SLUG}/releases/latest`;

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
      return { status: 'error', currentVersion, httpStatus: res.status };
    }
    const data = await res.json();
    const latestTag = data.tag_name || '';
    const apkAsset = Array.isArray(data.assets)
      ? data.assets.find((a) => typeof a.name === 'string' && a.name.toLowerCase().endsWith('.apk'))
      : null;
    const downloadUrl = (apkAsset && apkAsset.browser_download_url) || data.html_url || RELEASES_PAGE_URL;
    const hasUpdate = isNewerVersion(latestTag, currentVersion);
    return {
      status: hasUpdate ? 'update_available' : 'up_to_date',
      currentVersion,
      latestVersion: latestTag.replace(/^v/i, ''),
      downloadUrl,
      releaseUrl: data.html_url || RELEASES_PAGE_URL
    };
  } catch {
    return { status: 'offline', currentVersion };
  }
}
