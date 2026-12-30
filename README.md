<div align="center">

<img src="icons/icon.svg" width="88" alt="">

# Chess Gym

**Your mistakes become your puzzles.**

[**Play now**](https://duebranch.github.io/chess-gym/) · [Video](https://duebranch.github.io/chess-gym/docs/demo.mp4) · [Ideas](docs/IDEAS.md) · [Design](docs/DESIGN.md)

<img src="docs/demo.gif" width="760" alt="Demo: a mistake is replayed, Stalemate or mate is answered, Shadow gets checkmated, and the progress page is shown">

</div>

A free gym for chess beginners. You play against **Shadow**, an opponent that adapts to your level, and the positions you get wrong come back as puzzles. No ads, no sign-up, and it works offline too.

## What is inside

### Replay your mistakes
After every game, the app keeps the positions you got wrong. They come back until you find a good move.

<img src="docs/mistakes.gif" width="620" alt="A position that went wrong in a game is replayed with the right move">

### Play against Shadow
Every move you make gets a verdict and an explanation. If you go wrong you can undo, ask for a hint or see the arrow.

<img src="docs/game.gif" width="620" alt="The app points out a missed mate, the move is undone and checkmate is played">

### Stalemate or mate?
72 positions to stop throwing away won games: is it checkmate, is it stalemate, or is there still a move?

<img src="docs/stalemate.gif" width="260" alt="The Stalemate or mate drill on a phone">

### And also
- Mate in 1 and in 2, forks, free pieces, pieces in danger, where the king can go.
- 4 endgames to win against Shadow at full strength.
- 12 opening lessons that say why you play each move.
- Your progress, with a backup you can save and load.

## Install it as an app

Open [the page](https://duebranch.github.io/chess-gym/), then:

- **Android (Chrome):** menu ⋮, then "Install app" or "Add to Home screen".
- **iPhone (Safari):** Share, then "Add to Home Screen".
- **Computer (Chrome or Edge):** the install icon in the address bar.

## Shadow's level

Shadow plays at your level: win and it goes up, lose and it goes down. The level runs from 100 to 1400, and its strength was measured with hundreds of games between programs: 200 points more means about three points out of four.

It is this app's own scale, made to track your own progress. **It is not an official Elo** and does not match Lichess or Chess.com ratings. [How it was measured](docs/DESIGN.md#the-level-checked).

## Privacy

Games, mistakes and level stay in your browser. There is no server collecting them, and the engine runs on your device.

## For developers

HTML, CSS and JavaScript, with no build step. All you need is a small local server:

```sh
git clone https://github.com/duebranch/chess-gym.git
cd chess-gym
npx serve .
```

```sh
node --test                                  # checks positions, openings and level
node tools/make-stalemate.cjs                # rebuilds the "Stalemate or mate?" positions
node tools/tournament.cjs 40 8 120 L800-L600 # measures how strong Shadow is
```

| Path | What it contains |
|---|---|
| `js/app.js` | the game, move verdicts, puzzles and screens |
| `js/level.js` | how much Shadow errs and how the level changes |
| `js/puzzles.js`, `js/stalemate.js` | the puzzle positions |
| `vendor/` | Stockfish and chess.js |
| `tools/` | position generator and measuring tournament |

Found a bug or have an idea? [Open an issue](https://github.com/duebranch/chess-gym/issues). Translations are welcome.

## Licenses and credits

The project is released under the [GPL 3 or later](LICENSE).

- Engine: [Stockfish](https://github.com/niklasf/stockfish.js), JavaScript version by Niklas Fiekas (GPL 3).
- Rules: [chess.js](https://github.com/jhlywa/chess.js) by Jeff Hlywa (BSD).
- Pieces: [Colin M.L. Burnett](https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces) (CC BY-SA 3.0).
- Fonts: [Barlow](https://github.com/jpt/barlow) by Jeremy Tribby (OFL).

Created by [Ste2027](https://github.com/Ste2027) with the help of Claude (AI) for code, design and text.
