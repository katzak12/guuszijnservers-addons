# GuusZijnServers Add-ons

Small add-ons for a self-hosted [PufferPanel](https://pufferpanel.com) 3 game server panel. They do not modify PufferPanel itself: a reverse proxy (Nginx Proxy Manager) injects one script into the panel page.

## What it adds

- **Add-ons tab** on Minecraft and Terraria (tModLoader) servers (admins only)
  - Detects the server type and Minecraft version (Paper, Purpur, Spigot, Velocity, BungeeCord, Sponge, hybrids; Fabric/Forge/NeoForge/Quilt are detected, mod support is in progress).
  - Search and install plugins from Modrinth, Hangar and SpigotMC (via Spiget), with required dependencies.
  - Recognises plugins that were added by hand (by file hash, or by the name and version in the jar) so they can be updated too.
  - Categories and sorting like Modrinth, endless scrolling, and project pages inside the panel (descriptions are sanitized).
  - Plugin add-ons from GitHub releases and dev builds from Jenkins (EssentialsX) are followed too.
  - Installed list with update check, enable/disable and remove.
  - Mods for Fabric, Quilt, Forge and NeoForge servers (server-side mods only), and Modrinth modpacks (.mrpack) with update, reinstall and automatic skipping of client-only mods.
  - Terraria (tModLoader): list .tmod mods with name and version, enable/disable (enabled.json), remove with backup, upload.
  - Every update or removal first keeps a copy in `plugins/.gg-backup`.
  - Server jar updates for Paper: newer builds of the same Minecraft version, with changelog and a backup of the old jar (no reinstall, so settings stay).
  - "Restart now" prompt after changes while the server is running.
  - Uses the panel's own login session and file API, so it can only touch servers the logged-in user may manage.
- **New server from a modpack** on the "add server" page: pick a Fabric modpack from Modrinth; a Fabric server with the pack's Minecraft and loader version is created, installed and filled with the pack.
- **"Meer" tab** that groups Users, SFTP, Backups and Admin into one dropdown.
- **Loading screen** instead of the white flash while the panel loads.

## Files

| File | Purpose |
|---|---|
| `panel.js` | The add-on script (readable source) |
| `panel.min.js` | Minified build that is served (about 22 KB gzipped) |
| `nginx/advanced-config.conf` | Nginx Proxy Manager snippet that injects the script and loading screen and serves `/gg/panel.js` |
| `scripts/paper-download` | Install-step helper that downloads Paper through PaperMC's current download API |

## Install

1. Copy `panel.min.js` (built from `panel.js` with `npx terser panel.js -c -m -o panel.min.js`) to Nginx Proxy Manager's data volume as `data/gg/panel.js`.
2. Add the contents of `nginx/advanced-config.conf` to the proxy host of the panel (Advanced tab).
3. Reload the panel.

## Status

Personal project for one server, single admin. Mods and modpacks are next.
