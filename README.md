![Tailscale Watchdog](banner.png)


# Tailscale Watchdog

Automatic Tailscale VPN monitoring and recovery for Android and Android TV using Shizuku Next.

> **Status:** v1.0.3 remains the published release. v1.0.4 is under homologation; isolated detector checks passed on Android 11 and Android 16.

## Overview

Tailscale Watchdog is an independent community project that monitors a Tailscale VPN connection on Android and Android TV and attempts to restore it automatically if the VPN interface becomes unavailable. It runs as a Shizuku Next ADB module — a background shell service plus an optional WebUI — and requires no root.

## Requirements

- [Tailscale](https://tailscale.com) installed and signed in to a tailnet.
- [Shizuku Next](https://github.com/rushiranpise/Shizuku-Next) installed and running (via ADB/wireless debugging, or root), with its service active.
- The module's shell bridge / Full Trust permission granted in the Shizuku Next manager, since both the background service and the WebUI run shell commands (`pm`, `ip`, `dumpsys`, `am`, `cmd notification`).

## Installation

1. Install and start [Shizuku Next](https://github.com/rushiranpise/Shizuku-Next). On Android TV, this is typically done over `adb connect`/`adb pair` from a computer on the same network — see the Shizuku Next README for the exact steps for your device.
2. Install Tailscale and sign in.
3. Download `Tailscale-Watchdog-<version>.zip` from this repository's [Releases](https://github.com/Andreoew/tailscale-watchdog/releases) page.
4. Import the zip as an ADB module in the Shizuku Next manager and enable it.
5. Grant the module's shell bridge / Full Trust permission when prompted.
6. Open the module's WebUI to check status and choose a recovery mode.

Install **v1.0.2 or later by hand once** if the device still has v1.0.0 or v1.0.1. Those packages did not ship the `update.json` pointer that Shizuku Next reads from the installed module, so they cannot offer an in-app update. After v1.0.2 is installed, later versions can be offered from the module card.

## How it works

- A background loop (`service.sh`) runs every 30 seconds, starting once the device has finished booting.
- It looks for a Tailscale `tun` interface carrying a Tailscale CGNAT address (`100.64.0.0/10`), cross-checked against Android's own VPN network list (`dumpsys connectivity`). If `ip` or `dumpsys connectivity` cannot be inspected, the check records `inspection_error` and does not treat that failure as a disconnected VPN.
- If the VPN is missing for two consecutive checks, after a short cooldown it attempts recovery according to the selected mode:
  - **Silent** — sends a reconnect request to Tailscale without opening its interface.
  - **Notification (Experimental)** — same as Silent, plus a request for an Android notification once the VPN comes back. Notification delivery is not guaranteed on every device or Android version — Android TV in particular does not have a phone-style notification shade — which is why this mode stays marked experimental.
  - **Visible** — opens the Tailscale app so reconnection can be completed on screen.
- Status (service state, VPN state, recovery attempts, last result) is written to a local state file that the WebUI polls every 10 seconds.

## Compatibility and acknowledgments

Tailscale Watchdog is built on top of [Shizuku Next](https://github.com/rushiranpise/Shizuku-Next), a community fork of Shizuku that adds the ADB module system and the shell bridge this project's service and WebUI depend on. **Tailscale Watchdog is an independent module with no official affiliation with the Shizuku Next project or with Tailscale Inc.** Both are credited here as the platforms this module runs on, not as partners, maintainers, or sponsors of this project.

- Shizuku Next: <https://github.com/rushiranpise/Shizuku-Next> (installation instructions in its README)
- Tailscale: <https://tailscale.com>

**Homologated configuration:**

- Shizuku Next `14.0.48-next (2445)`.
- Device: TCL Smart TV, Android 11.
- Confirmed: silent recovery, automatic startup after reboot, and ADB/Scrcpy access over Tailscale.

The unreleased v1.0.4 detector was also tested on Android 16 with an active VPN. Full module recovery and startup after reboot on that device remain unverified.

For v1.0.4, detection additionally matches the Tailscale package UID and VPN transport to the same CGNAT tunnel. This does not establish end-to-end reachability.

## Known limitations

This is a first, experimental release. A pre-release technical audit of `service.sh` identified the following limitations, tracked with planned fixes in [ROADMAP.md](ROADMAP.md):

- **Interface presence vs. effective connectivity.** The health check confirms the Tailscale interface exists with a valid address and that Android reports a VPN network, but does not yet confirm end-to-end connectivity. A present-but-stuck tunnel may be reported as healthy.
- **No lock against multiple simultaneous service instances.** If the service is started more than once, both instances monitor and may act independently.
- **No distinction for a voluntary disconnection.** If the VPN is turned off intentionally, the watchdog will still try to reconnect it after the usual detection window.
- **Notification mode is experimental** for the reason above, and is not expected to reliably show on every device.

See [ROADMAP.md](ROADMAP.md) for the full list and planned versions.

## Author

**André de Souza** — ADSS

## Disclaimer

This is an independent community project. It is **not affiliated with, maintained by, sponsored by, or endorsed by Tailscale Inc. or the Shizuku Next project.** Tailscale is a trademark of its respective owner.

## License

MIT — see [LICENSE](LICENSE).
