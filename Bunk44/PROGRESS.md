# Bunk 44: progress

`main` is the live site, on GitHub Pages. Work on a branch, run `npm run build` and test. **Every public release needs the owner's approval first.** Keep changes inside `Bunk44/`. How the agents work together is in [AGENTS.md](AGENTS.md).

## Where things stand (Release 26 is public, and work is paused on the owner's word)
What changed in each release is in [CHANGELOG.md](CHANGELOG.md).

| Part | State |
|---|---|
| Story, choices and five endings | Done. Three small questions are open (number 7 below) |
| Touch, hints, gentle mode, saves | Done |
| Range hut, Ravi, Rahim, Sergeant, the recruits at the track | New realistic look |
| Bunk, Land Rover, track ground and trees, sleeping recruits, the player's hand | Cabin, gaze and hand revisions live. Physical phone check outstanding. |
| Voices | One computer voice for each person, 200 lines. About 185 were rewritten and recorded again for Release 25 |
| Sound effects | Done. Nobody has judged the mix by ear on a phone |
| Endings on screen | All five work. Sunday dinner and five illustrated end cards are live |
| Real iPhone | **Never tested** |

## Scores (one fresh player each, simulated phone, no sound)
| Build | Overall | Fear | Story | Logic | People | Looks | Controls | Endings |
|---|---|---|---|---|---|---|---|---|
| Release 23 | 5.0 | 4 | | | | | | |
| Release 24, round 1 | 6.5 | | | | | | | |
| Release 24, round 2 | 6.7 | | | | | | | |
| Release 24, round 3 | 6.7 | 6.3 | 7.6 | 6.2 | 7.6 | 5.6 | 6.0 | 7.2 |
| Release 24, round 4 | 6.4 | 5.6 | 7.4 | 5.8 | 7.3 | 5.8 | 6.8 | 7.4 |
| Release 24, round 5 (the new last act) | 6.8 | 6 | 8 | 6.5 | 5.5 | 6.5 | 6 | 8 |
| Release 25, round 1 (the people) | 7.2 | 7.4 | 8.4 | 6.8 | 5.6 | 6.8 | 6.0 | 8.0 |
| Release 25, round 2 (new dialogue, 7.0 for it) | 6.8 | | | | | | | 8.0 |
| Release 25, round 3 (drain, roll call, faces, 7.5 for dialogue) | 7.0 | 7.5 | 8 | 6.5 | 6 | 7 | 6 | 8.5 |
| Release 25, round 4 (finding Ravi, one run, a third lie, 7.8 for dialogue) | 7.4 | 6.8 | 8.3 | 6.5 | 5.7 | 7.2 | 6.8 | 8.4 |
| Release 25, round 5 (hands, both voices, the flood; 7.6 for dialogue) | 7.1 | 6.7 | 8.0 | 6.6 | 5.8 | 6.8 | 6.4 | 8.0 |
| Release 26, round 1 (roll call, the bunk, the headcount; 7.0 for dialogue) | 6.8 | 6.7 | 7.8 | 6.6 | 5.4 | 6.5 | 6.4 | 7.6 |
| Release 26, round 2 (the dark search, his lie, the scare in the hut; 7.4 for dialogue) | 7.3 | 7.1 | 8.2 | 6.7 | 6.0 | 7.4 | 6.5 | 8.0 |

**The best so far is 7.4, and the last was 7.3.** The owner wants 8.5. Seven fresh players of Releases 25 and 26 gave 6.8 to 7.4, so new fixes no longer move the number much. The last one found a Skip that could choose for them, hints that changed while they turned, and a Ravi who looked like two people. Those are fixed since, and no fresh player has seen it. All of them were AI players without sound. What they still mark down most is the people: stiff bodies, and hands and faces made by a computer. Nobody has judged the sound by ear, or reported a full game on a real iPhone. That would say more now than another round of this.

## Dialogue
The owner called it "terrible" on 2 January 2027 and quoted one line of the confession. Every line was rewritten after that. Hold new lines to these rules: a recruit would say it, it's clear the first time, it names the person instead of "he" when two Ravis are in the room, and nobody explains the plot in full sentences while they're bleeding. Run [the dialogue editor](agents/dialogue-editor.md) on the whole script after any change to more than a few lines.

## What keeps it there
1. **The people.** Stance, hands at rest, breathing, hair and the broken legs were redone for Release 25. Since round 1, everybody's mouth, brows and hands follow their own voice (`src/talk.js`). Still open: skin changes with the light, the shirt and trousers meet in a ragged line, and your own hand fails up close. (The "elbow stump" two players saw in the Land Rover was Rahim's arm, lined up behind Ravi's fist. He's kept out of that shot now.)
2. **The last act** was rebuilt after round 4, on the owner's word: Rahim stays dangerous until you find Ravi. Round 5 found it frightening for about a minute. Before it there's a slow walk, and after it about three and a half calm minutes.
3. **Choices and a slow start** were worked on after round 1. You can lie to Sergeant again, hide the truth from Ravi, say nothing at the end, or keep your eyes shut and find Rahim at the phone. You hold a torch during the story, and the opening talk is shorter. Still true: getting help at once is the best answer, and the second call mostly repeats the first.
4. **Sound has never been judged by ear,** and it carries most of the fear in a game like this.
5. **Small things:** lockers look as if they open, the two long matches are hard to tell from short ones, the blacked-out Ravi sits too upright, and one end of the stretcher floats until Sergeant takes it.

How the dark works: `dim(0..2)` in `story.js` sets the lamp and how far the night has changed him (`mood` in `him.js`). `dead` (0 to 1) sinks the face and `shine` lights the eyes, in `gfx.js`. Keep `dead` under about .5 while he still has Ravi's face.

## Release 23 follow-up

The playtest identified that Rahim felt too friendly. His need for a place in the bunk now puts Ravi in immediate danger. The first call only has one confrontation, after two questions or a long hesitation. The player can always shout. The match still proves who Ravi is. Only Osman's return changes what Rahim does at the hut.

Next, check how often first-time players encounter the hand and whether the call feels threatening before he reaches in. Validate touch response, voice clarity and the switch on a physical iPhone. Keep the two-call limit and the direct line. The old graphics notes below predate the latest cabin and character work.

## Earlier playtest notes (Release 18)
The owner finds the story "pretty decent" now and wants the graphics **highly realistic, not blocky**. Release 15 covers the original list below. Compare on a real phone before another pass. Check eye contact and the transition from the hut to the ride.

1. **The same look everywhere.** Original brief for comparison, now awaiting phone feedback. Compare each scene with the hut before you call it done.
   - The bunk (atlases `A`, `B`, `C`): blankets are solid slabs, walls have blotchy noise, the desk phone has polygon edges. `tools/blender/` made the old room. `tools/real/` has the new materials and the baking.
   - The Land Rover (`buildCar()` in `rescue.js`): flat green blocks and very stripy rain.
   - The track and the tree line: a flat dark ground and a flat silhouette. The people there are already new (`crowd()` in `range.js`).
   - The six sleeping recruits (covered by the bunk meshes), and the player's own hand (`hand.bin.gz`), which is smooth and plain.
2. **Voices.** Keep the matching ID and caption in `src/lines.js`. Rebuild `assets/voice.mp3` and `src/clips.js` together. The engine sound is also in that recording.
3. **A scene of its own for each ending,** Sunday dinner is live. Use `?sunday` to replay without overwriting a checkpoint. Check the plate, chair reveal and five drips on a phone.
4. **Questions that can change the ending.** Today they only tell you who is who.
5. **A harder choice about calling Sergeant.** It is always the best answer.
6. **Small habits** that tell the real Ravi from the other one.
7. **Open in the story:** why Rahim never pulls the phone wire himself, how Ravi lasts two hours, why an emergency phone only reaches one bunk, and why nobody reacts when Sergeant admits what he did. You can look back at the track, but "He's here" is still the only answer. Book-out from Saturday to Sunday in 1996 is not confirmed.
8. **Not tried yet:** a real iPhone (speed, heat and memory). The new pictures use more memory than Release 13.

**Whose eyes are these?** The player is always Tan. The owner once couldn't tell if they were Tan or Sergeant, so whoever speaks to the player should be seen while speaking.

## Sergeant
- `bring(x, z, {...})` puts him somewhere, `walkTo([x, z], ...)` sends him through places, `dismiss()` takes him away. `sgt.aim` is what his torch is on, `sgt.face` what he looks at instead, `sgt.book` the roll book, `sgt.low` the torch held at his hip, `sgt.chase` makes him follow `glare`.
- While he's there, `sergeant()` in `speech.js` speaks from his mouth and moves it.
- Turn the player to him when he talks: `if (!rig.grab) turnTo(sgt.x, 1.5, sgt.z, 1)`.
- `folk.men` are four plain recruits for crowds.

## Start here (the rewritten story)
- **Read [SCREENPLAY.md](SCREENPLAY.md) first.** It has every line, every choice and all five endings. Older notes are in the git history.
- **What is built:** the whole story: the range hut, roll call, looking around the bunk, the phone call, the truth, the rescue and all five endings. **Next:** the list under *What to do next*, and fixes from the owner's playtest on an iPhone.
- **The rescue** starts at `goBack()` in `story.js` and lives in `rescue.js`. `G.late` decides whether Ravi is alive; `G.knows` means the player already solved the matches on the phone, so nobody explains them again.
- **The dark at the hut** (in time only) runs `dark()`, `listen()`, `feel()`, `keep()`, `home()` in `rescue.js`. `fail()` counts the times Rahim stops you. The first sets `G.slow`, and ending A says Ravi waited longer. The second sets `G.late` and `G.lost`: `lost()` joins the too-late scene, and ending C gets its own words and a way back to 0005. With gentle movement it never counts. `G.drain` means you followed the wrong voice. To start there: `B.jump('rescue', { from: 'dark' })`. Sergeant's torch and the one Rahim holds are `H.beam` and `H.beamAt`. Keep the height of `H.beamAt` at .88 or lower, or the shader treats it as a distant torch and lights nothing near you.
- **One rule carries the story.** Rahim gets the place of anybody whose buddy says "he's here" before he looks. He knows what was said out loud and nothing else. The two matches are the one thing nobody said out loud. Rahim says the rule once, after his own face shows: "You said he's here. So I came."
- **Edit `src/`, never `night.js`.** `npm ci && npm run build` writes `night.js`; commit both. Plain static files, no server.

| File | What it holds |
|---|---|
| `src/range.js` | Friday at the hut, up to the headcount |
| `src/story.js` | the bunk, the phone, the truth, and all five endings |
| `src/rescue.js` | walking back to the hut, finding Ravi, the matches, the stretcher, the Land Rover |
| `src/folk.js`, `src/body.js` | Ravi and Rahim: their bones and every pose |
| `src/sarge.js`, `src/glare.js` | Sergeant in person, and the torch in his hand |
| `src/boy.js` | how far Rahim's head is lowered and where he points |
| `src/him.js` | whoever is in Ravi's bed: where he is, what he looks at, and never moving while you can see him |
| `src/props.js` | the three doors, the tin, the boots, the wet mattress |
| `src/endings.js` | the last page |
| `src/lines.js`, `src/clips.js` | every recorded line and where it sits in `assets/voice.mp3` |

- **Quick test:** serve the folder above `Bunk44/`, open `/Bunk44/?test` and use `window.B`. `await B.jump('look')` goes straight to a scene: `roll`, `look`, `phone`, `call`, `ask`, `truth`, `hut`, `rescue`, `seven`, `both`, `wrong`, `nobody` or `present`. `B.jump('rescue', { late: true })` is the sad version. `await B.run(5, .1)` steps five seconds.
- **Check on a phone:** how loud the whisper is, whether the match on the desk gets noticed, whether calling Sergeant feels like the obvious answer, and whether it's clear that you tap ahead to walk to the hut.

## He can hear you
- **What he hears:** a locker, the tin lid and a door handle. Each one calls `noise()` in `story.js`: he stops breathing, opens his eyes and turns his face to the room. Close by, you see him shut his eyes. Sitting up, he looks at the noise first and then slowly at you. Footsteps only matter near his bed. Looking around and standing still are never heard.
- **The third door:** his shadow falls next to you (`P.shade`), he breathes once and speaks. Turn around and he is there. Keep still and `goesBack()` walks him to bed. Both are fine, and nobody is ever caught.
- **Later that night:** `inTheDark()` plays once, before the phone rings. He puts back whatever you left open. After a night with no noise at all, there is one wet step next to your bunk.
- **Timing:** `chance(name, list)` in `state.js` picks from a few fixed pauses. `?seed=12` in the address gives the same night every time.
- **Silence:** `room()` turns down thunder and the sleepers when he speaks or is about to. `idle()` keeps lightning away from busy moments, and `rings()` waits for whoever is talking.
- **Sounds from Hold the Lift:** `tools/audio/from_lift.py` reshapes them into `assets/lift.mp3`. The old wet steps were too low for a phone speaker. `AGAIN` in `audio.js` swaps them in, and falls back to the old ones.

## Sound
- **Where things sound from.** `inRoom('bunk' | 'hut')` changes the echo, both cut from Hold the Lift (`assets/rooms.mp3`). `water` is the drain, `third` and `handle` the old door, `sag` his bed.
- **Voices come first.** `duck()` turns rain, fan and night down to about a quarter while anybody speaks. `play()` also gives every voice that isn't on the phone more of the range that a phone's own speaker carries, and less echo.
- **After any change to a line,** record it again, and have a speech-to-text tool read every take back against `src/lines.js`. A take is only good for the words it was made from.
- **No sound at all?** `audible()` in `audio.js` and `shown()` in `ui.js` show every caption while the game is muted, still loading or can't play, and leave the setting alone. During the call a caption gives only the place ("Next to you", "On the phone"), never a name.

## Coming back
- **What is saved** (`state.js`): where to start again, also between the two calls (`resume.late` is `down` or `let`), the endings, what he noticed (`clues`), what was tried (`ways`), and which scenes he knows (`seen`). `clean()` believes only what this game could have written. Chapter replays save nothing.
- **The second time** the roll call is shorter, the call starts sooner, and a tap moves on from a title card.
- **The picture stops** (`webglcontextlost`): everything pauses, the page says where he'll be, and only a tap reloads. If the browser keeps nothing, he starts that chapter again.
- **Slow phones:** the loop in `main.js` takes small steps for all the time that passed, up to 0.4 seconds a frame, so the story keeps up with its sound.
- **Files and versions:** `npm run build` stamps `index.html` and every download with the contents of the files, so a new release never mixes with an old copy.
- **A test log:** with `?test`, `B.LOG` lists taps, hints, choices and the ending. It never leaves the tab.

## Touch, hints and comfort
- **A touch means what it started on.** `rig.trip` counts every cut and every walk. A finger that was down before one does nothing after it, and a held hand is let go.
- **His hand needs a touch near it.** `onHand()` in `rescue.js` gives it at least 80 pixels. Anywhere else calls `missed()`, which shows the words at once. "Touch: easier" lets a tap anywhere count.
- **Hints build up.** `guideTo(text, place)` in `ui.js` shows a small ring on the thing, then the words. There is never an arrow to something off the screen, and the words move up when a spoken line is tall.
- **A new thing to touch has to be on the list.** `keepTargets([...])` in `story.js` throws away every target that isn't named there. The dark scenes at the hut passed every scripted run and ignored every real finger until their names were added. Test a new scene with real touches, not only with a script that sets its flags.
- **The camera waits.** `turnTo()` holds back until the player has stopped looking around, and gives up if they carry on.
- **The pause form** shows what to do now, and "Turn me towards it" does that.
- **Movement and flashes: gentle** (`saved.sway` 0) stops all shaking, breathing and jolts, and `storm()` in `world.js` turns lightning into one slow glow. It starts on for a phone set to reduce motion. Write lightning to `W.flash`, never to `U.flash`.
- **A phone call pauses the night.** `A.lost` fires when the phone takes the sound away. Hiding the page, locking the screen and turning the phone are covered too.

## Ravi and Rahim
Both are one body with 37 bones, and Sergeant is the same body with a third head, a cap and stripes. They were made from the people in Hold the Lift. `src/body.js` moves the bones, `src/folk.js` holds the poses, and `folkMat()` in `src/gfx.js` draws them. The game only says where somebody is and what he does, through `fig`, `him`, `boy` and `H`.

| Pose | Where |
|---|---|
| standing, turning, bowing, pointing, walking | `standing()` and `reachOut()`. `w` says which leg has the weight (`shift()` moves it), `feet` which foot is in front, `slouch` the shoulders, `armL`/`armR` `'behind'` or `'hug'` |
| on the edge of the bed, or asleep in it | `seatHim()` and `layHim()` |
| smoking, holding out the matches, on the floor | `arrange()`, driven by `H` in `hut.js` |
| under the telephone | `slumped()` |

- **A new pose** is a function that sets the bones: hips, spine, neck and head first, then `b.leg()`, `b.arm()`, `b.palm()` and `b.fingers()`. Check it from the camera the player has there.
- **What is bare skin** on a body comes from the bones (`bare` in the vertex code), because the uniform's map mixes cloth, skin and boots on one scale and a seam between two of them reads as skin.
- **Fine patterns** (hair, threads) fade out when they get smaller than a pixel. Without that they turn into grit and rings of dots.
- **Close up, his left hand is another model.** `offer()` and `otherHand()` in `hut.js` swap it for the scanned fist in `match.js`, because that one can hold two matches.
- **If the files don't load,** `folk.ok` stays false and the older still figures in `src/recruit.js` stand in. `B.cast.on = false` in a test shows them.


## Release 17 (31 Dec 2026)

- The hut and Rover use new character lighting. The bunk has light through the louvres. Each ending has its own illustration after the existing scene.
- The zinc roof now moves to the cabin for the ride. The prior panner stayed about 60 world units away. Three takes in `assets/ravi.mp3` replace h_stupid, i_keep and p_lee. The original pack remains the fallback. The replacement timings live in `src/audio.js`.
- Chromium checked the ride, the empty seat, the saved checkpoint and all five end cards at 390×844, 844×390 and 320×568. A separate Web Audio check decoded all ten files and verified the roof position on entry and exit. Listen on a physical phone before judging levels.

## Release 18 audio

The three earlier takes now sit inside the full dialogue bank. Keep ravi.mp3 for links from Release 17. Remaining original IDs for recording and review are h_lee2, r_kumar, p_plank, p_sho, p_tart, p_long, p_both, p_nomore, p_listen, p_down, p_still, p_weak, p_weak2, p_let1, p_let2, p_tell, p_lee3, p_story, p_rahim.
