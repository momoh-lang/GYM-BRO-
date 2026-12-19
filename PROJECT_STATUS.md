# GYM BRO — Project Status Report

**Last updated:** 19 December 2026
**Repository:** [momoh-lang/GYM-BRO-](https://github.com/momoh-lang/GYM-BRO-)
**Live app:** https://momoh-lang.github.io/GYM-BRO-/
**Training log:** https://momoh-lang.github.io/GYM-BRO-/training.html

This document tracks implemented work, known limitations, and the remaining roadmap. It is a practical status report, not a claim that every feature has been fully tested on every device.

## 1. Project overview

GYM BRO is a mobile-first fitness web app focused on helping users learn exercises, understand the muscles involved, follow training guidance, and record workouts. The project supports Arabic and English, with offline-friendly core functionality.

## 2. Implemented

### Exercise library (phase 1 of the comprehensive library)

- **147 exercises** are now in a shared data file, `exercises.js`, loaded by both pages.
- Every exercise has bilingual data: Arabic and English name, primary and secondary muscles, equipment, movement type (compound/isolation), difficulty, starting setup, steps, return, breathing, common mistakes, suggested sets and reps, and equipment alternatives.
- Coverage by muscle group: chest 25, back 25, shoulders 19, legs 36, arms 24, core/abs 18.
- Coverage by equipment: gym machines 27, cable 18, barbell 22, dumbbell 28, Smith machine 6, bodyweight 3, calisthenics 18, resistance band 10, home 15 (each exercise has one main equipment type).
- **32 exercises** have a verified demonstration video (Arabic and/or English). The other exercises show an honest "no verified video yet" note with a YouTube search link in the selected language. No video ID was invented.
- **Every exercise now has its own local photo** in `exercises-img/<id>.jpg` (147 images, 480×300, about 3.4 MB total). Photos come from the free-exercise-db dataset (images by Everkinetic, CC BY-SA 3.0) and are credited in the app and README. The burpee photo is the nearest available movement (inchworm/plank position) and is a known weak match.
- Search matches all exercise metadata: names, muscles, equipment, type, difficulty, steps, breathing, mistakes, alternatives, and sets.

### Filters and discovery

- Muscle-group chips: all, chest, back, legs, shoulders, arms, core, favorites.
- Three dropdown filters: equipment, exercise type (compound/isolation), difficulty.
- Result count shows the visible exercises, total, and number of active filters.
- Reset button clears search, chips, and all dropdowns.
- Empty states separate the favorites case from general no-result cases.

### Training plans (splits)

- New page `plans.html` with data in `plans.js`, linked from the home bottom bar, the home promo section, and the training page header.
- 7 plans: Arnold Split (6 days), Push / Pull / Legs (6 days), Upper / Lower (4 days), Beginner Full Body (3 days), Classic Bro Split (5 days), PHUL Power/Hypertrophy (4 days), Glutes and Legs Focus (3 days).
- 31 sessions and 175 exercise items, all referencing real ids in `exercises.js` (verified with a script: no unknown ids).
- Each plan shows frequency, level, session count, and collapsible days with sets × reps for every exercise.
- Each exercise row links to the library detail (`index.html?exercise=<id>`) and to the training log (`training.html?exercise=<id>`) with the exercise already preselected.
- Arabic/English toggle for the whole plans page.

### Exercise detail sheet

- Shows localized name, category, difficulty, equipment, movement type.
- Shows primary muscles and secondary muscles, plus suggested sets/reps.
- Step-by-step technique: setup, move, return. Breathing guidance. Common mistakes list. Alternatives.
- Video section follows the language rules: Arabic video when available, otherwise the available English video is clearly labelled as English with a separate Arabic search link, or both search links when nothing is verified.
- Locally hosted videos (lat pulldown, leg press, push-up) can still be saved to the device for offline use through the existing Cache API flow.
- Extra technique reference link is shown where a source exists.

### Anatomy viewer

- The previously approved 3D anatomy viewer appearance is preserved: green for targeted muscles and natural anatomical pink for non-target muscles.
- Each exercise now carries its own anatomy mapping (`anatomy.primary` and `anatomy.secondary` part names from the open-anatomy-3d model). The old 14-entry ID map is kept only as a fallback.
- All 147 exercises map to model parts, so opening any exercise updates the 3D highlight. Loading and error states remain; the simplified illustration is the fallback if the 3D model cannot load.

### Training log

- The exercise selector is now built from the shared library: 147 options grouped by muscle group in 6 groups. The old 14 static options were replaced. Saved old log entries are preserved and still display.
- New optional field: weight used (kg, 0–500, decimals allowed). Old entries without weight still work.
- Log entries store exercise, sets, reps, optional weight, optional note, and date.
- Workout entries are stored locally in the browser using localStorage (latest 100 entries).
- Statistics strip: number of sessions, total sets, and total training volume (weight × reps) when weights are recorded.
- Users can delete saved log entries.
- Backup export and validated import are kept; import now preserves a valid weight when present and keeps the old validation for the other fields. Import still replaces the current log after confirmation.

### Offline/PWA

- Service worker cache version is now `gym-bro-shell-v23`.
- Core cache now includes `exercises.js`, so the full exercise library and all instructions work offline after the first visit.
- Exercise images (one per muscle group) are cached when available; a sixth image for core was added.
- The library page shows an online/offline status line and explains that exercise data works offline while images and videos need internet.
- Exercise photos are local same-origin files and are cached at runtime after they are viewed, so viewed photos work offline. The install step no longer downloads remote Unsplash exercise photos.
- Deep links: `index.html?exercise=<id>` opens that exercise detail; `training.html?exercise=<id>` preselects that exercise in the log.
- YouTube embeds still need internet. Only the three locally hosted videos can be saved for offline use.

## 3. Recent repository changes

| Area | Change | Status |
|---|---|---|
| `exercises.js` | New shared library: 147 bilingual exercises, anatomy mapping, verified video IDs only | Implemented |
| `index.html` | Filters by equipment/type/level, full-metadata search, richer detail sheet, per-exercise anatomy, offline status, removed fake "coming soon" button | Implemented |
| `training.html` | Library-driven selector (147 options), weight field, statistics strip, weight in import/export | Implemented |
| `sw.js` | Cache `gym-bro-shell-v23`, precache `exercises.js`, added core image | Implemented |
| `plans.html`, `plans.js` | New training plans page: 7 splits, 31 sessions, bilingual, links to detail and log | Implemented |
| `exercises-img/` | 147 local exercise photos (free-exercise-db / Everkinetic, CC BY-SA 3.0) | Implemented |
| `index.html`, `training.html` | Per-exercise photos, plans links, `?exercise=<id>` deep links, photo credit | Implemented |
| `sw.js` | Cache `gym-bro-shell-v24`, adds plans files, removed install-time remote photo precache | Implemented |
| `PROJECT_STATUS.md` | Updated status, counts, and remaining tasks | Implemented |

## 4. Known limitations

- YouTube embeds and external video search links need internet access.
- Only 32 of 147 exercises have a verified demonstration video. Arabic verified videos are fewer than English ones; the UI labels languages honestly.
- Only three locally hosted videos can be saved for offline use; the full video library is not available offline.
- The 3D model and its Three.js assets are cached separately on demand; a first load needs internet.
- Workout logs are stored in the current browser/device only. Clearing browser site data or changing browsers/devices can make local data unavailable unless a backup was exported.
- Backup import replaces the current log rather than merging records.
- No cloud sync or account system exists.
- A successful headless DOM test does not prove that every screen, interaction, touch target, video, or offline scenario works correctly on all phones and browsers.
- The 3D highlight colors and shape were not visually reviewed after the data change; only the automated DOM/canvas load was checked.
- The burpee photo shows the nearest dataset movement (inchworm/plank phase) instead of a full burpee; it should be replaced with a better photo.
- Exercise photos are general demonstration photos. A machine photo may not match the exact machine model at the user's gym.
- Information accuracy was written from standard technique guidance; a qualified coach should still review the full 147-entry library over time.

## 5. Still to do

### High priority
- [ ] Test the live app on a real Android phone and desktop browser, including Arabic and English layouts.
- [ ] Visually review the 3D anatomy highlights for a sample of exercises in every muscle group.
- [ ] Check for layout overflow, unreadable text, and touch targets on small screens, including the new filter panel.
- [ ] Test search, favorites, filters, exercise details, video links, and keyboard/focus behavior on real devices.
- [ ] Test training log create/delete flows and confirm that data persists after reload.
- [ ] Test backup export and import using valid, malformed, oversized, and partially invalid JSON files.
- [ ] Test offline behavior after the app has loaded once, including reload while offline with the new `exercises.js` cache.
- [ ] Review exercise instructions, muscle mappings, and video destinations for accuracy with a qualified coach.

### Comprehensive exercise library — next phases
- [x] Give every exercise its own photo (147 local photos from free-exercise-db / Everkinetic).
- [ ] Replace the burpee photo with a proper burpee demonstration image.
- [ ] Add more exercises per muscle group and more variations over time (for example more core and machine accessories, glute-focused machines, forearm work, mobility).
- [ ] Add more verified Arabic demonstration videos; keep language labels accurate when only an English video is available.
- [ ] Add verified videos for the remaining 115 exercises where a reliable video is available.
- [x] Add reliable exercise thumbnails (local photos, licensed CC BY-SA 3.0 with credit).
- [ ] Consider separating "home" exercises into a dedicated easier-to-filter flag if the list grows further.

### Training log and data
- [ ] Add a "log the whole plan day" shortcut from `plans.html`.
- [ ] Add edit for saved log entries.
- [ ] Add merge/import option with duplicate handling.
- [ ] Show per-exercise progress history and personal bests over time.
- [ ] Consider optional cloud sync/account support only after defining privacy, security, and recovery requirements.

### Product polish and quality
- [ ] Run a complete responsive UI review at approximately 390px mobile and 1440px desktop widths.
- [ ] Check accessibility: contrast, labels, focus order, keyboard use, and screen-reader names for the new filter panel.
- [ ] Add automated checks for key data and JavaScript behavior where practical.
- [ ] Keep documentation updated whenever features or limitations change.

## 6. Verification record (this update)

Checks run with Bun and headless Chrome against a local HTTP server:

- `exercises.js`: loads without errors; 147 exercises; no duplicate IDs; all required fields present for every exercise; every exercise has anatomy keys; 32 exercises with video IDs.
- `index.html`: inline main script compiles; 147 cards render; muscle chips and 3 dropdown filters populate; result count "عرض 147 من 147 تمرين".
- Detail sheet (headless DOM test): pec deck shows all new sections and the honest English-video note with Arabic search link; no-video exercise shows the search links; language switch shows English detail sections.
- Filter test: equipment=cable returns 18, adding difficulty=beginner returns 13, search "ترايسبس" returns 2, reset returns 147.
- Training page: selector has 147 options in 6 groups; old entry without weight renders; new entry with weight 25.5 kg saves and shows in stats (volume 918 kg).
- `sw.js` and `manifest.webmanifest`: cache version v23, `exercises.js` in core cache.
- Plans page: 7 plan cards, 31 day sections, 175 exercise rows; every item id exists in the library.
- Photos: 147 files in `exercises-img/`, every exercise points to an existing local file; 3 sample photos were viewed to confirm they are real exercise photos; detail image and credit show for `goblet-squat`.
- Deep links: `index.html?exercise=goblet-squat` opens the detail sheet; `training.html?exercise=goblet-squat` sets the selector to "سكوات بالدمبل أمام الصدر" with 147 options.
- Not verified: real device touch/layout, actual video playback, offline reload on a phone, and full visual review of the 3D highlight. Photo loading was not checked for all 147 images in a visual browser pass.

## 7. Working rules for future updates

- Inspect the current implementation before changing a file.
- Preserve the approved anatomy viewer shape and colors unless the user asks for a redesign.
- Keep the interface mobile-first, clear, and beginner-friendly.
- Do not label an English video as Arabic. Do not invent video IDs.
- Do not claim media works offline unless the media is actually stored and tested locally.
- After changing cached app files, update the service worker cache version.
- Keep `exercises.js` as the single source of truth for both pages.
- Verify changes after committing and record any remaining limitations here.
