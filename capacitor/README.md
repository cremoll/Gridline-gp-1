# Gridline GP mobile app

There are two ways to get the game onto a phone.

## 1. Install it from a web link (no app store, works today)

`www/` is a complete offline web app. It has a manifest, icons, a service worker, fullscreen landscape launch and every library and font bundled.

1. Host the `www/` folder on any HTTPS static host, such as GitHub Pages, Netlify or Cloudflare Pages. Service workers and installing need HTTPS (or `localhost`).
2. Open the link on the phone and play once while online, so it caches everything.
3. Add it to the home screen:
   - **iPhone/iPad (Safari):** tap Share, then **Add to Home Screen**.
   - **Android (Chrome):** tap the ⋮ menu, then **Install app** (or **Add to Home screen**).
4. Launch it from the icon. It opens fullscreen in landscape and works offline from then on.

To try it on a computer: run `npm run serve` and open http://localhost:8080.

If you change any file in `www/`, bump `VERSION` in `www/sw.js` so phones pick up the new files.

## 2. Build real Android and iOS apps with Capacitor

This folder is already a Capacitor project, so the native wrappers load `www/` from inside the app.

**What you need**
- Node.js 24 or newer
- For Android: a recent Android Studio, on Windows, macOS or Linux
- For iOS: a Mac with a recent Xcode
- See the current list at https://capacitorjs.com/docs/getting-started/environment-setup
- To publish: a Google Play developer account (one-time fee) and/or an Apple Developer Program membership (yearly fee)

**Steps**
```bash
npm install
npx cap add android        # creates android/
npx cap add ios            # creates ios/ (Mac only)
npx cap sync
npx cap open android       # build and run from Android Studio
npx cap open ios           # build and run from Xcode
```

**Lock the app to landscape**
- Android: in `android/app/src/main/AndroidManifest.xml`, add `android:screenOrientation="sensorLandscape"` to the `<activity>` tag.
- iOS: in Xcode, under the app target's General tab, Deployment Info, tick only Landscape Left and Landscape Right.

**App icons:** `www/icons/icon-1024.png` is the source image. Run `npx @capacitor/assets generate` (after `npm i -D @capacitor/assets` and copying it to `assets/icon.png`) to make every native size.

**Before publishing:** change `appId` in `capacitor.config.json` from `com.example.gridlinegp` to a reverse domain you own, such as `com.yourname.gridlinegp`.

To get an installable Android APK without the store: in Android Studio, choose Build, then Build App Bundle(s) / APK(s), then Build APK(s), and copy the APK to the phone.
