# PILLU — Mobile (360px) Manual Test Checklist

Test in Chrome DevTools Device Toolbar at **360×800** (and on a real phone if available). Also verify with `prefers-reduced-motion: reduce` enabled once.

## Before Testing
- [ ] `npm install` completes cleanly
- [ ] `npm run typecheck` reports **0 errors**
- [ ] `npm run build` succeeds without errors
- [ ] `npm run dev` loads `http://localhost:3000` with zero console errors
- [ ] Horizontal scroll check: no page overflows past 360px width

## 1. Intro
- [ ] Shows exact text: `"for prasanna tumbde"` / `"created by dhanashree"` / `"hello my pillu my love"`
- [ ] Floating hearts, stars, and clouds appear smoothly
- [ ] Jerry slides in from the left and waves
- [ ] Button `"START OUR LITTLE WORLD"` appears within ~5 seconds (target ~2.4s)
- [ ] Music starts **muted** by default; tapping the toggle plays/mutes `/music.mp3` (or shows friendly toast if file not added yet)

## 2. Love Scene
- [ ] Tom stands in center
- [ ] Jerry walks in with bouquet, then Kinder Joy, leaves, returns with ice cream, then cake with flickering candles
- [ ] Tom switches expressions (surprised, happy, love, blush) with heart bursts
- [ ] Plays automatically without tapping; ends with **Continue** button
- [ ] **Replay** restarts cleanly

## 3. Angry Jerry
- [ ] Shows `"EXCUSE ME TOM! YOU HAVEN'T MADE ME LAUGH YET!"` and `"MAKE YOUR JERRY HAPPY AGAIN!"`
- [ ] Jerry stomps with arms crossed
- [ ] All 9 emotes respond with unique reaction text, expression, and WebAudio sound
- [ ] Anger meter decreases and attempt counter increments
- [ ] Reaching 0% shows `"OKAY TOM, I LOVE YOU AGAIN!"`, heart burst, and win sound
- [ ] **Replay** resets anger to 100% and attempts to 0

## 4. Outfit Studio
- [ ] Title reads `"LET'S GET OUR OUTFITS MATCHING!"`
- [ ] Switching between Tom and Jerry updates top, color, hat, glasses, shoes, accessory, and bow instantly
- [ ] **Randomize** and **Reset** work on both characters
- [ ] Saving a couple or individual outfit adds it to *Saved & Favourite Outfits*
- [ ] Saved outfits persist after a full browser refresh

## 5. Five Mini-Games (`PLAY WITH YOUR PILLU!`)
- [ ] **Couple Quiz**: can start, answer, finish, see score/best score, restart, and add/delete custom Q&A
- [ ] **Catch the Hearts**: touch slide and arrow keys move catcher, timer counts down, speed ramps up, golden hearts give +3, finishes & restarts
- [ ] **Memory Match**: flips two cards, tracks moves, celebrates when all 8 pairs match, restarts cleanly
- [ ] **Build Our Love Story**: reorder up/down works, check order highlights matches, add new memory works, shuffle resets
- [ ] **Heart Maze**: D-pad buttons work on 360px phone, hearts increment count, traps reset to start, reaching Jerry wins & restarts

## 6. Auth & Private Gallery (`OUR LITTLE UNIVERSE`)
- [ ] When logged out, clear banner explains device-storage fallback and Gallery shows login gate
- [ ] Signing in with Account A works and shows `"Synced privately as ..."`
- [ ] 6 default albums exist (`Our favourite moments`, `My favourite pictures of you`, `Your favourite pictures of me`, `Our silly moments`, `Things that remind me of you`, `Our future memories`)
- [ ] Uploading multiple real images (under 5 MB) succeeds
- [ ] Uploading a renamed non-image file (e.g. `.txt` renamed to `.jpg`) is rejected by server magic-byte check with a friendly error
- [ ] Editing caption, note, sticker, and frame persists after refresh and re-login
- [ ] Photo Wall, Timeline, Scrapbook, and Slideshow views all render cleanly on 360px
- [ ] Deleting a photo removes it from both UI and Supabase Storage
- [ ] Signing in with Account B cannot see Account A's photos

## 7. Gift Studio (`MAKE A LITTLE GIFT FOR YOUR PILLU`)
- [ ] All 11 gift types render in live preview
- [ ] Colors, wrapping, ribbon, sticker, label, message, photo URL, background, and animation update live
- [ ] Save, Edit, Recreate, and Delete all work and persist after refresh

## 8. Letters (`LETTERS FROM JERRY TO TOM`)
- [ ] 6 default "Open when…" envelopes render cleanly on mobile
- [ ] Tapping an envelope opens it with animation and sound
- [ ] Writing a new letter, editing an existing letter (including optional photo URL), and deleting work

## 9. Distance Hub (`DIFFERENT PLACES, SAME LITTLE UNIVERSE.`)
- [ ] Animated SVG map shows both cities with travelling heart
- [ ] Editing city names and distance updates map live
- [ ] Live meeting countdown ticks every second
- [ ] Anniversary reminder updates when dates change
- [ ] Shared calendar add/delete works
- [ ] "Things to do together" and Date bucket list toggle/add/delete work
- [ ] Virtual Hug and Virtual Kiss trigger animations, burst, and sound

## 10. Extras
- [ ] Daily love note displays
- [ ] Random romantic message cycles
- [ ] Reasons-I-love-you jar pulls slips
- [ ] Mystery gift box reveals coupon + hearts
- [ ] Activity wheel spins and picks an activity
- [ ] Growing heart grows larger on tap and persists count
- [ ] Random memory displays and shuffles
- [ ] Tom & Jerry pocket pet responds to Pet / Feed / Cuddle
- [ ] Wishlist add/delete works
- [ ] Relationship timeline displays memories
- [ ] Password-protected secret message locks and unlocks (rejects wrong password; never displays plaintext password in storage/network)
- [ ] Day/Night mode toggle, heart-trail cursor toggle, loading animation preview, and hidden Easter egg star all work

## 11. Customization Dashboard (`Edit`)
- [ ] Editing names, title, intro lines, ending lines updates the app immediately
- [ ] All 5 preset themes (Strawberry Milk, Lavender Dreams, Chocolate Love, Midnight Love, Cherry Blossom) switch colors cleanly
- [ ] Custom color picker saves and applies custom theme
- [ ] Font pairing and button style update immediately
- [ ] SFX and heart-trail toggles work
- [ ] Adding/removing albums and love notes/jar/wheel items works

## 12. Ending
- [ ] Dreamy starry sky with Tom & Jerry hugging
- [ ] Exact verbatim text: `"created by dhanashree for her loved ones"` / `"see you soon pillu!"`
- [ ] Button `"ONE LAST HUG? 💗"` triggers a multi-wave heart explosion and win sound
