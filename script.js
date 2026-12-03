'use strict';
const RELEASE_DOWNLOAD_URL = 'https://github.com/MuhidurRahman/LocalSam/releases/download/v6.1.1/LocalSAM-Setup-V6.1.1.exe';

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
