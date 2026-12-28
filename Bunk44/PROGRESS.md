# Bunk 44: progress

Branch `bunk44-next`. Never merge to `main` or deploy without Zachary's yes: `main` is the live site.

## Decisions
- **Renderer:** Three.js WebGL2 with one custom shader. The room is modelled in Python (`tools/blender`), and six light layers are baked, so the game can change every lamp live at almost no cost.
- **Story:** Lee and Ravi sneaked out to smoke at the range, Ravi fell, and Lee answered "Present, Sergeant" for him. *The book must agree with the beds.* It says 8, the beds hold 7, so something comes to be the eighth. It only says what it has heard somebody say.
- **Two truths:** `range` (Ravi is on the phone, the thing is at the door) on the first night, `door` (the reverse) on the second, random after that. Same clues: who says something new, and who finishes the knock.
- **Interface:** nothing on screen but captions, at most two short hints a night, and a faint pause mark.

## Source
| File | Job |
|---|---|
| `src/story.js` | the script, the horror director, endings |
| `src/visitor.js` | whoever is in the corridor |
| `src/touch.js` | what can be touched and what the hand does |
| `src/rig.js` | the player's body: walking, looking, breathing |
| `src/world.js`, `gfx.js`, `paper.js`, `hand.js` | the room, shader, handwriting, hand |
| `src/audio.js`, `clips.js`, `lines.js` | spatial sound, sprite map, captions |
| `src/clock.js`, `state.js`, `ui.js`, `main.js` | story time, save, captions and settings, loop |

Build: `npm i && npm run build`. Add `?fps` to see the frame counter and `?test` for the test hooks (`window.B`).

Bake: `python tools/blender/scene.py bake out` then `python tools/blender/pack.py out assets` (needs `bpy`, `numpy`, `pillow`, `oidn`, and the MakeHuman data in `MH_DATA`).
