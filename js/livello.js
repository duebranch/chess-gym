// Il livello di Ombra: quanto sbaglia a ogni livello e come cambia il livello dopo una partita.
// Usato sia dal gioco sia da strumenti/torneo.cjs, che misura la forza vera.
(function(radice){
const lim=(a,b,x)=>Math.max(a,Math.min(b,x));
// Livello mostrato -> manopola interna "forza". I punti vengono dal torneo: 200 punti di livello = circa 76% di vittorie.
const TAB=[[100,-500],[200,-80],[310,180],[420,330],[600,600],[845,900],[1060,1200],[1285,1600],[1400,2100]];
const tra=(T,v)=>{v=lim(T[0][0],T[T.length-1][0],v);const i=Math.max(1,T.findIndex(p=>p[0]>=v)),[a,x]=T[i-1],[b,y]=T[i];return x+(y-x)*(v-a)/(b-a)};
const forza=L=>tra(TAB,L);
// pe: probabilità di sbagliare apposta; mx: errore più grande ammesso (in punti di probabilità di vittoria);
// tol: quanto può allontanarsi dalla mossa migliore quando gioca bene; matti: può anche farsi dare matto.
const errori=f=>({pe:f>1300?lim(0,.02,.02*(2100-f)/800):lim(.02,.7,.4-f/3400),mx:tra([[-500,80],[0,60],[300,47],[600,35],[1000,22],[1300,14],[2100,5]],f),tol:f>1300?lim(.3,5.3,5.3-(f-1300)/200):lim(5.3,18,14-f/150),matti:f<0});
// Elo normale: Ombra gioca al tuo livello, quindi ci si aspetta mezzo punto. All'inizio si sposta di più, poi si calma.
const nuovo=(L,punti,giocate,aiuti=0)=>{const K=giocate<5?160:giocate<15?80:32,peso=aiuti>2?0:aiuti?.5:1;return Math.round(lim(MIN,MAX,L+K*peso*(punti-.5)))};
const MIN=TAB[0][0],MAX=TAB[TAB.length-1][0];
const LV={forza,errori,nuovo,MIN,MAX,TAB,INIZIO:400};
if(typeof module!=='undefined')module.exports=LV;else radice.LV=LV;
})(this);
