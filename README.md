# GYM BRO

A mobile-first Arabic/English workout guide for beginners.

## Run locally
Open `index.html` in a browser, or serve this folder with any static web server. The service worker works on HTTPS or localhost.

## Publish with GitHub Pages
1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select `main` and `/(root)`, then Save.
4. Wait for the Pages URL to appear.

## Offline behavior
The app shell is cached after the first successful visit over HTTPS. Exercise photos are hosted remotely and may need an internet connection; the written exercise guide remains part of the app shell. This is not full offline media support.

## Safety
The guides are general educational information, not a substitute for in-person coaching. Start with comfortable resistance, use controlled movement, and ask a qualified gym coach to check machine setup and technique.

## Current scope
- Arabic/English interface
- Search and muscle-group filters
- Exercise detail sheets with setup, movement and return steps
- Installable PWA shell and service-worker cache

Exercise photography is illustrative and should be checked against the exact machine model at the gym.