# The design

## What it is for
Helping beginners stop making the same mistakes over and over. Generic puzzles train a bit of everything; here the main puzzles are the positions *you* got wrong.

**Who it is for:** beginners, young ones included, on a phone or a computer.

**It works if:** you open a link, you play right away without instructions, and after one game there is already something of your own to replay.

## What it must not become
- A site with accounts, leaderboards or ads.
- A place where a number judges you: the level is there to pick your opponent.
- A tool for experts: Lichess and others already do that.

## How it is built

| Option | Pros | Cons |
|---|---|---|
| **Installable web page** (chosen) | One codebase for phone and computer, free, updates itself | Not found in app stores |
| Native app for Android and iPhone | Listed in the stores | Yearly costs, reviews, two versions to maintain |
| Desktop program | Faster engine | No phone, which is where people play most |

It stays a plain page with no build step: anyone can read the code and try it. If it is ever needed, the same page can be packaged for the stores.

## The screens
1. **Today:** the mistake to replay on the left, Shadow on the right, puzzles below. On first launch, "Stalemate or mate?" takes the place of the mistake.
2. **Puzzles:** all the drills and the endgames.
3. **Openings:** 12 lessons.
4. **Progress:** level over time, attacks you miss, settings, data backup.

## Rules
- **A mistake leaves the list** only if you solve it without hints. Otherwise it goes to the back.
- **The level** changes only with full games, never with puzzles. With one or two hints or undos a game counts for half, with three or more it does not count.
- **Your data** stays on the device. A damaged file must never block the app: only what has the right shape is kept.
- **Offline** everything works, after the first visit.

## The level, checked

**How it was.** The level changed with the result and with move accuracy. Hundreds of games between programs, plus a simulation, showed three problems:
- it jumped around too much: about 45 points per game on average, even after many games;
- accuracy pushed it the wrong way: two players of equal strength could end up at 924 or at 798;
- above level 1300 Shadow hardly got any stronger, and below 300 it did not get weak enough for complete beginners.

**How it is now.**
- Only the result counts, with the plain Elo formula. Shadow plays at your level, so a draw changes nothing.
- Each of the first 5 games moves the level by 80 points, up to the fifteenth by 40, then by 16.
- Shadow's strength at each level comes from a tournament, not from a guess: 200 points more should mean about 76% of the points.
- The level goes from 100 to 1400. 600 is about as strong as Stockfish "Skill Level 0" under the same test conditions.

**The check**, with 200 new games (target: 76% of the points for the stronger side):

| Match | Won | Drawn | Lost | Points |
|---|---|---|---|---|
| 400 against 200 | 26 | 9 | 5 | 76% |
| 600 against 400 | 24 | 12 | 4 | 75% |
| 800 against 600 | 22 | 12 | 6 | 70% |
| 1000 against 800 | 23 | 12 | 5 | 73% |
| 1200 against 1000 | 27 | 8 | 5 | 78% |

With 40 games per match, the margin is still about 10 percentage points.

**Limits.**
- It is our own scale. It is not an official Elo and does not match Lichess, Chess.com or FIDE ratings.
- It was measured between programs, not against people. Against a person the strength may feel different.
- In the tests Shadow had 70 milliseconds per move, in the app about 700: at high levels it may be a bit stronger.

## How it is tested
- `node --test`: valid positions, correct solutions, legal openings, consistent level. It runs on GitHub at every change.
- `tools/tournament.cjs`: measures Shadow's strength again. Run it whenever the way it picks moves changes.

## What is next
See [IDEAS.md](IDEAS.md).
