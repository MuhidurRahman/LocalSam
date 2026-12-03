# LocalSAM for Windows

LocalSAM is a Windows desktop app for browsing and playing movies and TV series from the DhakaFlix catalog. It indexes the catalog for search and streams videos from DhakaFlix when you press Play. Your watchlist, viewing progress, and playback preferences are stored on your PC.

## Requirements

- Windows 10 or 11 (64-bit).
- **A network connection that can reach SAM Online’s DhakaFlix (7Line) service.** Catalog updates and playback depend on that connection. Ask [SAM Online](https://sambd.com/) whether your connection includes access.

## Install and get started

1. Open **Releases** in this repository and download the Windows setup `.exe` from the release assets.
2. Run the installer, then open **LocalSAM** from the Windows Start menu.
3. On first launch, LocalSAM checks whether your PC can reach DhakaFlix. Once connected, let the app index the catalog. You can see the scan progress under **Settings → DhakaFlix**.
4. Browse **Movies** or **Series**, or type a title in the search field. Click a title’s artwork to play or resume it, or click its info icon to open the details page.
5. Use **Library** to find saved titles and resume playback. Use **Settings → Preferences** to set your default audio language and subtitle options.

## If DhakaFlix is unreachable

Connect your PC to a network with DhakaFlix access and check the connection again under **Settings → DhakaFlix**. A previously indexed catalog may still be available to browse. Playback and fresh catalog updates resume when the source is reachable.

## Credits and license

Built by [Muhidur Rahman](https://muhidurrahman.space/). Thanks to [SAM Online](https://sambd.com/) for hosting DhakaFlix. See [LICENSE](LICENSE) for the app’s terms.
