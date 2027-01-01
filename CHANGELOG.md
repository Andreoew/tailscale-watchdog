# Changelog

All notable changes to this project are documented in this file.

## [1.0.4] — Unreleased

### Fixed

- Identify the Tailscale VPN by its package UID, VPN transport and matching CGNAT tunnel.
- Read connectivity dumps from restricted temporary files to avoid Android shell argument limits.
- Preserve inspection-error handling and existing recovery modes.

### Validation

- Isolated detector checks passed on Android 11 and Android 16 with active VPNs.
- Android 11 disconnected and reconnected detection passed. Full module recovery testing is pending.

## [1.0.3] — 2026-12-31

Distinguishes a `dumpsys connectivity` inspection failure from a disconnected VPN.

### Fixed

- `service.sh` now runs `dumpsys connectivity` in its own guarded branch, matching the existing
  `ip -o addr show` error handling.
- A failed inspection sets `result=inspection_error` and leaves the VPN state unknown. It does
  not increment the failure counter or trigger recovery.

### Unchanged

- WebUI, banners, recovery modes, and the 1.0.2 update pointer packaging.
- Other audit items remain in [ROADMAP.md](ROADMAP.md).

## [1.0.2] — 2026-12-31

Fixes the Shizuku Next update mechanism. No functional, interface, or service behavior changes.

### Fixed

- The release zip now ships `update.json` as the URL of the remote manifest, which is the
  format Shizuku Next actually reads from an installed module.
- Removed the unrecognized `updateJson` property from `module.prop`.
- Remote manifest updated to `1.0.2` / `versionCode` `102`.

### Notes

- Devices still on 1.0.0 or 1.0.1 need one manual install of this zip. Those earlier packages
  did not include the update pointer, so the manager never offered an update.
- `service.sh`, WebUI, and recovery behavior are identical to 1.0.1.
- The `dumpsys connectivity` inspection-failure fix remains pending and is now planned for
  v1.0.3 (see [ROADMAP.md](ROADMAP.md)).

## [1.0.1] — 2026-12-31

Homologation release. Its only purpose is to validate the Shizuku Next update mechanism
(`update.json` → zip download → reinstall). No functional, interface, or service behavior
changes.

### Changed

- Version metadata bumped to `1.0.1` / `versionCode` `101`.
- `update.json` points to the `v1.0.1` release asset.

### Unchanged

- `service.sh`, WebUI, and recovery behavior are identical to 1.0.0.
- The `dumpsys connectivity` inspection-failure fix remains pending and is now planned for
  v1.0.2 (see [ROADMAP.md](ROADMAP.md)).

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
