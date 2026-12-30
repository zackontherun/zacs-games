# Bunk 44: progress

`main` is the live site, on GitHub Pages. Work on a branch, run `npm run build` and test. **Every public release needs the owner's approval first.** Keep changes inside `Bunk44/`. How the agents work together is in [AGENTS.md](AGENTS.md).

## Start here (the rewritten story)
- **Read [SCREENPLAY.md](SCREENPLAY.md) first.** It has every line, every choice and all five endings. Older notes are in the git history.
- **What is built:** the whole story: the range hut, roll call, looking around the bunk, the phone call, the truth, the rescue and all five endings. **Next:** fixes from the owner's playtest on an iPhone.
- **The rescue** starts at `goBack()` in `story.js` and lives in `rescue.js`. `G.late` decides whether Ravi is alive; `G.knows` means the player already solved the matches on the phone, so nobody explains them again.
- **One rule carries the story.** Rahim gets the place of anybody whose buddy says "he's here" before he looks. He knows what was said out loud and nothing else. The two matches are the one thing nobody said out loud. The game never explains this.
- **Edit `src/`, never `night.js`.** `npm ci && npm run build` writes `night.js`; commit both. Plain static files, no server.

| File | What it holds |
|---|---|
| `src/range.js` | Friday at the hut, up to the headcount |
| `src/story.js` | the bunk, the phone, the truth, and all five endings |
| `src/rescue.js` | walking back to the hut, finding Ravi, the matches, the stretcher, the jeep |
| `src/boy.js` | Rahim's body: the lowered head and the arm that points |
| `src/him.js` | whoever is in Ravi's bed: where he is, what he looks at, and never moving while you can see him |
| `src/props.js` | the three doors, the tin, the boots, the wet mattress |
| `src/endings.js` | the last page |
| `src/lines.js`, `src/clips.js` | every recorded line and where it sits in `assets/voice.mp3` |

- **Quick test:** serve the folder above `Bunk44/`, open `/Bunk44/?test` and use `window.B`. `await B.jump('look')` goes straight to a scene: `look`, `phone`, `call`, `ask`, `truth`, `hut`, `rescue`, `seven`, `both`, `wrong`, `nobody` or `present`. `B.jump('rescue', { late: true })` is the sad version. `await B.run(5, .1)` steps five seconds.
- **Check on a phone:** how loud the whisper is, whether the match on the desk gets noticed, whether calling Sergeant feels like the obvious answer, and whether it's clear that you tap ahead to walk to the hut.

## Reusing Ravi’s model
The review branch reshapes the existing mesh and adds a projected face texture, folded collar and uniform details. The five calibrated poses are sit, lean, fallen, slump and door. New poses need their own calibration in src/recruit.js. This is not a skeletal rig.

```js
import { recruit } from './hut'
const mate = await recruit('sit', { jaw: .90, build: 1.12, hairline: .049, shirt: [.32,.42,.72] })
scene.add(mate)
```

Position the new recruit and drive his gaze and expressions independently. Omitted settings come from Ravi. For a new identity, supply a frontal portrait via `texture` and set `eyes: [midX, midY, halfSeparation]` and `mouth: [midX, midY, halfWidth]` in normalised image coordinates from the top left.

Chromium checks covered an independent second recruit sharing the portrait and Ravi’s five poses at 390×844, plus all five staged endings through replay at 844×390.

