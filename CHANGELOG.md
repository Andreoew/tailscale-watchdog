# Changelog

All notable changes to this project are documented in this file.

## [1.0.0] — 2026-12-31

First public release. Experimental.

### Added

- Background watchdog service (`service.sh`) for automatic Tailscale VPN health monitoring and
  recovery on Android and Android TV, distributed as a Shizuku Next ADB module (no root
  required).
- Three recovery modes: Silent, Notification (Experimental), and Visible.
- WebUI with service/VPN status, a recovery-mode selector, a module permission panel, and
  English / Portuguese (pt-BR) localization.
- Self-update support via `update.json`, consumed by Shizuku Next.
- MIT license and module distribution metadata (`module.prop`, `update.json`,
  `shizu_store.json`).
- Packaging script (`tools/build.sh`) producing the release zip.

### Known limitations

See [ROADMAP.md](ROADMAP.md) for the full list from the pre-release audit. Most relevant for this
release:

- VPN health reflects interface presence, not confirmed end-to-end connectivity.
- `dumpsys connectivity` inspection failures are currently treated the same as a confirmed VPN
  failure (fix planned for v1.0.1).
- No lock against multiple simultaneous service instances.
- No distinction between a VPN failure and a voluntary user disconnect.

### Validated on

- TCL Smart TV, Android 11, Shizuku Next `14.0.48-next (2445)`: silent recovery, automatic
  startup after reboot, and ADB/Scrcpy access over Tailscale confirmed.
