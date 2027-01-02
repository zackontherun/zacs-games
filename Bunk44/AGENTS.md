# Bunk 44: how to work on this game

This is the one entry point for any coding agent, whichever tool runs it. Open your tool in this folder (`Bunk44/`), so that it finds this file.

## Rules that always hold

1. **Never release without the owner's yes.** Pushing to `main` publishes the game. Work on a branch, show the owner a build they can play, and wait. A yes covers the build they saw and nothing newer.
2. **The owner's playtest beats every review.** So does what they say about the story.
3. **Story first.** Don't build a scene until its script has been through the two readers below and the owner has said yes to it.
4. **Change only what's in `Bunk44/`.** Edit `src/`, never `night.js`. Build with `npm ci && npm run build` and commit both.
5. **Say what you really tested.** A simulated phone is not an iPhone. If you didn't play it, say so.
6. **This repository is public.** Keep out private messages, keys, account details, private test tools and internal notes.

## Read next

| File | When |
|---|---|
| [PROGRESS.md](PROGRESS.md) | Always. What's done, what's next, where the code is, how to test one scene |
| [CHANGELOG.md](CHANGELOG.md) | Before you change something that might have been tried already. Add an entry with every release |
| [SCREENPLAY.md](SCREENPLAY.md) | Always. Every line, choice and ending |
| [agents/orchestrator.md](agents/orchestrator.md) | You're running the work |
| [agents/story-rules.md](agents/story-rules.md) | Before you change anything the ghost does |

## The team

One orchestrator runs the work and is the only one who changes files. It can ask at most two helpers at a time. Helpers read or play, then report. They never edit.

| Helper | Its one job |
|---|---|
| [Cold reader](agents/cold-reader.md) | Reads the script like a player who knows nothing, and says where they got lost |
| [Dialogue editor](agents/dialogue-editor.md) | Finds every line no real person would say, and gives the words to use instead |
| [Plot-hole hunter](agents/plot-hole-hunter.md) | Tries to break the story |
| [Playtester](agents/playtester.md) | Plays the build, and says what's broken, confusing or not scary |

To run a helper, start a new chat or subagent and give it the brief from its file, word for word, with only the material that file allows. If your tool can't start helpers, open a separate empty chat for each one. Don't play the helper yourself in the same chat: you already know the answers.

## Keep the skills growing

Every agent file ends with a **Lessons** list. When a run teaches you something, add one line: the date, what happened, and what you changed in the brief because of it. Change the brief too, not only the list. Both tools read the same files, so the next one starts from where you stopped.
