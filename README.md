<div align="center">

<img src="icone/icona.svg" width="88" alt="">

# Palestra di scacchi

**I tuoi errori diventano i tuoi esercizi.**

[**Gioca adesso**](https://duebranch.github.io/palestra-scacchi/) · [Video](https://duebranch.github.io/palestra-scacchi/docs/demo.mp4) · [Idee](docs/IDEE.md) · [English](#in-english)

<img src="docs/demo.gif" width="760" alt="Dimostrazione: si rifà un errore, si risponde a Stallo o matto, si dà matto a Ombra e si guardano i progressi">

</div>

Una palestra gratuita per chi comincia. Giochi contro **Ombra**, un avversario che si adatta al tuo livello, e le posizioni che sbagli tornano come esercizi. Niente pubblicità, niente iscrizione, e funziona anche senza internet.

## Cosa c'è dentro

### Rifai i tuoi errori
Dopo ogni partita, l'app mette da parte le posizioni che hai sbagliato. Te le rimette davanti finché non trovi una mossa buona.

<img src="docs/errori.gif" width="620" alt="Una posizione sbagliata in partita viene rifatta con la mossa giusta">

### Gioca contro Ombra
Ogni tua mossa riceve un giudizio e una spiegazione. Se sbagli puoi annullare, chiedere un aiuto o vedere la freccia.

<img src="docs/partita.gif" width="620" alt="L'app segnala un matto mancato, si annulla la mossa e si dà scacco matto">

### Stallo o matto?
72 posizioni per non buttare via le partite già vinte: è scacco matto, è stallo, o può ancora muovere?

<img src="docs/stallo.gif" width="260" alt="L'esercizio Stallo o matto sul telefono">

### E poi
- Matto in 1 e in 2, forchette, pezzi gratis, pezzi in pericolo, dove può andare il re.
- 4 finali da vincere contro Ombra al massimo della forza.
- 12 lezioni di apertura, col perché di ogni mossa.
- I tuoi progressi, con una copia dei dati da salvare e ricaricare.

## Installarla come app

Apri [la pagina](https://duebranch.github.io/palestra-scacchi/), poi:

- **Android (Chrome):** menu ⋮, poi "Installa app" o "Aggiungi a schermata Home".
- **iPhone (Safari):** Condividi, poi "Aggiungi alla schermata Home".
- **PC (Chrome o Edge):** l'icona di installazione nella barra dell'indirizzo.

## Il livello di Ombra

Ombra gioca al tuo livello: se vinci sale, se perdi scende. Il livello va da 100 a 1400, e ogni gradino è stato misurato con centinaia di partite tra programmi: 200 punti in più vogliono dire circa tre punti su quattro.

È una scala di questa app, utile per confrontarti con te stesso. **Non è un Elo ufficiale** e non corrisponde ai punti di Lichess o Chess.com. [Come è stato misurato](docs/PROGETTO.md#il-livello-controllato).

## Privacy

Partite, errori e livello restano nel tuo browser. Non c'è un server che li raccoglie, e il motore gira sul tuo dispositivo.

## Per chi programma

HTML, CSS e JavaScript, senza passaggi di compilazione. Serve solo un piccolo server locale:

```sh
git clone https://github.com/duebranch/palestra-scacchi.git
cd palestra-scacchi
npx serve .
```

```sh
node --test                              # controlla posizioni, aperture e livello
node strumenti/genera-stallo.cjs         # ricrea le posizioni di "Stallo o matto?"
node strumenti/torneo.cjs 40 8 120 L800-L600   # misura la forza di Ombra
```

| Cartella | Cosa contiene |
|---|---|
| `js/app.js` | gioco, giudizio sulle mosse, esercizi e schermate |
| `js/livello.js` | quanto sbaglia Ombra e come cambia il livello |
| `js/problemi.js`, `js/stallo.js` | le posizioni degli esercizi |
| `vendor/` | Stockfish e chess.js |
| `strumenti/` | generatore di posizioni e torneo di misura |

Hai trovato un errore o hai un'idea? [Apri una segnalazione](https://github.com/duebranch/palestra-scacchi/issues).

## In English

A free chess gym for beginners, in Italian for now. You play **Ombra** ("shadow"), a bot that adapts to your level, and the positions you get wrong come back as exercises. It includes a "stalemate or checkmate?" drill, mates in 1 and 2, forks, endgames and openings. No ads, no account, no server: everything runs and stays in your browser, and it works offline. Translations are welcome.

## Licenze e ringraziamenti

Il progetto è distribuito con licenza [GPL 3 o successiva](LICENSE).

- Motore: [Stockfish](https://github.com/niklasf/stockfish.js), versione JavaScript di Niklas Fiekas (GPL 3).
- Regole: [chess.js](https://github.com/jhlywa/chess.js) di Jeff Hlywa (BSD).
- Pezzi: [Colin M.L. Burnett](https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces) (CC BY-SA 3.0).
- Caratteri: [Barlow](https://github.com/jpt/barlow) di Jeremy Tribby (OFL).

Creato da [Ste2027](https://github.com/Ste2027) con l'aiuto di Claude (IA) per codice, grafica e testi.
