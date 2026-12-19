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
- The app shell is cached after the first successful visit over HTTPS.
- Exercise photos are cached when available and may need one online visit first.
- Offline videos are saved individually from each exercise's **Save video offline** button. Keep the app open until the saved confirmation appears.
- Video files use the browser Cache API and remain on that device/browser profile. Clearing site data can remove them.
- The video library is intentionally partial: only videos with a suitable reusable licence and a close exercise match are included. Do not assume an exercise has an offline video unless its detail page shows the save button.

## Photo credits and licences
- Exercise photos in `exercises-img/` come from the [free-exercise-db](https://github.com/yuhonas/free-exercise-db) dataset. The images are by Everkinetic and are licensed under CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/). They were cropped and resized for this app.

## Video credits and licences
- Lat Pulldown and Leg Press: Workout Free Videos project, released under CC0 1.0 Universal: https://github.com/namnq/workout-free-videos
- Push-up: Centers for Disease Control and Prevention (CDC), U.S. federal government work, public domain. Source file: https://commons.wikimedia.org/wiki/File:Muscle_Strengthening_at_Home_-_Push-ups.webm

## Safety
The guides are general educational information, not a substitute for in-person coaching. Start with comfortable resistance, use controlled movement, and ask a qualified gym coach to check machine setup and technique.

## Current scope
- Arabic/English interface
- Shared exercise library in `exercises.js` (147 exercises across gym machines, cable, barbell, dumbbell, Smith machine, bodyweight, calisthenics, resistance bands and home workouts)
- Full-metadata search plus filters for muscle group, equipment, exercise type and difficulty
- Exercise detail sheets with muscles, setup, steps, breathing, common mistakes, sets/reps, alternatives, honest video language notes and 3D anatomy highlighting
- A local photo for every exercise
- Training plans page (`plans.html`): Arnold Split, Push/Pull/Legs, Upper/Lower, Beginner Full Body, Bro Split, PHUL, and Glutes & Legs Focus
- Training log with weight, statistics, and backup export/import
- Installable PWA shell and service-worker cache, including the exercise library for offline use
- Individual offline video saving for the exercises that have licensed video files

Exercise photography is illustrative and should be checked against the exact machine model at the gym.
