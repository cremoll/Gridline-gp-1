# Gridline GP

An original 3D open-wheel racing game that runs in the browser and installs on a phone like an app.

**Play:** https://cremoll.github.io/Gridline-gp-1/ (hosted with GitHub Pages from the `main` branch)

## Put it on your phone
1. Open the link above on your phone and play once while online, so it caches everything.
2. Add it to the home screen:
   - **iPhone/iPad (Safari):** tap Share, then **Add to Home Screen**.
   - **Android (Chrome):** tap the ⋮ menu, then **Install app** (or **Add to Home screen**).
3. Launch it from the icon. It opens fullscreen in landscape and works offline.

When you change any game file, bump `VERSION` in `sw.js` so installed copies pick up the update.

## Native apps
The `capacitor/` folder holds the Capacitor setup for building Android and iOS apps. To use it, copy its files next to a `www/` folder containing the game files from the root of this repo, then follow `capacitor/README.md`.

## Credits
See [CREDITS.md](CREDITS.md). Libraries: three.js r128 (MIT). Fonts: Saira and Saira Condensed (SIL OFL 1.1).
The car, driver and helmet geometry was built from scratch. These CC Attribution 4.0 models from Sketchfab were used only to measure proportions, and none of their files are included:
- "2027 Formula 1 Car" by abuhossain844
- "Race Car Driver" and "Race Car Driver - Low Poly" by tomkart
