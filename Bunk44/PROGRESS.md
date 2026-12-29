# Bunk 44: progress

Branch `bunk44-next`. Never merge to `main` or deploy without Zachary's yes: `main` is the live site.

## Decisions
- **The corridor (29 Dec):** the door opens and stays open until the player shuts it and pushes the bolt home. Outside are Bunks 42 and 43, each with a chalk strength board. 42 (8, 7 present, 1 M.C.) and 43 (8, 8) are true. Ours is not. That is why it stops at the third door.
- **The boards are what it reads.** Rub 42's to say eight and it goes in there instead (`first`). Rub ours to say seven and it chalks the eight back, which only the thing does: Ravi leaves the board alone, so it is also a test of who is outside.
- **Caught outside** it goes in, bolts the door and answers in your voice (`outside`).
- **Renderer:** Three.js WebGL2 with one custom shader. The room is modelled in Python (`tools/blender`), and six light layers are baked, so the game can change every lamp live at almost no cost.
- **Story:** Lee and Ravi sneaked out to smoke at the range, Ravi fell, and Lee answered "Present, Sergeant" for him. *The book must agree with the beds.* It says 8, the beds hold 7, so something comes to be the eighth. It only says what it has heard somebody say.
- **Two truths:** `range` (Ravi is on the phone, the thing is at the door) on the first night, `door` (the reverse) on the second, random after that. Same clues: who says something new, and who finishes the knock.
- **Interface:** nothing on screen but captions, at most two short hints a night, and a faint pause mark.

## Source
| File | Job |
|---|---|
| `src/story.js` | the script, the horror director, endings |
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

Whole room: `python tools/blender/scene.py bake out` then `python tools/blender/pack.py out assets` (needs `bpy`, `numpy`, `pillow`, `oidn`, and the MakeHuman data in `MH_DATA`).

## Reviews
Round 1 (28 Dec 2026, two independent reviewers, build 6f1d810): critic 6.1 overall (immersion 7, horror 7, gameplay 5, story 7, controls 4, visuals 7, sound 6 not heard, reliability 3). Tester: reliability 4, controls 6.
Fixed after it: second night never started; correcting the book during the first call locked "door" nights; handle opened only on a perfect bolt; leaning on the door did not hold it; first night could skip the knocking; the lie happened by itself; erasing took 30 s; calls overlapped; the view slid off the book; 30 Hz phones went blurry; late or missing files; sleepers' bodies; bolt that never met its keep; receiver and dial.

Round 2 (build d6cae00, fresh critic): 6.9. Fixed: rubbing out, bolt that followed badly, dial under the cradle, slow start of later nights.
Round 3 (build 44df10c, another fresh critic): 6.4 (immersion 7, horror 6, gameplay 6, story 8, controls 4, visuals 6, sound 6 not heard, performance 8). Tester: reliability 7. Fixed: phone that would not let go, both figures at the door, bolt, quiet stretches.
Replay by the round 3 critic (build 5ea59b5): **7.1** (immersion 7, horror 7, gameplay 7, story 8, controls 6, visuals 7, sound 6 not heard, performance 8). "Send it to a friend? Yes, narrowly."
Fixed after that replay, **not scored again** (all three rounds are used): the bolt works before anybody comes and matters if left open, empty doorway then the figure, captioned and shorter black before the ending page, no head turns away from the desk, later nights about a third shorter in the quiet part, listening brings the next event sooner, boots readable in the locker.

Scripted checks on the latest build: all ten endings, twelve nights, at 390x844, 320x568, 844x390 and 1280x720, no console errors.

## Next, by player impact
1. A real phone: frame rate, heat, Safari, and the sound through headphones. Nothing else is worth more.
2. Length. A first night is about four to six minutes, the brief asks for eight to twelve. A third place (the range hut) would earn it better than longer waits.
3. Bodies stand stiffly. Ravi says he crawled, and stands.
4. The torch's baked shadow stays on the desk after it is picked up.
5. Touching a locker shelf does nothing.

## Rules worth keeping
- Correcting the book is what ends it. Starting to erase before anything has knocked makes it come running (`G.hurry`).
- One call at a time (`talk`). A number dialled over a voice is placed when the line clears (`G.wish`).
- Lean views (`look[0] < 5`) never get a full head turn from the script.
- `G.allowBolt` is true while exploring, false while somebody is walking up (the bolt can only be pushed home), true again once he is at the door.
- A figure is never on show for more than about three seconds. The doorway is empty first (`appear`).
- `newNight` empties `G` completely. Anything that must survive a night belongs in `saved`.

## Not tested
A real phone (frame rate, heat, Safari), and nobody has listened to it by ear.
