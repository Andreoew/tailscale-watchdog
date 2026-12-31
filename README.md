![Tailscale Watchdog](banner.png)


# Tailscale Watchdog

Automatic Tailscale VPN monitoring and recovery for Android and Android TV using Shizuku Next.

> **Status:** Early development and device testing. No public release is available yet.

## Overview

Tailscale Watchdog is an independent community project designed to monitor a Tailscale VPN connection and attempt to restore it if the VPN interface becomes unavailable.

The project is currently being tested as a **Shizuku Next module**, with particular attention to Android TV devices where VPN services may not reconnect reliably after a reboot.

## Planned features

- Automatic VPN health checks and recovery.
- Background recovery without opening the Tailscale app.
- Optional visible recovery mode.
- WebUI for service status and recovery settings.
- Update support via GitHub releases (under evaluation).

## Development status

Initial testing on an Android 11 TV confirmed automatic VPN recovery after reboot without displaying the Tailscale interface. Compatibility across devices and Android versions has **not yet been established**.

Documentation, installation instructions, package downloads, and update support will be added after further testing.

## Author

**André de Souza** — ADSS

## Disclaimer

This is an independent community project. It is **not affiliated with, maintained by, sponsored by, or endorsed by Tailscale Inc.** Tailscale is a trademark of its respective owner.

## License

To be determined before the first public source release.
