# Stylish Shop Inventory Library 0.1.0
Experimental Foundry V14 / dnd5e companion for Stylish Shop 2.0.1+.

Manifest (once the first release is published): https://github.com/halcyonstar85/stylish-inventory-library/releases/latest/download/module.json

Install with the manifest URL in Foundry's module manager or by extracting the module folder into Foundry Data/modules, restart Foundry, activate the module in the world. Open Actors sidebar > Inventory Library, or run a Script macro: `game.modules.get("stylish-inventory-library").api.open()`.

Create the Stylish Shop on a world Actor first. Close its settings window before import. Select merchant, settlement tier, source compendiums and policy. Generate preview, deselect unwanted products and edit stock, then import. Reopen Stylish Shop settings. Source prices and documents remain intact. No sourcebook content is bundled; import owned D&D Beyond items into Foundry first. World items and DDB-like compendiums get precedence when names match. Explicit 2024 items excluded by default; unknown editions cannot be identified reliably. Unpriced items are excluded by default. Merchant classification is based on metadata and English name heuristics. Services and mounts represented as Actors are not generated; create these manually. Repeated imports append categories and can duplicate stock. Test on a disposable shop before using a live merchant. The Stylish Shop API is documented but runtime behavior (category ID and stock field normalization) has not been tested in Foundry. Import writes incrementally and does not roll back on failure. No direct drag/drop into the Products & stock UI yet. No server changes or network calls are made by the module.

## Publishing updates
Change the version and matching version-specific download URL in module.json, commit the changes, and run the release workflow on main. The workflow validates the sources and publishes the versioned ZIP and manifest to GitHub Releases.
