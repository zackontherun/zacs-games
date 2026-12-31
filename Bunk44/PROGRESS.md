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
| `src/folk.js`, `src/body.js` | Ravi and Rahim: their bones and every pose |
| `src/boy.js` | how far Rahim's head is lowered and where he points |
| `src/him.js` | whoever is in Ravi's bed: where he is, what he looks at, and never moving while you can see him |
| `src/props.js` | the three doors, the tin, the boots, the wet mattress |
| `src/endings.js` | the last page |
| `src/lines.js`, `src/clips.js` | every recorded line and where it sits in `assets/voice.mp3` |

- **Quick test:** serve the folder above `Bunk44/`, open `/Bunk44/?test` and use `window.B`. `await B.jump('look')` goes straight to a scene: `look`, `phone`, `call`, `ask`, `truth`, `hut`, `rescue`, `seven`, `both`, `wrong`, `nobody` or `present`. `B.jump('rescue', { late: true })` is the sad version. `await B.run(5, .1)` steps five seconds.
- **Check on a phone:** how loud the whisper is, whether the match on the desk gets noticed, whether calling Sergeant feels like the obvious answer, and whether it's clear that you tap ahead to walk to the hut.

## Touch, hints and comfort
- **A touch means what it started on.** `rig.trip` counts every cut and every walk. A finger that was down before one does nothing after it, and a held hand is let go.
- **His hand needs a touch near it.** `onHand()` in `rescue.js` gives it at least 80 pixels. Anywhere else calls `missed()`, which shows the words at once. "Touch: easier" lets a tap anywhere count.
- **Hints build up.** `guideTo(text, place)` in `ui.js` shows a small ring on the thing, then the words. There is never an arrow to something off the screen, and the words move up when a spoken line is tall.
- **The camera waits.** `turnTo()` holds back until the player has stopped looking around, and gives up if they carry on.
- **The pause form** shows what to do now, and "Turn me towards it" does that.
- **Movement and flashes: gentle** (`saved.sway` 0) stops all shaking, breathing and jolts, and `storm()` in `world.js` turns lightning into one slow glow. It starts on for a phone set to reduce motion. Write lightning to `W.flash`, never to `U.flash`.
- **A phone call pauses the night.** `A.lost` fires when the phone takes the sound away. Hiding the page, locking the screen and turning the phone are covered too.

## Ravi and Rahim
Both are one body with 37 bones and two heads, made from the people in Hold the Lift. `src/body.js` moves the bones, `src/folk.js` holds the poses, and `folkMat()` in `src/gfx.js` draws them. The game only says where somebody is and what he does, through `fig`, `him`, `boy` and `H`.

| Pose | Where |
|---|---|
| standing, turning, bowing, pointing, walking | `standing()` and `reachOut()` |
| on the edge of the bed, or asleep in it | `seatHim()` and `layHim()` |
| smoking, holding out the matches, on the floor | `arrange()`, driven by `H` in `hut.js` |
| under the telephone | `slumped()` |

- **A new pose** is a function that sets the bones: hips, spine, neck and head first, then `b.leg()`, `b.arm()`, `b.palm()` and `b.fingers()`. Check it from the camera the player has there.
- **Close up, his left hand is another model.** `offer()` and `otherHand()` in `hut.js` swap it for the scanned fist in `match.js`, because that one can hold two matches.
- **If the files don't load,** `folk.ok` stays false and the older still figures in `src/recruit.js` stand in. `B.cast.on = false` in a test shows them.

