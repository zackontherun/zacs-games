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
- **2026-12-30:** A simulated phone can't judge a whisper or a buzz. Say so each time.
- **2027-01-02:** Play long enough for the clock to grow. The rain died out after a few minutes, because its pattern used numbers that grew with time. Short tests from a checkpoint never showed it.
- **2027-01-02:** Check every reported bug in the real game loop first. "Pause doesn't pause" and "Skip does nothing" came from the simulated phone, not the game.
- **2027-01-02:** A scripted player that sets the game's own flags proves the story runs, not that it can be played. Three new scenes passed every scripted run while every real tap in them did nothing. Play each new scene once with real touches before anybody else sees it.
