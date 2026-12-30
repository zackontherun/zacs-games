# Bunk 44: progress

`main` is the live site: https://zackontherun.github.io/zacs-games/Bunk44/ . Work on a branch, batch related changes, run npm run build and test. After checks pass, deploy to main without asking again and verify the live build. Keep changes inside `Bunk44/`.

## Start here (handover, 29 Dec 2026, "The Missing Man")
- **Read [SCREENPLAY.md](SCREENPLAY.md) first.** It holds the five hidden rules, every line and what each night is testing. Older notes below describe earlier versions. Where they differ, the screenplay and the code win.
- **The other Lee.** On the second call listen for Lee’s question from whichever side is copying him. After the guardroom reveal, the lights show his empty upper bunk. In All present the upper blanket now moves with a breath that stops when the wrong Lee answers. Tap or keep silent during the last count to change the reaction. The ending is determined by the earlier decision to leave the false tick in place. Check that replay clears the extra blanket.
- **Roll call now waits for a choice.** From `?range`, tap Ravi’s name to report him missing and get a shorter Strength seven. Tap his box to cover for him and play the full mystery. Wet footsteps and the sound of his bed convince Lee to hang up. Exploration and saved checkpoints start at 2258. The replay after an honest report assumes Lee covered for Ravi.
- **The log can change the outcome.** After the call or Hafiz’s message, read March 1987 and swipe down to the roll. Hold the tick before the third door and dial 9 to dispatch help early. Leave the book to continue to the original confrontation. The three routes share Strength seven and the match reveal. Five endings total.
- **Edit `src/`, never `night.js`.** `npm i && npm run build` writes `night.js`; commit both. Plain static files, no server.
- **Quick test:** serve the folder above `Bunk44/`, open `/Bunk44/?test`, and drive `window.B`: `B.saved.met = true` skips the range, `B.G.real = 'range'` or `'door'` picks the night, `await B.run(5)` steps five seconds, `B.endings.strengthSeven()` jumps to an ending. Never `await B.touch.walk()` from a page script: it needs frames and will hang. `B.touch` bypasses the page, so test the pause mark with a real tap.
- **Zachary will record Ravi.** Today's voices are placeholders. Put each recording in the sprite's `vo/` folder as `<name>.wav` (mono, 44.1 kHz), run `tools/audio/sprite.py work_dir .`, rebuild. The names are in `src/lines.js`. No effects on living people: Zachary said the old whisper "sounds like a demon".

## Reusing Ravi’s model
The review branch reshapes the existing mesh and adds a projected face texture, folded collar and uniform details. The five calibrated poses are sit, lean, fallen, slump and door. New poses need their own calibration in src/recruit.js. This is not a skeletal rig.

```js
import { recruit } from './hut'
const mate = await recruit('sit', { jaw: .90, build: 1.12, hairline: .049, shirt: [.32,.42,.72] })
scene.add(mate)
```

Position the new recruit and drive his gaze and expressions independently. Omitted settings come from Ravi. For a new identity, supply a frontal portrait via `texture` and set `eyes: [midX, midY, halfSeparation]` and `mouth: [midX, midY, halfWidth]` in normalised image coordinates from the top left.

Chromium checks covered an independent second recruit sharing the portrait and Ravi’s five poses at 390×844, plus all five staged endings through replay at 844×390.

## Release 8, the 2230 choice to the 2255 rescue
- **Roll call.** Ravi’s name and his box each have their own zone, measured in pixels from the ink. The gap, the other rows and any slide between them do nothing. Letting go on the same thing commits it. Dawn uses the same view.
- **Drain.** Only the planks, with a thumb’s margin, count as knocks, only Ravi’s hand or wrist can be held, only his fist opens. Misses answer with concrete, a pass of the torch over the wood, or a hand held a little higher.
- **Pause has a Touch row.** “On the object” is the default. “Tap anywhere” widens every target in the drain and at the bedside, and a tap holds or lets go.
- **Check on a phone:** the pitch and direction of the two pairs of knocks, the weight of the torch, and how long the grip feels.
- Touch targets live in `touch.js` (`choiceAt`, `onFist`) and `evening.js` (`planks`, `onHand`). The search is `answers()`, the grip is `steadyRavi()`, the last voice is `carried()` in `endings.js`.

## Story and navigation
Use Pause for the current action. The opening establishes Lee’s duty, the promise and the risk to Sunday. The voice in the trees copies Ravi before the roll call. In the bunk, investigate the breathing, dial 5 for the range or answer the call, read March 1987, test the two voices and use the silent match. When Lee reports the lie, correct the roll or hold the door. Contextual cues follow the 3D objects. Keep the end of play explicit. Never reset the view to the duty desk after an ending. Only the two search-party outcomes revisit the range, at 0640. See SCREENPLAY.md for the current timeline.

## Corridor and ending checks
From 2258 open the door and step out. Look back at 44 and tap the opening. After a completed return before the visitor reaches the door, Lee closes it. Slide the bolt left. The first call comes early on return and its answer window pauses in the corridor. Dial 5 if it was missed inside. Read the March 1987 entry by swiping up through the book. A premature erase attempt no longer skips both identity tests. After the guardroom call and the lights, tap the book and hold Ravi’s tick to correct the count. Check the roll page, then open up for Sergeant. Holding the door or doing nothing has consequences.

## The listening pass
Open `?range` for a fresh run that leaves normal saves and settings untouched. Progress in this mode lasts until the page reloads. The second torch sweep checks the beam against the visitor's chest. Sweep right and compare with leaving the torch alone. At the crate try two quick taps, pause half a second, then tap once. Only the two intervals are saved on a normal playthrough. Check the bed after roll call, then the door or the hung-up receiver depending on the night. Older saves and assisted taps keep the original timing.

## Next, by player impact (review branch, 29 Dec)
1. Check Ravi on a physical phone, especially lip movement in the match light and finger contact during the grip. The voice recordings are unchanged.
2. Try counting the boards with the torch on a phone. Check whether the extra one is visible long enough. Test the field phone while Ravi tells the prank story.
3. Check the rescue from outside as well as inside. The player now reaches for Ravi as he crosses the threshold. His movement is procedural.
4. Test Safari, actual phone performance, sound and human reactions. Verify the timing of the new footsteps and echoing phone.
5. The drawer sticks and answers once. Try two separate padlocks and listen for the first. These are responses, not storage or inventory.

Automated checks on the branch used accelerated Chromium with software WebGL. At 390×844, checked the torch drag, field phone, match, knock, drawer, six cupboard locks and a staged night-two rescue. At 844×390, checked the torch and staged all five endings through replay. No human review score. Deploy tested batches automatically.

## Previous critic list (before this branch)
1. **Ravi looks like a clay puppet.** Stiff face, splayed fingers, uniform melting into his neck at the range (`ravi_sit`, the RAVI and RAVI_SIT parts of `gfx.js`). Keep him darker and closer, lit by the match. His walk to the door works because it is dark.
2. **The range is slow between 0:26 and 2:00.** Mostly listening. Give the player something to do with their hands while he talks.
3. **The bunk is quiet between 5:00 and 6:15.** The desk drawer and the other lockers ignore a tap. Give each one a response.
4. **Night two's climax is text on black** ("I pulled him inside"). Show it.
5. The run from Sergeant has no chase in it. An unanswered phone rings for a minute without getting worse. Landscape captions cover the last line of a page. Hard-edged shadows on Ravi's chest in the open doorway.
6. A real phone: frame rate, heat, iPhone Safari, sound through headphones. Nobody has tested any of these.

## Rules of this version
- The thing can say only what the player has already heard, in the same recording. Check `src/lines.js` before giving it a line.
- Nobody ever says the matches aloud before the test. That is what makes it fair.
- Only one of it, ever. `V` must have left before the line in `reveal.js` connects.
- On a first night the bolt stops at .9, so a careful player always reaches the twist. Later nights are full strength.
- Dialling nine early gets Lee's confession and "Your book says eight". Dialling it once somebody is at the door is the twist.

## Decisions
- **The corridor (29 Dec):** the door opens and stays open until the player shuts it and pushes the bolt home. Outside are Bunks 42 and 43, each with a chalk strength board. 42 (8, 7 present, 1 M.C.) and 43 (8, 8) are true. Ours is not. That is why it stops at the third door.
- **The boards are what it reads.** Rub 42's to say eight and it goes in there instead (`first`). Rub ours to say seven and it chalks the eight back, which only the thing does: Ravi leaves the board alone, so it is also a test of who is outside.
- **Caught outside** it goes in, bolts the door and answers in your voice (`outside`).
- **Renderer:** Three.js WebGL2 with one custom shader. The room is modelled in Python (`tools/blender`), and six light layers are baked, so the game can change every lamp live at almost no cost.
- **Story:** Lee and Ravi sneaked out to smoke at the range, Ravi fell, and Lee answered "Present, Sergeant" for him. *The book must agree with the beds.* It says 8, the beds hold 7, so something comes to be the eighth. It only says what it has heard somebody say.
- **Two truths:** `range` (Ravi is on the phone, the thing is at the door) on the first night, `door` (the reverse) on the second, random after that. Same clues: who says something new, and who finishes the knock.
- **The evening before (29 Dec):** a second place, the range hut, on its own render layer at the same coordinates as the bunk. It plants everything the night uses: the count, his knock, the phone, the promise.
- **Voices (29 Dec):** Zachary said Ravi "sounds like a demon" when he should be a normal person. The whisper effect is gone. Ravi and Lee are plain speech now. Do not bring effects back on living people.
- **Interface:** nothing on screen but captions, at most two short hints a night, and a faint pause mark.

## Source
| File | Job |
|---|---|
| `src/story.js` | the script and the horror director |
| `src/evening.js` | the range, before the lie |
| `src/door.js` | the third door, the knock and the match test |
| `src/reveal.js` | the call to Sergeant and what follows |
| `src/endings.js` | the five endings |
| `src/match.js` | matches and Ravi's fist |
| `src/men.js` | the six bunkmates |
| `src/hut.js` | the range hut: match, rain, torch, Ravi's four poses |
| `src/visitor.js` | whoever is in the corridor |
| `src/outside.js` | footprints, failing tubes, strength boards, the other two doors |
| `src/touch.js` | what can be touched and what the hand does |
| `src/rig.js` | the player's body: walking, looking, breathing |
| `src/world.js`, `gfx.js`, `paper.js`, `hand.js` | the room, shader, handwriting, hand |
| `src/audio.js`, `clips.js`, `lines.js` | spatial sound, sprite map, captions |
| `src/clock.js`, `state.js`, `ui.js`, `main.js` | story time, save, captions and settings, loop |

Build: `npm i && npm run build`. Add `?fps` to see the frame counter and `?test` for the test hooks (`window.B`).

The private preview only serves web file types, so there the two `.bin.gz` models travel as base64 JSON. The repo keeps the originals.

Corridor only: `python tools/blender/outside.py bake out` (needs `B44_SIZE=2048 B44_SPP=48`), then `graft.py old.bin out/bunk.bin merged.bin staticC strayboot tubeN tubeM tubeF`, gzip it to `assets/bunk.bin.gz`, and `pack.py out assets` for the three `C` images.

Range hut: `B44_SIZE=2048 B44_SPP=40 python tools/blender/hut.py bake out`, then `pack.py out assets` (writes `hut.bin.gz` and the `D` and `Q` images).

Whole room: `python tools/blender/scene.py bake out` then `python tools/blender/pack.py out assets` (needs `bpy`, `numpy`, `pillow`, `oidn`, and the MakeHuman data in `MH_DATA`).

## Reviews
Round 1 (28 Dec 2026, two independent reviewers, build 6f1d810): critic 6.1 overall (immersion 7, horror 7, gameplay 5, story 7, controls 4, visuals 7, sound 6 not heard, reliability 3). Tester: reliability 4, controls 6.
Fixed after it: second night never started; correcting the book during the first call locked "door" nights; handle opened only on a perfect bolt; leaning on the door did not hold it; first night could skip the knocking; the lie happened by itself; erasing took 30 s; calls overlapped; the view slid off the book; 30 Hz phones went blurry; late or missing files; sleepers' bodies; bolt that never met its keep; receiver and dial.

Round 2 (build d6cae00, fresh critic): 6.9. Fixed: rubbing out, bolt that followed badly, dial under the cradle, slow start of later nights.
Round 3 (build 44df10c, another fresh critic): 6.4 (immersion 7, horror 6, gameplay 6, story 8, controls 4, visuals 6, sound 6 not heard, performance 8). Tester: reliability 7. Fixed: phone that would not let go, both figures at the door, bolt, quiet stretches.
Replay by the round 3 critic (build 5ea59b5): **7.1** (immersion 7, horror 7, gameplay 7, story 8, controls 6, visuals 7, sound 6 not heard, performance 8). "Send it to a friend? Yes, narrowly."
Fixed after that replay, **not scored again** (all three rounds are used): the bolt works before anybody comes and matters if left open, empty doorway then the figure, captioned and shorter black before the ending page, no head turns away from the desk, later nights about a third shorter in the quiet part, listening brings the next event sooner, boots readable in the locker.

Round 4 (29 Dec, fresh critic, three nights, build 78506e7, before the new voices and rewritten lines): immersion 7, horror 7, gameplay 6, story 8, controls 5, visuals 6, sound 7 (not heard), performance 7. **About 6.7 overall.** "Send it to a friend? Yes. S$3 yes, S$5 not yet." Best moment: rubbing out the tick while the bolt slides.
Since then, not scored again: plain voices, about 25 lines rewritten to sound like two recruits talking.

Round 5 (29 Dec, fresh critic, three nights, build 359901d, The Missing Man): immersion 7, horror 7, gameplay 6, story 8, controls 5, visuals 5, sound 7 (not heard), performance 7 (provisional). **About 6.6 overall.** Best moment: "Then who the hell is standing in front of me?" Would show a friend.
Fixed after it, **not scored again**: nine works early, Lee's confession is true wherever Ravi is, the arm in the last bed comes from under the blanket, a tap tugs the blanket and says so, the match hint waits 15 s, the morning tick accepts the row above and below. The pause mark was reported dead, but opens with a real tap at 390x844 and 844x390.

Checks on this build: every ending at 390x844, 320x568, 844x390 and 1280x720 in Chromium with software WebGL and accelerated time. No console errors.

Earlier build, scripted checks: all ten endings, twelve nights, at 390x844 on this exact build; at 320x568, 844x390 and 1280x720 just before the voice change. No console errors.

## Touch and roll call pass, 29 Dec 2026

- The box is clear of the hand. One full swipe lights the match. A short scrape sparks and resets. Ravi turns towards the targets and phone and dips his head during the knock lesson. The seated shader uses the current mesh's local neck position. Recheck the weight mask if the mesh changes.
- The last parade now uses a clean 0600 first parade sheet. The desk taps and two answering knocks happen before the sergeant calls Ravi. Both choices remain available. An off-page tap can no longer walk away from the decision.
- Corridor hit testing ignores objects behind the wall. The floor no longer routes through the wall to Bunk 44. Visible papers take priority over the solid locker proxy. Tapping the blanket tugs the fabric. A blocked bolt rattles and explains the restriction. The offered pencil stays in hand when auto-finishing a rub.
- Chromium with software WebGL and ?test, using accelerated game time. At 390×844 checked a first-swipe light, blocked bolt, picking up the locker note, a Bunk 42 tap, auto-finish erasure, and both final decisions. Staged the corrected state, then opened for Ravi on door and dialled 9 on range. Verified the reply precedes the prompt, a stray tap stays at the book, and the outcomes are eight and seven respectively. Also checked short scrape then full swipe and seated gaze at 320×568, 844×390 and 390×844. No new critic score.

## Range performance pass, 29 Dec 2026

- Seated Ravi blinks and moves his jaw using short windows of the decoded voice clip. The shader weights use local landmarks on ravi_sit. This approximates speaking volume only. No new voice assets or microphone access.
- The range repeats the intervals between the player's three taps, limited to 0.14–0.9 seconds. A demonstration rhythm is used when the player skipped the lesson. The figure appears among the targets, disappears, then reappears closer in a second flash.
- Chromium software WebGL at 390×844. Checked the opening with uneven taps, both flashes, light restoration, blink and changing audio levels. Staged all ten outcomes via ?test, accelerated the clock and checked that each saved the expected ending and reached G.turnable. This does not cover every input sequence or real-time audiovisual sync.

## First-time player review, 29 Dec 2026

- The rotary dial stalled around half a revolution on long numbers. It now accumulates signed movements across the angle boundary, ignores the spindle and unwinds without calling on pointer cancellation. The telephone directory can be picked up. The door view centres the latch more closely and the window is dimmer at night.
- Releasing Ravi early gives a chance to take his hand again. If left alone for 20 seconds he continues. Entering the book on Faizal’s automatically opened page now unlocks the eraser cue on return. Only Ravi’s own row counts on the morning sheet.
- Chromium at 390×844, accelerated game time with ?test. Verified early release through roll call, card inspection, auto-opened page recognition, eraser presentation and rejecting both adjacent rows. Manual rotations for all ten digits reached the expected digit event. Tap 9 and cancel 9 checked. Staged all ten endings and verified each reached the replay state. No new human score or physical device check.

## The missing hours, 29 Dec 2026

- Use ?story for a separate test save that starts at the range on first visit. The standard link continues to use bunk44. An existing night resumes at 2258. The new interlude plays on the first night and after a fresh evening.
- Ravi now looks away, blinks, moves his jaw and lowers his smoking hand. His expression changes with the conversation and the grip in the drain. Lighting and movement are procedural, with the morning pose still.
- Sunday lunch and the birthday cake connect the range with ten ending-specific memories. These are written passages from Lee’s account, shown even with captions off. Existing voice clips are unchanged.
- firstWatch in story.js covers the wait for Sergeant to leave, the 2315 phone call, Lee altering the log and a door signal. G.entry carries missed, cut, ravi or soon into the book and resume save. During exploration Lee explains the neighbouring counts before the third door.
- Built with npm run build. Chromium software WebGL, accelerated time at 390×844. Checked the hand grip, call pickup, log, three taps, resume, missed call and transition into night. Staged all ten endings with the new story flag and checked their saved result and replay state.

## Why they knock, 29 Dec 2026

- Use ?signal for a fresh test save. The patrol forces a plan to return separately. Ravi asks Lee to cover for him before he tells the ghost story. Lee needs to recognise him outside the bolted door. The range echoes the rehearsal and the locker note now concerns the cake.
- On first watch the handle moves. Lee tries their signal at the door. The echo comes from the bed. Keep this distinction between the location of the challenge and its reply.
- Built and checked the scene order, uneven taps, both target flashes, the first watch door signal, answered and missed calls and resume at 390×844 in Chromium software WebGL using accelerated time.

## Rules worth keeping
- Correcting the book is what ends it. Starting to erase before anything has knocked makes it come running (`G.hurry`).
- One call at a time (`talk`). A number dialled over a voice is placed when the line clears (`G.wish`).
- Lean views (`look[0] < 5`) never get a full head turn from the script.
- `G.allowBolt` is true while exploring, false while somebody is walking up (the bolt can only be pushed home), true again once he is at the door.
- A figure is never on show for more than about three seconds. The doorway is empty first (`appear`).
- `newNight` empties `G` completely. Anything that must survive a night belongs in `saved`.

## Not tested
A real phone (frame rate, heat, Safari). Only Zachary has listened to it by ear, and that was before the new voices.
