# AI Caption Plugin for Premiere Pro

This repository is initialized as a **UXP plugin** (modern approach), not CEP.

## Why not `Legacy`

`Window -> Extensions (Legacy)` is for old CEP panels.
This project uses UXP plugins, which Premiere shows under `Window -> UXP Plugins`.

## Project structure

- `plugin/manifest.json` - UXP manifest (`manifestVersion: 5`)
- `plugin/index.html` - panel UI
- `plugin/index.js` - panel logic + Premiere UXP API calls

## Requirements

- Adobe Premiere Pro with UXP plugin support (recommended: latest version; minimum in this manifest is `25.2.0`)
- UXP Developer Tool (UDT), available in Creative Cloud Desktop

## Install UXP Developer Tool (UDT)

1. Open Adobe Creative Cloud Desktop.
2. Go to `Apps`.
3. Search for `UXP Developer Tools`.
4. Click `Install`.
5. Launch it from Creative Cloud (or from your system app launcher).

On first launch, UDT may ask to enable Developer Mode and request admin permissions.

## Add it to Premiere (development/testing)

1. Open Premiere Pro.
2. In Premiere, go to `Preferences -> Plugins` and enable Developer Mode.
3. Restart Premiere Pro.
4. Open UXP Developer Tool.
5. In UDT, click `Add Plugin` and select `plugin/manifest.json`.
6. Click `Load` (or `▶`) in UDT.
7. In Premiere, open the plugin from `Window -> UXP Plugins` and choose `AI Caption Plugin`.

## How to test it

1. Open any project in Premiere.
2. Open the `AI Caption Plugin` panel.
3. Click `Test host connection`.

Expected result: status text starts with `UXP bridge OK...` and shows the active sequence name (or `No active sequence.`).

## Troubleshooting: `Premiere Pro Disconnected` in UDT

If UDT shows `Premiere Pro Disconnected`, UDT is running but not connected to the Premiere host app.

Use this checklist:

1. Make sure Premiere Pro is running and fully loaded.
2. In Premiere, verify `Preferences -> Plugins -> Developer Mode` is enabled.
3. Restart Premiere after changing Developer Mode.
4. In UDT, click `Change` (top-right) and select the running Premiere instance.
5. Try `Load` again in `Developer Workspace`.

## Distribution (install package)

For production packaging, use the `Package` action in UDT to generate a `.ccx` package.
