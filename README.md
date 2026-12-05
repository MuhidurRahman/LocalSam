# LocalSAM for Windows

LocalSAM is a Windows desktop app for browsing and playing movies and TV series from the DhakaFlix catalog. It indexes the catalog for search and streams videos from DhakaFlix when you press Play. Your likes, ratings, viewing progress, and playback preferences are stored on your PC.

## Download V6.5 · Build 1 pre-release

[Windows installer](https://github.com/MuhidurRahman/LocalSam/releases/download/v6.5/LocalSAM-Setup-V6.5.exe) · [Detailed changelog](https://github.com/MuhidurRahman/LocalSam/releases/tag/v6.5)

- My Library opens on All, with Continue watching and separate Movies and Series sections.
- The player supports picture-in-picture, keyboard shortcuts, and configurable playback defaults.
- Settings shows DhakaFlix scan progress, the release version, and the build number.

Use **Settings → Updates** if your installed version supports signed updates. For an earlier V6.5 test build, run the installer above directly.

## Requirements

- Windows 10 or 11 (64-bit).
- **A network connection that can reach SAM Online’s DhakaFlix (7Line) service.** Catalog updates and playback depend on that connection. Ask [SAM Online](https://sambd.com/) whether your connection includes access.
- [Check access from your network](http://172.16.50.4/) before installing.

## Install and get started

1. Download the Windows setup `.exe` above or from **Releases**.
2. Run the installer, then open **LocalSAM** from the Windows Start menu.
3. On first launch, LocalSAM checks whether your PC can reach DhakaFlix. Once connected, let the app index the catalog. You can see the scan progress under **Settings → DhakaFlix**.
4. Browse **Movies** or **Series**, or type a title in the search field. Click a title’s artwork to play or resume it, or click its info icon to open the details page.
5. Use **Library** to find liked and rated titles or resume playback. Use **Settings → Preferences** to set your default audio language and subtitle options.

## If DhakaFlix is unreachable

Connect your PC to a network with DhakaFlix access and check the connection again under **Settings → DhakaFlix**. A previously indexed catalog may still be available to browse. Playback and fresh catalog updates resume when the source is reachable.

## Credits and license

Muhidur Rahman built LocalSAM and owns its original application code and design. SAM Online operates DhakaFlix (7Line) and retains its rights in the service, infrastructure, and branding. Rights in the media remain with the respective rights holders. Thanks to SAM Online for making DhakaFlix available. [Developer website](https://muhidurrahman.space/) · [SAM Online](https://sambd.com/) · [LocalSAM license](LICENSE)
