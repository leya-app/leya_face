# FACEtetica – йога за лице (face yoga) — Bulgarian facial exercise app

Brand name: FACEtetica (face + естетика), always spelled with "c"; "FACE" in capitals in the wordmark. Subtitle: „йога за лице“.

Owner: Мария Вълчева. All user-facing text is Bulgarian, gender-neutral "ти" (audience includes men).
Repo leya-app/leya_face; same GitHub org (leya-app) and Vercel account as Лея, separate project.

## Current state (stage 1)
- Next.js 16 (App Router, plain JS). Port of the approved Claude Design canvas
  "Йога за лице – екран упражнение" (Home, Zones, Intro, Main artboards).
- Screens: Начало (Сутрин / Вечер / Избери зона / Масажи) → Зони (чело, очи, назолабиални, шия) → Интро → Сесия → Готово.
- Massages (components/massage.js + Massage.jsx): 11 massages (neck drainage, jaw circles, oval, cheeks, under eyes,
  jaw with knuckles (same path as oval, `pressure` chip), between brows, forehead, temples, ears — ears are drawn only for this one; live path = face edge shifted outward —,
  scalp: circles above the hairline + `finish` step, 10 s light hair pulling) + sequences "Цялото лице" and "Гуа ша"
  (gsNeck/gsJaw/gsCheeks/gsForehead reuse the neck/oval/cheeks/forehead paths with a stone; camera follows the hand). Each has a path per side: stroke (p0→p1→p2) or circle (c, r),
  in illustration coords (demo) and from face landmarks (live). Camera mode also runs MediaPipe Hand Landmarker
  (fingertip = avg of index+middle tips; face and hands alternate frames) only to show paths/fingertips and pace
  (strokes t 0.3→0.8 along the path, full circles; "По-бавно" if too fast). Counting is ALWAYS by tempo (Mariya, 30.12.2026:
  the massage must just run, whether or not the movement is done right); the timer counts down smoothly.
- `components/data.js`: exercises, programs, zones (prototype content, no medical claims). A program may set maxReps
  (Сутрин: 3); always read exercises through exIn(program, key).
- `components/tracker.js`: camera + MediaPipe Face Landmarker (with blendshapes), on-device only. WASM is served from
  `public/mediapipe`, the model from Google's storage. Metrics: brows, eyesOpen, eyesClose, smile, mouthO,
  jawOpen, chinUp, tilt, calm (forehead stays still), fish, tuck (chin tuck, face shrinks in frame), cheekLift, turnR/turnL (head turn: nose offset from the ear midpoint, abs), tongue (mode 'shape': points around mouth/cheeks aligned to nose + eye line, RMS deviation from the calibrated shape, peak over the last 1.2 s because the tongue circles) — progress is relative to a 1.5 s calibration of the relaxed face (all metrics calibrated at once). An exercise may have `seq` (e.g. vowels А-Е-И-О-У): each rep has its own metric and cue.
- Without a camera (or "Без камера") the session runs in demo mode with an animated illustrated face.
- Voice coach (components/voice.js): two ElevenLabs voices — "Vesela" (same as Лея) for exercises, "Kosta" for massages
  (lines with "voice": "kosta" in voice-lines.json; say(pieces, on, 'kosta') prefers his clip, then the shared one).
  Clips public/voice/NNN.mp3, numbered by
  data/voice-lines.json, listed in public/voice/index.json; played through the Web Audio context; phrases are matched by
  normalized text. Missing clip → device bg speechSynthesis if available, else silent (never a foreign voice).
  say() never talks over itself: a new line waits for the current one (max 2.5 s), a newer call supersedes a waiting
  one, all active sources are tracked and stopped together. After the last rep only nextExercise announces "Следва: …".
  Mariya generates blocks of ~19 phrases (blok-NN.mp3); `python3 scripts/split_block.py <blok.mp3> <first_n> <count>
  data/voice-lines.json public/voice` cuts them (pauses are short, so it aligns chunks to expected phrase length),
  then regenerate public/voice/index.json.
- Reps: reach → hold (countdown) → relax 3 s (ring counts down, coach announces the next rep/exercise). With the camera the reach threshold drops after 6 s and hold starts anyway after 10 s, so a session never stalls.
- Background music: generated in the browser (components/music.js, Web Audio pad + bells), no files or licences; toggle in the session top bar, ducks while the coach speaks; AudioContext is unlocked on the "Започни" tap.
- Occasions (data.js OCCASIONS): Преди снимка, Преди среща, След полет — short programs, chips on Home.
- Тихо огледало (components/QuietMirror.jsx): desk mode. Calibrates the relaxed face 3 s, then watches frown
  (max of: inner-brow gap ↓, inner brows lowered toward eye corners, model blendshape browDown ↑ — the blendshape
  works with a high camera), raised brows (geometry or browInnerUp), leaning to the screen (face width ↑); each signal
  is a level where 1 = threshold, shown live as bars. "Нагласи по мен" (default on): after the relaxed 3 s the user frowns
  lightly for 2.5 s and the frown thresholds become half of that movement (floors against noise); "Нагласи отново"
  repeats it. Sensitivity ниска/средна/висока/макс. (k 1.4/1/0.7/0.5). Hint when the face is small in frame (width < 0.2).
  Sustained 1.2/2/5 s → soft chime
  (or voice), on-screen hint, Notification when the tab is hidden; 60 s cooldown per signal; baseline drifts slowly.
  tracker.js switches to a 500 ms timer when the tab is hidden. Picture-in-picture button. Log in localStorage fy-mirror-log.
- Твоята седмица (components/progress.js + Progress.jsx): camera sessions record per exercise: amp (peak relative change),
  stab (hold steadiness 1 − sd/mean of progress), sym (left/right ratio for brows/smile/cheekLift via browL/R, cornerL/R
  metrics). Stored in localStorage fy-progress; Home card + screen compare last 7 days vs previous 7 (first week: first
  2 vs last 2 sessions). Wording measures movement only — never skin or wrinkles.
- Таймлапс (components/timelapse.js + Timelapse.jsx, opt-in, localStorage fy-timelapse): when the first calibration of a
  camera session finishes (relaxed face), one frame is captured, aligned by eye centres (fixed positions, mirrored like a
  selfie, 480×600 JPEG) and stored per day in IndexedDB "facetetica"/frames. Screen (from Твоята седмица): grid, delete,
  "Направи видео" = canvas + MediaRecorder (mp4 if supported, else webm), 0.45 s per day with crossfade, "Ден N" +
  wordmark; share via Web Share files or download. Nothing leaves the device unless the user shares.
- 15-second clip (components/clip.js): "● 15 сек" button in the exercise session (camera mode only). Offscreen 720×1280
  canvas: mirrored video, landmark dots, wordmark, exercise + program, rep counter, hold ring, coach cue, progress line;
  MediaRecorder (mp4 if supported) with audio from music.js recordingAudio() (music + recorded voice). Afterwards the
  session pauses and a sheet offers Share (Web Share files) / Save / Close.
- Биохак съвет (components/biohacks-data.js = 24 tips from the project doc claude/biohack-tips.md, gender-neutral fixes;
  biohacks.js + Biohacks.jsx): Home card with today's tip (one per day in order, cycling), screen with today + earlier tips
  (accordion) and the not-medical note. BIOHACK_LOCKS=false during the test; true → only the last 3 tips free (Premium lock).
- Мои упражнения (components/MyExercises.jsx, row on Home): request a personal exercise/program by email — mailto
  support.leya@gmail.com with a prefilled template + copy address. Becomes personal programs with accounts after the test.
- Профил (components/Settings.jsx, from the person icon on Home): voice/music/camera toggles, time-lapse, links to
  /usloviya and /poveritelnost, contact support.leya@gmail.com (copy), AI-voice + not-medical note, "Изтрий всички данни"
  (removes localStorage fy-* and IndexedDB frames, in-page confirm), version.
- Legal pages: content/usloviya.md and content/poveritelnost.md rendered by lib/simple-md.js at /usloviya, /poveritelnost.
  Contact support.leya@gmail.com. Update both before accounts or payments go live.
- No third-party requests at runtime: fonts from @fontsource (latin + cyrillic), MediaPipe models downloaded at build
  (`prebuild` → scripts/fetch-models.mjs → public/models, gitignored; falls back to Google storage if missing).
- Streak days kept in localStorage only.

## Android app (prep done 27.12.2026)
- PWA: app/manifest.js (id/scope /, portrait, any + maskable icons in public/icons), public/sw.js registered by
  components/SwRegister.jsx in production: pages network-first with cached fallback, /_next/static cache-first,
  /voice /models /mediapipe /icons stale-while-revalidate (cache `fy-v1`, bump to force a refresh). Works offline after the first visit.
- TWA via PWABuilder like Лея: package `com.facetetica.app`, start URL `/?app=android` → localStorage `fy-app`.
  `public/.well-known/assetlinks.json` has the upload key fingerprint (30.12.2026); add the Play App Signing fingerprint
  (Play Console → Test and release → App integrity / Deep links) next to it after the first upload.

## Conventions
- Colors: bg #17141C, surfaces #241E2A / #2B2432, peach #F2B49B, sage #9CC5A1, ink #F6F1EE.
- Fonts: Unbounded (display), Golos Text (body) — both with Cyrillic.
- No medical claims; label AI content; face data never leaves the device (GDPR).

## Release plan (decided 20.11.2026)
- Free only during the Google Play closed test (12 testers × 14 days, personal account). After that: simplified accounts
  like Лея (Google sign-in via Supabase) + Premium. Android app = TWA via PWABuilder like Лея; in-app purchases there must
  go through Google Play Billing (same open issue as Лея).

## Next ideas (from Mariya, not decided yet)
- More workouts (Mariya will send ideas).
- Marketing: ads link straight to the App Store / Google Play listing (no own domain needed yet).
- Personal programs (Premium): a program assigned to ONE user only (owner = user id; Supabase row-level security
  so only that user and the trainer who made it can read it). Phase 1: trainer builds it from our exercise library
  (order, reps, hold, days) → camera tracking works everywhere. Trainer's own exercises run on a timer (text + steps).
  Phase 2: user pastes/photographs a program and AI maps it to library exercises for confirmation.
  Needs accounts + database first (same plan as Лея: Apple/Google login, Supabase EU).
