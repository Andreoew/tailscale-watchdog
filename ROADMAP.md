# Roadmap

This file tracks items identified in the pre-release technical audit of `service.sh` and of the
release packaging/distribution metadata, together with the version each is planned for. Nothing
listed here is fixed yet unless stated otherwise — v1.0.0 ships with these items open by design.

## v1.0.1

Homologation release used only to validate the Shizuku Next self-update flow
(`update.json` → zip download → reinstall). No service, WebUI, or recovery behavior changes.
The installed module did not offer the update: Shizuku Next reads an `update.json` pointer
from the installed zip, and that file was not packaged.

## v1.0.2

Fixes the update packaging contract. The zip ships `update.json` containing the remote
manifest URL (`update.url`). The unrecognized `updateJson` key is removed from `module.prop`.
No service, WebUI, or recovery behavior changes. Devices on 1.0.0 or 1.0.1 need one manual
install of this zip before later updates can be offered in the manager.

## v1.0.3

- **`dumpsys connectivity` failures conflated with "VPN down."** Fixed. A failed
  `dumpsys connectivity` call now has its own guarded branch, matching the existing
  `ip -o addr show` handling. Inspection failure sets `result=inspection_error` without
  incrementing the failure counter or triggering recovery. A successful inspection that finds
  no VPN is still treated as disconnected.

## v1.0.4 (unreleased)

- Cross-version VPN detection using the Tailscale package UID, VPN transport and matching tunnel.
- Restricted temporary files avoid shell argument limits on large connectivity dumps.
- Isolated detector tests passed on Android 11 and 16; full module homologation pending.
- Keep the public update manifest at v1.0.3 until the new release asset is available.

## Backlog (no version assigned yet)

- **Interface presence vs. effective connectivity.** `vpn=up` / `result=healthy` are granted based
  on interface + address + "a VPN network exists," not on confirmed end-to-end reachability.
  Candidate fix: check the `VALIDATED` network capability Android reports per network in
  `dumpsys connectivity` (its own internet-reachability check for that network), which needs no
  root and no Tailscale CLI access.
- **No lock against multiple simultaneous instances.** The service has no PID/lock file. If
  started twice (manual restart from the Shizuku Next manager, a service rebind), both instances
  monitor and act independently, which can duplicate recovery actions and make the `attempts`
  counter shown in the WebUI unreliable. Candidate fix: an atomic `mkdir`-based lock with a PID
  file, with staleness checked against the current `boot_id`.
- **No distinction for voluntary disconnection.** The watchdog cannot tell a crashed VPN from one
  the user turned off on purpose, and will attempt to reconnect either way after the normal
  detection window. Candidate fix: a persisted pause toggle, exposed from the WebUI, that the
  monitoring loop checks before triggering recovery — independent of the three existing recovery
  modes, which stay as they are.
- **Symlink/TOCTOU hardening on first write.** `/data/local/tmp` is world-writable (sticky bit).
  Before the state/mode files exist and are owned by the service, a pre-created symlink at the
  same path could redirect the first write. Low real-world risk under SELinux-enforcing stock
  Android, higher on more permissive Android TV builds. Candidate fix: refuse to write through an
  existing non-regular file before creating the `.tmp` file.
- **Interface-naming / address assumptions.** Detection assumes a `tunN` interface with a
  `100.64.0.0/10` address. Correct today, but implicitly coupled to Tailscale's current Android
  implementation.
- **Startup robustness.** A failure to read `/proc/sys/kernel/random/boot_id` at launch exits the
  script with no retry.
- **Storage location assumptions.** `/data/local/tmp` has no formal persistence guarantee across
  all ROMs; some vendor cleanup routines could clear it. Not observed on the homologated device.
- **Duplicated contract between `service.sh` and `webui/app.js`.** Both hardcode the same file
  paths and the `STATE` field order independently; a future change to one without the other would
  silently break the WebUI. Consider documenting the field order as a single source of truth
  before any protocol change.

## Catalog / distribution metadata

- **`shizu_store.json` — confirmed applicable, kept as-is for 1.0.0.** Investigation (prompted by
  comparing this file against
  [miuiadmin/Berry-FCM](https://github.com/miuiadmin/Berry-FCM), another shell-only ADB module)
  found that the Shizuku Next ecosystem has two unrelated consumers of a file with this exact
  name:
  - [ShizuCoreFetch](https://github.com/elhizazi1/ShizuCoreFetch) — a dedicated Android store for
    full Shizuku-dependent **APKs**. Its `shizu_store.json` schema requires `app_name`,
    `package_name`, `short_description`, and `icon_url`, which assume an installable package and
    do not apply to an ADB module like this one (shell script + WebUI, no APK, no package name).
  - [rushiranpise/shizuku-modules](https://github.com/rushiranpise/shizuku-modules) (the "Shizuku
    Apps Directory," maintained by the Shizuku Next author) — a crawler that treats
    `shizu_store.json` as optional, field-by-field enrichment. It reads `requires_shizuku` as the
    actual Shizuku-usage signal, and merges `category`, `license`, and `homepage` when present,
    with no required fields and no package name assumption. This is the convention
    `miuiadmin/Berry-FCM` follows, and the one our current file already matches exactly
    (`name`, `description`, `requires_shizuku`, `category`, `license`, `homepage`).

  Conclusion: our `shizu_store.json` is valid for the ADB-module-friendly directory crawler and is
  intentionally not shaped for the APK-only ShizuCoreFetch store, since this project ships no APK.
  No change made for 1.0.0. Revisit only if a future version ships something with a real Android
  package identity.
