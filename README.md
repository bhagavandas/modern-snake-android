# Neon Snake — React + Capacitor Android

A modern neon-styled Snake game built with React, Vite, HTML/CSS and Capacitor. Gameplay runs locally and works offline after installation. No backend or account is required.

## Features
- 20 × 20 game board, snake growth, food, wall/self collision
- Easy, Medium and Hard speeds
- Swipe gestures, on-screen D-pad, and keyboard controls (arrow keys / WASD)
- Score and persistent best score (localStorage)
- Start, pause, resume, restart, game-over state
- Optional synthesized sound effects
- Responsive layout and Android safe-area support

## Requirements
- Node.js 20 or newer (LTS recommended)
- npm
- Android Studio (current stable) with Android SDK installed
- JDK 17 (Android Studio's bundled JBR is usually suitable)

## Run in a browser first
```bash
npm install
npm run dev
```
Open the local URL printed by Vite. For a production web build:
```bash
npm run build
```

## Create the Android project
Run these commands from the project folder:
```bash
npm install
npx cap add android
npm run android:sync
npm run android:open
```
`npx cap add android` creates the native `android/` folder. It is intentionally not included in this source archive; generate it on your machine using the command above.

In Android Studio:
1. Wait for Gradle sync to finish.
2. Select an emulator or connect an Android phone with USB debugging enabled.
3. Press **Run** to install and launch the app.

## Build an APK
In Android Studio choose **Build → Build Bundle(s) / APK(s) → Build APK(s)**. Android Studio will show the APK location when complete. For a signed release, choose **Build → Generate Signed Bundle / APK** and follow the signing wizard. Keep your keystore and passwords private and backed up.

Alternative command line build after creating the Android project:
```bash
cd android
./gradlew assembleDebug
```
On Windows use:
```bat
cd android
gradlew.bat assembleDebug
```
Debug APK output: `android/app/build/outputs/apk/debug/app-debug.apk`.

## Updating the app
After changing React source files:
```bash
npm run android:sync
```
Then rebuild/run from Android Studio.

## App identity
- App name: Neon Snake
- Application ID: `com.riydanjack.neonsnake`

Change `appId` in `capacitor.config.json` before publishing if you need a different unique package ID. If the native Android folder already exists, run `npx cap sync android` after changing configuration.

## Notes
- The game does not need internet access for gameplay. The font is imported from Google Fonts for browser styling; if offline, the device falls back to system fonts. To make typography fully self-contained, remove the Google Fonts `@import` at the top of `src/styles.css`.
- High score is stored on the device in browser localStorage and is local to that app installation.
