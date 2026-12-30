# Il progetto

## A cosa serve
Aiutare chi comincia a smettere di fare sempre gli stessi errori. Gli esercizi generici allenano un po' tutto; qui gli esercizi principali sono le posizioni che *tu* hai sbagliato.

**Per chi:** principianti, anche giovani, sul telefono o sul PC.

**Riuscito vuol dire:** si apre un link, si gioca subito senza spiegazioni, e dopo una partita c'è già qualcosa di proprio da rifare.

## Cosa non deve diventare
- Un sito con account, classifiche o pubblicità.
- Un posto dove un numero ti giudica: il livello serve a scegliere l'avversario.
- Un programma per esperti: per quello esistono già Lichess e altri.

## Come è fatto

| Strada | Pro | Contro |
|---|---|---|
| **Pagina web installabile** (scelta) | Un solo codice per telefono e PC, gratis, si aggiorna da sola | Non si trova nei negozi di app |
| App vera per Android e iPhone | Sta nei negozi | Costi annuali, controlli, due versioni da seguire |
| Programma per PC | Motore più veloce | Niente telefono, che è dove si gioca di più |

Resta una pagina semplice, senza compilazione: chiunque può leggere il codice e provarlo. Se un giorno servirà, la stessa pagina si può impacchettare per i negozi.

## Le schermate
1. **Oggi:** a sinistra l'errore da rifare, a destra Ombra, sotto gli esercizi. Al primo avvio, al posto dell'errore c'è "Stallo o matto?".
2. **Esercizi:** tutti gli allenamenti e i finali.
3. **Aperture:** 12 lezioni.
4. **Progressi:** livello nel tempo, attacchi che sfuggono, impostazioni, copia dei dati.

## Regole
- **Un errore si toglie dalla lista** solo se lo risolvi senza indizi. Altrimenti torna in fondo.
- **Il livello** cambia solo con le partite intere, mai con gli esercizi. Con uno o due aiuti la partita vale metà, con tre o più non vale.
- **I dati** restano sul dispositivo. Un file rovinato non deve mai bloccare l'app: si tiene solo quello che ha la forma giusta.
- **Senza internet** funziona tutto, dopo la prima apertura.

## Il livello, controllato

**Com'era prima.** Il livello cambiava in base al risultato e alla precisione delle mosse. Con centinaia di partite tra programmi e una simulazione sono usciti tre problemi:
- ballava troppo: in media circa 45 punti a partita, anche dopo tante partite;
- la precisione lo spostava dalla parte sbagliata: a parità di forza, due giocatori potevano finire a 924 o a 798;
- sopra il livello 1300 Ombra quasi non migliorava, e sotto il 300 non scendeva abbastanza per chi è proprio all'inizio.

**Com'è adesso.**
- Conta solo il risultato della partita, con la formula Elo normale. Ombra gioca al tuo livello, quindi una patta lascia tutto com'è.
- Le prime 5 partite spostano di 80 punti, fino alla quindicesima di 40, poi di 16.
- La forza di Ombra a ogni livello viene da un torneo, non da una stima a occhio: 200 punti in più dovrebbero voler dire circa il 76% dei punti.
- Il livello va da 100 a 1400. 600 corrisponde a Stockfish "Skill Level 0" con le stesse regole di prova.

**La verifica**, con 200 partite nuove (obiettivo: 76% dei punti al più forte):

| Sfida | Vinte | Pari | Perse | Punti |
|---|---|---|---|---|
| 400 contro 200 | 26 | 9 | 5 | 76% |
| 600 contro 400 | 24 | 12 | 4 | 75% |
| 800 contro 600 | 22 | 12 | 6 | 70% |
| 1000 contro 800 | 23 | 12 | 5 | 73% |
| 1200 contro 1000 | 27 | 8 | 5 | 78% |

Con 40 partite per sfida resta un margine di circa 10 punti percentuali.

**Limiti.**
- È una scala nostra. Non è un Elo ufficiale e non corrisponde ai punti di Lichess, Chess.com o FIDE.
- È misurata tra programmi, non contro persone. Contro una persona la forza può sembrare diversa.
- Nelle prove Ombra pensava 70 millesimi di secondo a mossa, nell'app circa 700: ai livelli alti può essere un po' più forte.

## Come si controlla
- `node --test`: posizioni valide, soluzioni giuste, aperture legali, livello coerente. Gira a ogni modifica su GitHub.
- `strumenti/torneo.cjs`: rimisura la forza di Ombra. Da rifare quando cambia il modo in cui sceglie le mosse.

## Dopo
Vedi [IDEE.md](IDEE.md).
