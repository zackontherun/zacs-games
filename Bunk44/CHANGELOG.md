# Bunk 44: change log

Every public release, newest first. What's left to do is in [PROGRESS.md](PROGRESS.md). Times are Singapore time.

**Adding a release:** put it on top, with the date, the commit, what a player would notice, what you tested and what you didn't. Say so if something was dropped.

| Release | When | In one line | Commit |
|---|---|---|---|
| 26 | 2 Jan 2027, 7pm | You can tell Sergeant you can't see Ravi, and the bunk no longer waits for you | See file history |
| 25 | 2 Jan 2027, 4:46pm | Dialogue rewritten and recorded again, people who move like people, choices that change something | `9ad61b5` |
| 24 | 2 Jan 2027, 9:32am | A darker bunk, a Rahim who can stop you, and a last act in the dark | `0f21710` |
| 23 | 1 Jan 2027 | Keep the line open when Rahim reaches for the switch | See file history |
| 22 | 1 Jan 2027 | Help goes first, match reveal on the ride home | See file history |
| 21 | 1 Jan 2027 | Rescue staging, match reveal and phone choices | See file history |
| 20 | 1 Jan 2027 | Original computer voices for the entire cast | See file history |
| 19 | 1 Jan 2027 | Ravi’s calls and a clearer handset | See file history |
| 18 | 31 Dec 2026 | 172 replacement dialogue lines across the cast | `e51e2c8` |
| 17 | 31 Dec 2026 | Three Ravi takes, Sunday dinner, new lighting, Rover replay and five illustrated endings | `c51b1cb` |
| 16 | 31 Dec 2026, 3:04pm | Gaze tracking, seated hands, wet uniform and passing lights | `4e58bcf` |
| 15 | 31 Dec 2026, 2:11pm | Rebuilt Land Rover cabin, seated Rahim, updated bunk and wet track | `14760a3` |
| 14 | 31 Dec 2026, 12:54pm | Sergeant in person, a realistic range hut, the player is Tan | `8794efd` |
| 13 | 31 Dec, 11:26am | Look back at the drain, clearer voices, plot holes closed | `b193a30` |
| 12 | 31 Dec, 10:53am | He can hear you, ten wrong voice lines corrected | `6192c7e` |
| 11 | 31 Dec, 9:29am | Fairer touch, clearer hints, a gentle mode | `2bfce1d` |
| 10 | 31 Dec, 7:00am | A new Ravi and Rahim who can move | `5ee49f3` |
| 9 | 30 Dec, 10:54pm | The rewritten story, a rescue you play, shared agent files | `d367da7` |
| 8 | 30 Dec, 5:53pm | Roll call and the drain accept only what you touch | `50ffeaa` |
| 7 | 30 Dec, 11:26am | Chapter replay, a search party, touch fixes | `d651b04` |

To go back, restore `Bunk44/` from that release's commit on a branch, and ask the owner before it goes to `main`.

## Release 26

To go back: Release 25 is `9ad61b5`.

**What a player would notice**
- At the headcount, look back first and you can say "I can't see him, Sergeant!" Sergeant sees somebody behind you before you do. It counts later: he believes you faster, and Ravi can wait longer in the dark.
- At the 2230 roll call, while the torch is on somebody else, the one next to you is looking at you.
- In the bunk he doesn't wait for you to find things. Sit still and he gets up, stands between the beds, and with one blink he's back on his own bed, looking at you.
- The roll call is shorter again.
- In the hut, after the story, two wet steps come in from the rain. One flash, and somebody is standing right behind Ravi with a hand out to his shoulder. Ravi sees nobody, but there are wet bootprints on the floor.
- Catch a wrong answer on the phone and you can say "You're not Ravi." to his face. He answers: "Sergeant counted me tonight. Nobody counted him."
- **Finding Ravi in the dark is clear now.** Every step is marked as Rahim's, so the breathing can only be Ravi's. It's a little brighter, the view doesn't swing past him, and near enough counts.
- **You never have to hold and tap at once.** Hold Ravi's hand long enough and it stays held. Then Sergeant calls, and you have longer to answer.
- "Pull the torch away" and "Don't move" show how long you have.
- The hand you find first in the dark has somebody at the end of it: you see the shape of him, then his grip, then his face.
- Ravi is hidden under real sandbags, his skin is the same brown at roll call as at the hut, and at the third door he looks at Rahim and then at you. Before, his arm melted into his shoulder.
- Gone: a black patch on the back of everybody's neck, black fingertips on Ravi's open hand, and a black corner in the sky over the range.
- Seven lines changed because they didn't sound like a recruit or didn't add up, like "Ravi's bleeding at the range hut!" for "Somebody's bleeding at the range hut!"
- **Skip can't choose for you.** It goes away while the game waits for an answer, so it can't run the time out.
- In the dark, the hint no longer jumps from "behind you" to "on your right" while you turn. It waits until you stop.
- In the late rescue, any tap answers a prompt. "Tap to go to him" used to need a tap on Ravi, and Rahim was standing in front of him. The crate that made Ravi look like a man at a desk is gone too.
- Your torch doesn't turn Ravi's face pale any more, Sergeant shouts after Rahim with his back to you, and Rahim's nails are as grey as his hand.
- Tan explains less. Lines like "So who was on the phone? It had to be Rahim." are shorter or gone, and the last page speaks to you from start to end.

## Release 25

To go back: Release 24 is `0f21710`.

**What a player would notice**
- The dialogue is rewritten. About 170 of the 185 spoken lines, and most of Tan's thoughts, buttons and end cards, now say what they mean the first time you hear them. They were recorded again in the same voices, one for each person.
- Everybody's mouth, brows and hands follow their own voice. Before, only Ravi's mouth at the hut moved.
- The opening is shorter, and you hold a torch while Ravi tells the story. Keep it on the dark and somebody is standing in it, nearer each time. Ravi never turns round.
- Choices that change something: tell Ravi the truth or only that help is coming, lie to Sergeant a second time (Rahim smiles, and Ravi waits longer), say sorry or say nothing. Keep your eyes shut and Rahim is already at the phone when it rings. Two buttons that only ever had one answer are gone.
- Sergeant asks who is at the hut before he sends the medic, and asks Tan whether he looked first. Ravi was dragged from the phone. The duty phone can't call out.
- At the drain he pulls you under. His face is in front of yours in the brown water, and you swipe your way up while he rises with you.
- At 2230 all six recruits stand beside their beds, and Sergeant's torch goes to each face. Before, it lit empty blankets.
- Sergeant listens to the phone before he judges. You hold it out, and he hears Ravi's voice from both sides at once.
- Hands that hold on: Rahim's hand closes round yours in the dark and over your torch. Ravi turns his palm up, and you lay your match next to his, so you can see that both are long.
- At the drain the flood is dark and moving, and only Rahim's face comes up out of it, turned up at you.
- When Rahim loses Ravi's face, you look round and the whole bunk is backing away from him.
- On the phone, Rahim tilts his head and bends nearer after each answer you get.
- In the dark, no hint talks over him. It waits until you've listened, and it goes away whenever he moves.
- **Fixed: starting over after a chapter now keeps your new game.** Before, the old saved night came back the next time you opened it.
- The roll call is shorter, the trees no longer all have the same outline, and ten more lines say what they mean.
- Standing still at the range costs Ravi time. Before, the game waited, and then ran for you.
- At the third door, Rahim has his arms round himself, and Ravi rubs his right shoulder.
- The dark scenes at the range are a little brighter. The orange light that floated beside Sergeant at the headcount is gone, and his torch looks like a torch.
- On the phone your eyes go to whoever is speaking, and Rahim is nearer each time you look back. Wait too long and Ravi blacks out.
- While Ravi tells the story, somebody stands in the rain behind his shoulder.
- The late rescue no longer plays itself: every step waits for you, and pulling your torch back is a fight.
- One tap runs you to the hut, in half the time. The flashes show him beside it, then not.
- Too late, Ravi is sitting on the floor against the wall, one leg straight out in his own blood, with the receiver hanging beside his head. You turn over his own hand, and the match in it still has its red head. Before, he sat on air with one blue leg and one black one, and a spare hand stood in for his.
- You can lie to Sergeant a third time. Rahim keeps smiling, Sergeant counts eight, and it ends in "All present".
- If you looked back at the headcount, you can ask both of them about it. Only one of them was there.
- Close the game during Sergeant's questions, and it opens there again.
- Turned sideways, the picture moves left while you choose, so the buttons no longer cover his face. Captions are readable over white paper.
- The recruits' faces have blood in them. Everybody is still wet at the 2230 roll call. Boots have laces, soles and range mud. White specks along the edges of the uniforms are gone. The bunk clock is round.
- Faces: eyebrows no longer shine white, teeth are no longer a blue strip, and torches don't burn faces out.
- In the Land Rover, Rahim's arm no longer shows behind Ravi's fist. It looked as if Ravi's own arm was broken off at the elbow.
- One swipe is enough to look back at the drain, even while Ravi is still shouting. The questions stay up long enough to read. The light switch answers. The matchbox is in Tan's other hand.
- Nobody stands like a shop dummy. Their weight is on one leg and shifts, their arms hang by their sides, and they breathe.
- Everybody stands in their own way. Sergeant has his hands behind his back in the bunk. Rahim is hunched. One of the recruits you wake has his arms round himself. At the third door the two boys no longer share a pose, and they look at you.
- Ravi sits with his hands at rest on his legs, and something of him is always moving. When he stares, only his fingers move.
- Real crew cuts: fine hair that thins out at the edge, in place of a speckled cap.
- Gone: the white mattress showing through Ravi's blanket, a broken light line at the waist and the collar, rings of dots on Rahim's shirt up close, and the white spot on Sergeant's chin in the rain.
- Ravi has whole legs at the hut and on his bed. They used to go through the crate and the blanket.
- While you fight Rahim off, your view stays on him, and he's there staring at you while you shout.
- You hand Hafiz the phone and it's gone from your ear. The handset covers less of the screen.
- In the lightning the road no longer shows squares, and Sergeant's shadow is under his boots.
- If you look back at the headcount, you see only a dark shape, so taking him for Ravi makes sense.

**What was tested**
All five endings from the hut to the last card, eight runs at seven sizes (440x956, 360x640, 844x390, 430x932, 390x844, 956x440, 375x667), plus losing to Rahim, going back to 0005, the drain, and starting over after a chapter, with no errors. Real taps, swipes and holds in the dark at 440x956 and 375x667. Five new AI playtesters, without sound, gave 7.2, 6.8, 7.0, 7.4 and 7.1 along the way. Nobody has scored the finished build. **Not tested:** a real iPhone, and the sound by ear.

## Release 24

Each round went to a new AI playtester, on a simulated phone without sound. Their scores are in [PROGRESS.md](PROGRESS.md). Each is one person's number, not proof.

**What a player would notice**
- While Ravi tells the story at the hut, somebody on the range is nearer with every flash, and then looks in.
- At the headcount you can look back before you answer. Somebody is standing in the rain.
- The bunk is darker. He gets out of bed while you look around. With your eyes shut, he comes and stands over you.
- When the phone rings and you hesitate, he gets up and takes it, and stands there with the receiver at his ear.
- **The first time you shout for help, his hand closes over your mouth.** Swipe it off, or you wake up in your bunk at 0020.
- The others wake up and come down between the beds. You see Sergeant, the medic and the stretcher at the hut.
- **On the way to the hut, Ravi's two shouts come from the drain.** One way is right. The other costs Ravi a month.
- **You can lose Ravi at the hut.** If Rahim stops you once in the dark, Ravi waits longer. Twice, and he dies, with its own way into the ending "Both of us" and a button back to 0005.
- **The rescue is frightening now.** Ravi isn't under the telephone. Rahim has dragged him out to the mud, and he takes your torch. You find Ravi by his breathing, with Rahim nearer in every flash of lightning.
- The first hand you find is Rahim's. You fight your hand free, then hold on to Ravi while he pulls you off, and answer Sergeant before his hand gets to your mouth.
- He only lets go when Sergeant comes back for him. Then he holds your torch, so the medic can see.
- A timed choice shows its time. "Climb up to your bunk" can be pressed. Lines you've read before can be skipped.
- A new save at 0700, so closing the game during the last roll call doesn't send you back to the range.

**Fixed**
- **The rain died out after a few minutes of play.** The pattern used numbers that grew with the clock until they stopped making sense. The drain and the third door had the same fault.
- The ring for "Tap his hand to take it" sat on his stomach. It follows his hand now.
- Leaving the rescue halfway and starting over left the opening without Ravi and without a way on.
- A tap while you were still walking was lost. After a stop, the walking hint comes back in about four seconds.
- The last roll call is at 0700, because at 0600 it's still dark in Singapore.
- Hands match the light they're in. The pulled wire has an end. The last page no longer describes something you didn't do.

**Kept:** the story, the five endings, every recorded line, easier touch and gentle movement.

**Checked:** all five endings in simulated mobile Chromium, sizes 440×956, 430×932, 390×844, 844×390, 375×667, 360×640 and 320×568 between them, losing the fight for your voice, the wrong way to the drain, a turn of the phone and a reload in the middle of the rescue, and the rain 50 minutes into a night. The new dark scenes were also played with real touches on the simulated phone. **Not checked:** a real iPhone, or the sound by ear. The last scored round came before "You can lose Ravi" and the drain went in.

## Release 23

A hand now reaches over the desk during the first call. Swipe it away, tap it or shout for Hafiz. Letting him disconnect leads to the existing 0020 callback. Gentle movement removes the deadline and easier touch extends it. The ride identifies Ravi before the match reveal.

Automated mobile Chromium checks reached all five endings using accelerated checkpoints. No physical iPhone or human fear assessment. The original dialogue recordings are unchanged.

## Release 22

Ravi tells Tan about his injury privately before the march. Repeat calls retain the injury report and the warning. Tan fears sending Hafiz into a trap. The medic leaves before Osman confronts Rahim, and Tan understands why Rahim fears losing his place. On the successful rescue route, the player helps the medic before comparing the two matches inside the Land Rover. The late route keeps its silent discovery at the hut.

Checked the phone choices, rescue and ending scenes from accelerated mobile Chromium checkpoints. No physical iPhone test.

## Release 21

Tan calls Osman over after Ravi responds or tries to wake Ravi on the late route. Rahim points after Osman says he came back. The match reveal follows what Tan learned. Monday’s confrontation and ending cards account for the direct line, missed calls and forced hang-ups. Existing computer voices are unchanged.

Tested the rescue choices and ending sequences at mobile size in Chromium with accelerated checkpoints. No physical iPhone test.

## Release 20

Restored the original Kokoro voice bank and its matching cue timings for all 191 lines. Each character has a consistent voice across devices. The impersonation retains Ravi’s voice. The script, phone filter, ambience and endings are unchanged.

Checked all dialogue cues in Chromium and listened to the opening and roll call. Physical iPhone testing remains outstanding.

## Release 19

Updated 18 Ravi cues, including the second shout and both calls. The handset has less midrange boost and saturation, and voices in the room are less sharp. Kumar keeps his earlier solo answer. Some edited lines still change tone, especially the tart and plank replies.

Checked separation and Web Audio playback for 191 lines. Tested the opening and five ending sequences using accelerated checkpoints in mobile Chromium. No physical iPhone test or full listening sign-off.

## Release 18

169 more recorded lines join the three from Release 17. The game loads a single dialogue bank. The earlier Ravi and Kumar takes remain for 19 lines where the replacements had speech or recording problems. The exact IDs are in PROGRESS.md.

Checked clip boundaries, decoded all 191 cues in Chromium, and tested the opening and five ending sequences with accelerated scene starts. Physical iPhone testing is still outstanding.

## Release 17

Ravi has new dialogue at the hut and on the phone. His double has a new line if you keep watching him in the bunk. The original clips remain available if the extra recording fails to load.

The Rover replay starts from Chapters. Roof rain follows the vehicle. The hut, faces, bunk and cabin have revised lighting. Sunday dinner shows the untouched plate and water hitting the tiles. Each ending closes on its own image.

Checked audio decoding and fallback durations in Chromium. Tested chapter routes and ending sequences with accelerated story time. Verified five end cards at three simulated viewport sizes. A physical iPhone and a full uninterrupted playthrough remain untested.

## Release 16

Pupils now move with the gaze target. Rahim rests his hands on his knees and looks up towards the window. The ride has moving foliage, water on the vinyl and passing light on his face and uniform.

Checked pupil motion with a fixed camera, the ride in portrait and landscape, and five ending scenes at four simulated phone sizes. Verified the published bundle against the reviewed build. No full playthrough or physical phone test. Ravi's upper lids still hide much of his eyes in some close-ups.

## Release 15

The Land Rover has a canvas hood, padded bench, straps, metal supports and passing light. Rahim sits and turns towards the window. The empty seat catches the light where he left water. The bunk has quieter wall textures, a rounded handset, folds and breathing under the covers. The track has wet ruts and layered trees. Tan's hands have more surface detail.

Checked the cabin in portrait and landscape in simulated Chromium, including the moment the bench empties. Loaded all five ending scenes at four sizes. No complete playthrough or real iPhone performance check. The hands still look stiff. Use `?road` for the rescue. The direct ride button belongs to the offline review copy only.

## Release 14
**Changed**
- **Sergeant is there in person** at the track, the bunk count, the desk, the hut and the dawn endings, with a face, a cap, stripes, a name tag, a roll book and a torch. Before, Sergeant was only a voice and a light, and it wasn't clear whose eyes the player had.
- **The player is Tan,** no longer Lee, in the text, the voices and the papers. The recruit who used to be Tan is Ong.
- **The range hut is modelled again:** worn boards, stained walls, rusty zinc, sandbags, real soil and grass, puddles, mist, floodwater and thin rain.
- **Ravi and Rahim look more real:** rounder bodies, creased uniforms, a crew cut, skin with pores.
- **The recruits at the track** have bodies, uniforms and rifles. They were black shapes.
- **Rahim walks out through the third door** at the end. Before, the picture swallowed him.
- **The talk by the desk** is reworded, because one line sounded unnatural: "Tan. At the track just now, you checked he was there or not?" and "No, Sergeant. I just said he's here."

**Tested** in a desktop browser with simulated touch: all five endings at phone size, "Seven at roll call" sideways too. No errors.

**Not tested:** a real iPhone. The new pictures use more memory than Release 13.

## Release 13
**Fixed**
- When Ravi shouts at the drain, the view turns all the way round. It used to lock at about 30 degrees to each side.
- Wherever the game asks the player to turn, turning is quicker.
- **Plot holes.** Rahim says why he could come in: "You said he's here. So I came." The second call makes sense after he answered the first one. The player now hears why nobody asked how Ravi got across, where the false Ravi was from Saturday to Monday, and who watched the machine gun.
- **Army details.** Land Rover, not jeep. The wrong unit name is off the roll call form.
- **Voices.** Rain and fan drop to about a quarter while somebody speaks. Six unclear lines were recorded again, and three are new.

**Tested:** all five endings on four screen sizes, saves between the two calls, broken saves, no sound, and no internet.

## Release 12
**Added**
- **He can hear you.** A locker, the tin or a door handle makes whoever is in Ravi's bed stop breathing and look up. At the third door his shadow falls next to you.
- When you go to sleep, he puts back what you left open.
- At the rescue, you see both matches side by side at the same length, and the torch lights your own hand.
- Ravi's blanket moves with his breath, and his book-out slip is on his locker.
- The last page lists what you noticed. A second night is shorter.
- Doors, steps, water and echo are edited from Hold the Lift, another game by the same owner.

**Fixed**
- **Ten lines were saying words from an older script** in Releases 9 to 11, while the captions were right. All ten were recorded again.
- Closing the game between the two calls keeps your place.
- On a slow phone the story keeps up with its sound.

## Release 11
**Changed**
- Only a touch near Ravi's hand opens it or holds it. A finger left down does nothing in the next scene.
- Hints show a ring on the thing first, then the words.
- The camera waits while the player looks around.
- **Pause menu:** "Turn me towards it", "Touch: easier" and "Movement and flashes: gentle".
- A phone call that takes the sound pauses the game.

## Release 10
**Changed**
- Ravi and Rahim are remade from the people in Hold the Lift, with joints, moving faces, uniforms and real hands.
- **A clue you can see:** the real Ravi rubs his right shoulder. The other one rubs his left.
- In "All present", the camera turns to Ravi as he answers.

## Release 9
**Changed**
- **The whole story is new.** It follows the Tekong legend of the bunk with three doors, with one twist, and one rule carries it. It went through three rounds of the owner's review and a plot-hole check.
- **Five endings:** Seven at roll call, The wrong Ravi, Both of us, Nobody went looking, All present.
- **Two Ravis,** one next to you and one on the phone. You choose what to ask.
- **The rescue is played:** walk back with the torch, find Ravi, see the matches, hold on until the stretcher lifts.
- One voice for each person, all new.
- A double tap no longer hangs up the phone.
- `AGENTS.md` and `agents/` say how the work is done, for any coding tool.

**Taken out because the owner found them confusing. Don't bring these back:**
- the first, second and third door sequence
- the secret knock
- the second Lee on the phone
- holding the door shut

**Gone with the old story:** the corridor, the bolt, dialling numbers, erasing the pencil tick, and two hidden versions of the night with different answers.

## Release 8
**Fixed**
- At roll call and at dawn, only Ravi's name or his box counts, and only when the finger lifts there.
- At the drain, only the planks, Ravi's hand and his fist count.
- The player finds Ravi with the torch. Letting go of his hand stops the stretcher.
- The last voice shows the empty drain. It was a black screen.

This release still had the old story. Release 9 replaced most of these scenes.

## Before Release 8 (28 to 30 December)
From the commit messages. Most of this was replaced later.
- **28 Dec:** published on its own, then rebuilt in 3D with baked light, new voices, sounds and hands. The first full night had roll call, the phone, the door and eight endings.
- **29 Dec:** a corridor, chalk boards and the evening at the range hut. A new script, "The Missing Man", with five endings and the two unbroken matches. Ravi got a sculpted face, and the player could report him missing.
- **30 Dec, Release 7:** chapter replay, a search party and touch fixes.

## The owner's original list
The owner's brief had 58 items in six milestones, and all six have been worked through. Items about the corridor, the bolt, the dial and the tick went away with the old story, so nobody needs to build them. Two were only measured on a computer and still need a real phone: how clear the voices are on its speaker, and how long loading takes.
