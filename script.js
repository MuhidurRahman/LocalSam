'use strict';

// Paste the URL of the uploaded .exe asset from your GitHub Release.
// Example: https://github.com/OWNER/REPO/releases/download/v5.6/LocalSAM-Setup-V5.6.exe
const RELEASE_DOWNLOAD_URL = '';

const downloadLink = document.getElementById('download-link');
const downloadStatus = document.getElementById('download-status');

if (RELEASE_DOWNLOAD_URL.trim()) {
  try {
    const url = new URL(RELEASE_DOWNLOAD_URL);
    const isInstaller = /^\/[^/]+\/[^/]+\/releases\/(?:latest\/download|download\/[^/]+)\/[^/]+\.exe$/i.test(url.pathname);

    if (url.origin !== 'https://github.com' || url.username || url.password || !isInstaller) {
      throw new Error('Expected a GitHub Release installer URL.');
    }

    downloadLink.href = url.href;
    downloadLink.removeAttribute('aria-disabled');
    downloadStatus.hidden = true;
  } catch {
    downloadStatus.textContent = 'The installer link is unavailable.';
  }
}
