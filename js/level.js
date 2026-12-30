// Shadow's level: how much it errs at each level, and how the level changes after a game.
// Used both by the game and by tools/tournament.cjs, which measures the real strength.
(function(root){
const clamp=(a,b,x)=>Math.max(a,Math.min(b,x));
// Shown level -> internal "strength" knob. The points come from the tournament: 200 levels apart = about 76% of the points.
const TAB=[[100,-500],[200,-80],[310,180],[420,330],[600,600],[845,900],[1060,1200],[1285,1600],[1400,2100]];
const interp=(T,v)=>{v=clamp(T[0][0],T[T.length-1][0],v);const i=Math.max(1,T.findIndex(p=>p[0]>=v)),[a,x]=T[i-1],[b,y]=T[i];return x+(y-x)*(v-a)/(b-a)};
const strength=L=>interp(TAB,L);
// pe: chance of a deliberate mistake; mx: biggest mistake allowed (in winning-chance points);
// tol: how far from the best move it may go when it plays well; mates: it may even walk into mate.
const errors=f=>({pe:f>1300?clamp(0,.02,.02*(2100-f)/800):clamp(.02,.7,.4-f/3400),mx:interp([[-500,80],[0,60],[300,47],[600,35],[1000,22],[1300,14],[2100,5]],f),tol:f>1300?clamp(.3,5.3,5.3-(f-1300)/200):clamp(5.3,18,14-f/150),mates:f<0});
// Plain Elo: Shadow plays at your level, so half a point is expected. It moves more at the start, then settles.
const update=(L,score,played,hints=0)=>{const K=played<5?160:played<15?80:32,weight=hints>2?0:hints?.5:1;return Math.round(clamp(MIN,MAX,L+K*weight*(score-.5)))};
const MIN=TAB[0][0],MAX=TAB[TAB.length-1][0];
const LV={strength,errors,update,MIN,MAX,TAB,START:400};
if(typeof module!=='undefined')module.exports=LV;else root.LV=LV;
})(this);
