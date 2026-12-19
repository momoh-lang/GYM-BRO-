# GYM BRO — Project Status Report

**Last updated:** 19 December 2026  
**Repository:** [momoh-lang/GYM-BRO-](https://github.com/momoh-lang/GYM-BRO-)  
**Live app:** https://momoh-lang.github.io/GYM-BRO-/  
**Training log:** https://momoh-lang.github.io/GYM-BRO-/training.html

This document tracks implemented work, known limitations, and the remaining roadmap. It is a practical status report, not a claim that every feature has been fully tested on every device.

## 1. Project overview

GYM BRO is a mobile-first fitness web app focused on helping users learn exercises, understand the muscles involved, follow training guidance, and record workouts. The project aims to support Arabic and English, with offline-friendly core functionality.

## 2. Implemented

### Exercise library
- A library of 14 exercises is currently represented in the app.
- Exercise search matches exercise names in Arabic and English, muscle names, equipment, alternate text, and category.
- A live result count is displayed while searching.
- Improved empty states distinguish between no matching search results and an empty favorites view.
- Exercise cards support keyboard activation with Enter/Space and visible focus styling.
- Favorite controls expose accessible labels and pressed state.
- Exercise entries include muscle/equipment information and video demonstration references where configured.

### Exercise demonstrations and language handling
- Human demonstration videos have been added for a number of exercises.
- Where an Arabic demonstration is not available, the app should identify the available English video honestly and can provide a separate Arabic YouTube search option where configured.
- The embedded YouTube demonstrations require an internet connection; they are not automatically available offline.

### Anatomy viewer
- The previously approved original 3D anatomy viewer appearance has been restored.
- Current visual mapping uses green for targeted muscles and natural anatomical pink for non-target muscles.
- The approved anatomy appearance and colors should be preserved unless a future change is explicitly requested.

### Training log
- The training log exercise selector now includes 14 exercise options, aligned with the exercise library.
- Workout entries are stored locally in the browser using localStorage.
- The page includes workout logging and existing rest-timer controls.
- Users can delete saved log entries.
- The log is designed for local use; cloud synchronization is not implemented.

### Backup and restore
- Export backup downloads a JSON file containing app/version metadata, export timestamp, and workout log data.
- Import backup accepts a JSON file and validates its structure and workout fields before importing.
- Import checks file size (maximum 1 MB), date validity, exercise text, and set/repetition ranges.
- The import flow asks for confirmation before replacing the existing local log.
- The import process limits accepted records to the latest 100 valid entries.
- **Important:** Export the current log before importing a backup, because import replaces the existing local log.

### Offline/PWA groundwork
- A service worker caches the app shell and includes the training page in its core cache list.
- The service worker cache version is currently `gym-bro-shell-v22`.
- Some locally hosted exercise media are included in the offline cache.
- Core cached pages/assets may remain available offline after a successful prior load and service-worker installation.

## 3. Recent repository changes

| Area | Change | Status |
|---|---|---|
| `index.html` | Expanded exercise search matching, result count, keyboard accessibility, favorite accessibility, and improved empty states | Implemented |
| `training.html` | Expanded exercise selector to 14 exercises | Implemented |
| `training.html` | Added JSON backup export | Implemented |
| `training.html` | Added validated JSON backup import with confirmation | Implemented |
| `sw.js` | Updated cache version to `gym-bro-shell-v22` | Implemented |

Recent commits associated with these changes:
- `cc3acdbbe77349fec481e6bdf8d1a63cb6bb5e66` — exercise library search and accessibility improvements.
- `94654f5d9f5f77d001c75b89b95900fa3c5adc0b` — service worker cache v21.
- `bef32937d9eb773a81762c1158a638a0a05651e4` — training log and backup functionality.
- `0bed122ebdc197a94f32d4394a78fdf3c4730c64` — corrected training exercise option to Romanian deadlift.
- `815be09b1ad5e9787d94c423e01d0f3dadd63acb` — service worker cache v22.

## 4. Known limitations

- YouTube embeds and external video search links need internet access.
- Only a limited set of media files are currently cached locally; the entire video library is not available offline.
- Workout logs are stored in the current browser/device only. Clearing browser site data or changing browsers/devices can make local data unavailable unless a backup was exported.
- Backup import replaces the current log rather than merging records.
- A successful syntax check does not prove that every screen, interaction, video, or offline scenario works correctly on all phones and browsers.
- No full visual/device QA pass is recorded for the latest changes.
- Exercise coverage is currently limited to 14 entries. The goal of the planned expansion is a broad, organized exercise reference covering the major gym equipment types and training methods; it is not complete yet.
- The app does not yet have account-based cloud backup or multi-device synchronization.

## 5. Still to do

### High priority
- [ ] Test the live app on a real Android phone and desktop browser, including Arabic and English layouts.
- [ ] Test search, favorites, exercise details, video links, and keyboard/focus behavior.
- [ ] Test training log create/edit/delete flows and confirm that data persists after reload.
- [ ] Test backup export and import using valid, malformed, oversized, and partially invalid JSON files.
- [ ] Test offline behavior after the app has loaded once, including reload while offline.
- [ ] Check for layout overflow, unreadable text, and touch targets on small screens.
- [ ] Review exercise instructions, muscle mappings, and video destinations for accuracy.

### Comprehensive exercise library — planned future work
The intention is to build a large, searchable exercise library covering the main equipment and exercise categories found in typical gyms, rather than stopping at the current 14 exercises.

- [ ] Add a wide range of machine-based exercises, organized by muscle group (for example: chest press/pec deck, pulldown/row, shoulder machines, leg press/extensions/curls, calf machines, and arm machines).
- [ ] Add cable and pulley exercises, including different handles, angles, and movement variations.
- [ ] Add barbell, dumbbell, Smith machine, and plate-loaded exercises.
- [ ] Add bodyweight, calisthenics, resistance-band, and home-training alternatives.
- [ ] Organize exercises by primary muscle, secondary muscles, equipment, difficulty, and movement pattern.
- [ ] For each exercise, add accurate equipment identification, setup instructions, step-by-step technique, breathing guidance, common mistakes, and suitable alternatives.
- [ ] Add a real-person demonstration video for each exercise where a reliable suitable video is available; provide honest language labels and Arabic search alternatives when needed.
- [ ] Add accurate target-muscle highlighting in the anatomy viewer for every exercise.
- [ ] Add filters for muscle group, machine/equipment, and exercise type, plus search that works across all exercise metadata.
- [ ] Keep the training log exercise choices synchronized with the growing library.
- [ ] Review exercise selection and instructions for safe, age-appropriate technique.

**Scope note:** “Comprehensive” means broad coverage of common gym machines and exercise variations, with new entries added and checked over time. No finite library can promise every variation used in every gym.

### Exercise library and learning
- [ ] Add a clear step-by-step technique guide to every exercise.
- [ ] Add equipment alternatives and beginner-friendly regressions where appropriate.
- [ ] Improve Arabic video coverage; keep language labels accurate when only an English video is available.
- [ ] Add reliable exercise thumbnails or locally hosted media where licensing and file size permit.
- [ ] Review all target-muscle mappings against reliable anatomy and exercise references.

### Offline and data
- [ ] Expand offline caching carefully without making the app too large for mobile storage.
- [ ] Provide a clear offline/online status and explain which content needs internet.
- [ ] Consider a backup merge option with duplicate handling.
- [ ] Consider optional cloud sync/account support only after defining privacy, security, and recovery requirements.

### Product polish and quality
- [ ] Run a complete responsive UI review at approximately 390px mobile and 1440px desktop widths.
- [ ] Check accessibility: contrast, labels, focus order, keyboard use, and screen-reader names.
- [ ] Add automated checks for key data and JavaScript behavior where practical.
- [ ] Review loading, empty, and error states across the app.
- [ ] Keep documentation updated whenever features or limitations change.

## 6. Suggested next milestones

1. **QA pass:** test the current live build on mobile and desktop, then fix any confirmed issues.
2. **Exercise catalog foundation:** define a consistent data structure for equipment, muscles, instructions, variations, and videos.
3. **Comprehensive library expansion:** add and verify exercises across common machines, cables, free weights, Smith machine, bodyweight, and home equipment.
4. **Exercise learning details:** complete technique instructions, demonstrations, and target-muscle mappings.
5. **Offline improvement:** identify exactly which pages, images, and media can be cached safely.
6. **Data improvements:** consider optional merge/restore and later cloud sync with clear privacy protections.

## 7. Verification record

The latest reported repository checks confirmed:
- Training page inline JavaScript syntax: passed.
- Training selector: 14 exercise options.
- Romanian deadlift option: present.
- Backup export and import controls: present.
- Import validation logic: present.
- Service worker cache version: `gym-bro-shell-v22`.
- Training page: included in the service worker core cache list.

**Not yet verified:** complete end-to-end interaction testing, visual testing on physical devices, actual offline playback of all media, and cross-browser compatibility.

---

## 8. Working rules for future updates

- Inspect the current implementation before changing a file.
- Preserve the approved anatomy viewer shape and colors unless the user asks for a redesign.
- Keep the interface mobile-first, clear, and beginner-friendly.
- Do not label an English video as Arabic.
- Do not claim media works offline unless the media is actually stored and tested locally.
- After changing cached app files, update the service worker cache version.
- Verify changes after committing and record any remaining limitations here.
