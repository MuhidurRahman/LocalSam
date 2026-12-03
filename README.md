# LocalSAM download page

A single static page for the LocalSAM Windows app. Open `index.html` to preview it. The Tailwind styles and Font Awesome icons are bundled with the page.

## Set the download link

1. Attach the Windows installer to a GitHub Release.
2. Copy the URL of the uploaded `.exe` asset and paste it into `RELEASE_DOWNLOAD_URL` near the top of `script.js`.

   ```js
   const RELEASE_DOWNLOAD_URL = 'https://github.com/OWNER/REPO/releases/download/v5.6/LocalSAM-Setup-V5.6.exe';
   ```

   Use the release's actual tag and asset filename. The button follows the asset URL directly. While the setting is blank, the page displays “Installer link coming soon.”

## Publish on GitHub Pages

Copy the contents of this folder into the root of your Pages repository, or into its `docs/` folder. In **Settings → Pages**, choose **Deploy from a branch**, then select your branch and the folder that contains `index.html`. Keep the files together so the relative links work on the published site.

- [Configure a publishing source for GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Link to GitHub releases and release assets](https://docs.github.com/en/repositories/releasing-projects-on-github/linking-to-releases)

## License

See [LICENSE](LICENSE) for the LocalSAM terms and third-party notices.
