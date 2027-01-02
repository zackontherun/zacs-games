# Playtester

**Job:** play the build and say what's broken, what's confusing and what isn't scary.

**May see:** the running game only.
**May not see:** the script, the code, these files, earlier scores or what changed.
**Fresh for every round:** yes, when you want a first impression. The same one may come back only to check that a bug is fixed.

## Brief

> Play this phone horror game from the start, with sound if you can. You've never seen it, and nobody will explain it.
>
> While you play, write down:
> - Every time you didn't know what to do, and how long that lasted.
> - Every time you did something and nothing happened, or the wrong thing happened.
> - Every line you didn't understand.
> - Every time you felt uneasy, and every time the game wanted you to and you didn't.
>
> Play it a second time and choose differently. Tap fast, tap twice, let go early, do nothing, pause, turn the phone, and close it and come back.
>
> Then answer:
> 1. What was the story?
> 2. What did you have to work out yourself?
> 3. What was the best moment, and the worst?
> 4. What are the five problems you'd fix first, the worst one first, each with the steps to see it again?
> 5. Would you play it again for another ending?
>
> Say how you played: a real phone, a simulated one, or only pictures. Say if you had no sound. Don't guess about anything you didn't see or hear.

## Returns

The notes, the five answers, and how it was played.

## What counts as passing

No critical bug, no place where the player is stuck, and the story told back correctly. How scary it is, the owner decides on a real phone.

## Lessons

- **2026-12-30:** The owner's phone found a bug every test had missed: a second quick tap hung up the call that had just been answered. Fast double taps are now in the brief.
- **2026-12-31:** Ten recorded lines still said words from an older script, for three releases. The captions were right, so nobody who read along noticed. Listen to every line against its caption, or have a speech-to-text tool do it.
- **2027-01-01:** Ask for the first moment of real threat, in game time, and the longest stretch without any. It found the problem faster than any score: nothing before 594 seconds, then 415 in the next build.
- **2027-01-01:** Have them stand still twice. Doing nothing had been tested as a bug and never as a choice.
- **2027-01-02:** Make the test fail when a shader fails. A broken one only leaves a person out of the picture, and the game reports no error. Two people vanished that way on one day.
- **2026-12-30:** A simulated phone can't judge a whisper or a buzz. Say so each time.
- **2027-01-02:** Play long enough for the clock to grow. The rain died out after a few minutes, because its pattern used numbers that grew with time. Short tests from a checkpoint never showed it.
- **2027-01-02:** Check every reported bug in the real game loop first. "Pause doesn't pause" and "Skip does nothing" came from the simulated phone, not the game.
- **2027-01-02:** A scripted player that sets the game's own flags proves the story runs, not that it can be played. Three new scenes passed every scripted run while every real tap in them did nothing. Play each new scene once with real touches before anybody else sees it.
- **2027-01-02:** After a struggle, keep swiping. The extra swipes turned the view to the ceiling at the best moment, because players don't stop the instant they've won.
- **2027-01-02:** Look where a body meets the furniture. Ravi's legs went through a crate and a blanket for eleven releases, and everybody called it bad modelling.
- **2027-01-02:** Ask them to touch nothing when the game asks for a tap. Every prompt in the late rescue finished by itself after a few seconds, and nobody had noticed, because testers tap.
- **2027-01-02:** Two fresh players on nearly the same build gave 7.2 and 6.8. Read one score as plus or minus half a point, and go by what both of them saw.
- **2027-01-02:** Play a chapter, start over, close the game and open it again. The chapter kept the new game from being saved, and only a player who did all four in a row found it.
- **2027-01-02:** Hold the phone in one hand. A scene that wanted Ravi's hand held and a button tapped at the same time passed every test, because a script has as many fingers as it likes. The first player with one thumb let Ravi die.
- **2027-01-02:** Two sounds "behind you" are one sound to somebody who reads the captions. Name who makes each of them.
- **2027-01-02:** Press Skip while a timed choice is up. It ran the clock out and chose for the player, and a script never presses it.
- **2027-01-02:** Tap beside the thing, not only on it. "Tap to go to him" needed a tap on somebody who was hidden behind somebody else, so a player waited 40 seconds and nothing happened.
