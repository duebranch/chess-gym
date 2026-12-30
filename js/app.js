// Chess Gym. License: GPL-3.0-or-later.
{
const $=i=>document.getElementById(i),V={p:1,n:3,b:3,r:5,q:9,k:100},KEY='chess-gym-v1',RND=Math.random;
const NM={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};
const art=t=>'the '+NM[t],Art=t=>'The '+NM[t];
const CL={sigma:['IQ in scientific notation','Σ','#5a3b96'],flower:['Divine chess','','#e27fa8'],crown:['Best move possible','♛','#14796d'],brilliant:['Brilliant','!!','#1fb0a0'],great:['Great','!','#4a8fd4'],book:['Book','','#b07a45'],best:['Best','','#76b032'],exc:['Excellent','','#76b032'],good:['Good','','#8dae72'],inacc:['Inaccuracy','?!','#e2b11c'],mist:['Mistake','?','#e08a2c'],miss:['Missed chance','✕','#e0604f'],blun:['Blunder','??','#d43a2c'],skull:['Worst move possible','☠','#a86bdc'],brain:['Negative IQ','−','#7a45b5']};
const MEME=['sigma','flower','crown','skull','brain'],BAD=c=>['inacc','mist','miss','blun','skull','brain'].includes(c);
const IC={best:'<path d="M12 4.800l2.200 4.700 5.100.6-3.800 3.500 1 5.100L12 16.200l-4.500 2.500 1-5.100-3.800-3.500 5.100-.6Z"/>',exc:'<path d="M5.800 11h2.700v7H5.800zM9.500 11l2.700-5.500c1.500 0 2.200 1 1.900 2.300L13.800 10h3.800c1 0 1.600.8 1.400 1.700l-1.200 5c-.2.800-.8 1.300-1.600 1.300H9.500Z"/>',good:'<path d="M7 12.500l3.300 3.300L17 8.800" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',miss:'<path d="M8.300 8.300l7.400 7.400M15.700 8.300l-7.400 7.400" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>',book:'<path d="M11.400 8.200C9.800 7.100 7.600 6.900 5.500 7.200v9.300c2.100-.3 4.300-.1 5.900 1zM12.600 8.200c1.600-1.100 3.800-1.300 5.900-1v9.300c-2.100-.3-4.300-.1-5.900 1z"/>',crown:'<path d="M6.300 16.800L5 8.300l4 3.200 3-5.300 3 5.300 4-3.200-1.300 8.500z"/>',skull:'<path d="M12 5.300c-3.800 0-6.400 2.500-6.400 5.900 0 2 1 3.500 2.600 4.300v3h7.600v-3c1.600-.8 2.600-2.300 2.600-4.300 0-3.400-2.600-5.900-6.400-5.900Z"/><g fill="#a86bdc"><circle cx="9.500" cy="11.500" r="1.700"/><circle cx="14.500" cy="11.500" r="1.700"/><path d="M11.500 15.500h1v3h-1z"/></g>',brain:'<circle cx="9" cy="9.300" r="3"/><circle cx="15" cy="9.300" r="3"/><circle cx="7.900" cy="13" r="2.900"/><circle cx="16.100" cy="13" r="2.900"/><circle cx="10" cy="15.500" r="2.700"/><circle cx="14" cy="15.500" r="2.700"/><path d="M12 6.500v12M8 10.500c1.200 0 1.800.7 1.800 1.700M16 10.500c-1.200 0-1.800.7-1.800 1.700M8.500 15.500l1.500-.8M15.500 15.500l-1.500-.8" fill="none" stroke="#7a45b5" stroke-width="1.200" stroke-linecap="round"/>',flower:'<circle cx="12" cy="7.800" r="2.900"/><circle cx="16" cy="10.700" r="2.900"/><circle cx="14.500" cy="15.400" r="2.900"/><circle cx="9.500" cy="15.400" r="2.900"/><circle cx="8" cy="10.700" r="2.900"/><circle cx="12" cy="12" r="2" fill="#e27fa8"/>',exit:'<path d="M12.500 7h5v10h-5M13.500 12H6.500M9 9.300L6.300 12 9 14.700" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'};
const TX={sigma:'Σ',brilliant:'!!',great:'!',inacc:'?!',mist:'?',blun:'??',half:'½',mate:'#'},CO={win:'#76b032',exit:'#dc2f2f',mate:'#dc2f2f',half:'#8a8f8b'};
const ico=(k,b)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="${CO[k]||CL[k][2]}"/><g fill="#fff">${TX[k]?`<text x="12" y="17.300" text-anchor="middle" font-family="Barlow,sans-serif" font-weight="800" font-size="15.500">${TX[k]}</text>`:IC[k=='win'?'crown':k]}</g></svg>`;
const BOOK=['e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6','e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O O-O','e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7','e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6','e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4','e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6','e4 e5 Nc3 Nf6 Bc4 Nc6 d3','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3','e4 c5 Nf3 Nc6 Bb5 g6','e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7','e4 e6 d4 d5 exd5 exd5 Nf3 Nf6','e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6','e4 c6 Nf3 d5 exd5 cxd5 d4 Nf6','e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6','e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7','d4 d5 c4 e6 Nc3 Nf6 Nf3 Be7 Bg5 O-O','d4 d5 c4 c6 Nf3 Nf6 Nc3','d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6','d4 d5 Bf4 Nf6 e3 e6 Nf3 c5','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O','d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7','d4 Nf6 Nf3 d5 c4 e6','c4 e5 Nc3 Nf6 Nf3 Nc6','Nf3 d5 d4 Nf6 c4 e6','Nf3 d5 g3 Nf6 Bg2 e6 O-O'];
const inBook=h=>{const s=h.join(' ');return BOOK.some(b=>b==s||b.startsWith(s+' '))};

const W0=()=>({v:2,R:LV.START,hist:[],g:0,w:0,d:0,l:0,by:{p:0,n:0,b:0,r:0,q:0,k:0},free:0,mate:0,stale:0,castle:[],mem:{},acc:[],moves:0,n:0,ex:{},err:[]});
// Checks saved or imported data and keeps only what has the right shape
function clean(d){if(!d||typeof d!='object')return{};const N=(x,z=0)=>Number.isFinite(+x)?+x:z,o={},U=/^[a-h][1-8][a-h][1-8][qrbn]?$/,F=f=>{try{return typeof f=='string'&&f.length<100&&new Chess().validate_fen(f).valid}catch{return false}};
o.R=Math.max(LV.MIN,Math.min(LV.MAX,N(d.R,LV.START)));for(const k of['g','w','d','l','free','mate','stale','moves','n'])o[k]=Math.max(0,Math.round(N(d[k])));
o.by={};for(const k of'pnbrqk')o.by[k]=Math.max(0,N(d.by?.[k]));const A=x=>(Array.isArray(x)?x:[]).map(y=>N(y));o.castle=A(d.castle).slice(-10);o.acc=A(d.acc).slice(-30);o.hist=A(d.hist).slice(-200);
o.err=(Array.isArray(d.err)?d.err:[]).filter(x=>x&&F(x.f)&&U.test(x.b)).map(x=>({f:x.f,b:x.b,...(U.test(x.u)?{u:x.u}:{})})).slice(-40);
o.mem={};for(const[k,m]of Object.entries(d.mem||{}).slice(-400)){if(typeof m!='object'||!m||k.length>100)continue;const y={};for(const[u,v]of Object.entries(m))if(U.test(u))y[u]={e:N(v?.e),o:N(v?.o)};o.mem[k]=y}
o.ex={};for(const[k,e]of Object.entries(d.ex||{})){if(k=='fin'||k=='open'){o.ex[k]={};for(const i in e)if(/^\d+$/.test(i)&&e[i])o.ex[k][i]=1}else if(PZ[k]){const M=PZ[k].length;o.ex[k]={i:Math.min(M,Math.max(0,Math.round(N(e.i)))),ok:N(e.ok),n:N(e.n),s:N(e.s),ko:A(e.ko).filter(i=>Number.isInteger(i)&&i>=0&&i<M)}}}return o}
let P=W0(),O={e:1,j:1,s:1,m:1};
const loc=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(KEY+k)||'null');localStorage.setItem(KEY+k,JSON.stringify(v))}catch{return null}};
P={...P,...clean(loc('p'))};O={...O,...(loc('o')||{})};
function saveP(){P.n=(P.n||0)+1;loc('p',P)}

let eng,cur=null,qe=[],ready=false,dead=false;
function boot(){try{eng=new Worker('vendor/stockfish.js')}catch{dead=true;return}
eng.onerror=()=>{dead=true;say('The engine did not start','Reload the page. If it happens again, please open an issue on GitHub.');qe=[];cur=null};
eng.onmessage=e=>{const l=String(e.data);if(l=='uciok'){eng.postMessage('setoption name Hash value 32');eng.postMessage('isready')}
else if(l=='readyok'){ready=true;pump()}
else if(cur&&l.startsWith('info')&&l.includes(' pv ')&&!/bound/.test(l)){const g=r=>(l.match(r)||[])[1],i=+(g(/multipv (\d+)/)||1)-1,m=g(/score mate (-?\d+)/),c=g(/score cp (-?\d+)/);
cur.L[i]={uci:l.split(' pv ')[1].split(' ')[0],pv:l.split(' pv ')[1].split(' ').slice(0,6),mate:m?+m:0,cp:m?(m>0?10000-10*m:-10000-10*m):+c,d:+g(/ depth (\d+)/)}}
else if(cur&&l.startsWith('bestmove')){const c=cur;cur=null;c.ok(c.L.filter(Boolean));pump()}};
eng.postMessage('uci')}
function pump(){if(!ready||cur||!qe.length)return;cur=qe.shift();cur.L=[];eng.postMessage('setoption name MultiPV value '+cur.n);eng.postMessage('position fen '+cur.fen);eng.postMessage('go '+(cur.d?'depth '+cur.d+' ':'')+'movetime '+cur.ms)}
const think=(fen,n,ms,d)=>new Promise(ok=>{qe.push({fen,n,ms,d,ok});pump()});
const win=x=>x.mate?(x.mate>0?100:0):50+50*(2/(1+Math.exp(-.00368208*x.cp))-1);

const mk=f=>f?new Chess(f):new Chess();
function see(g,sq,dep=0){if(dep>6)return 0;const m=g.moves({verbose:true}).filter(m=>m.to==sq&&m.captured).sort((a,b)=>V[a.piece]-V[b.piece])[0];if(!m)return 0;g.move({from:m.from,to:m.to,promotion:'q'});const r=V[m.captured]-see(g,sq,dep+1);g.undo();return Math.max(0,r)}
function hangs(fen){const g=mk(fen),o={},r=[];for(const m of g.moves({verbose:true}).filter(m=>m.captured))if(!o[m.to]||V[m.piece]<V[o[m.to].piece])o[m.to]=m;
for(const s in o){const v=see(g,s);if(v>=1)r.push({sq:s,v,p:o[s].captured,by:o[s].piece,from:o[s].from})}return r.sort((a,b)=>b.v-a.v)}
const swap=f=>{const a=f.split(' ');a[1]=a[1]=='w'?'b':'w';a[3]='-';return a.join(' ')};
const key=f=>f.split(' ').slice(0,4).join(' ');

let G,me='w',H=[],view=0,A=null,busy=false,over='',sel=null,drag=null,help=0,practice=false,ar=[],thr=[],gid=0,sq={},cheat=0,EX=null,FIN=null,MK={a:[],s:[]},pen=false,tmp=null,gre=[],redS=[];
let lost=[];const halt=()=>{qe=[];if(cur)eng.postMessage('stop')};
const fenAt=i=>i<=0?(H.f0||mk().fen()):H[i-1].fen,live=()=>view==H.length;
function say(t,b,c){const m=$('ms');m.textContent='';if(c){const i=document.createElement('span');i.className='ic';i.innerHTML=ico(c);m.append(i)}else m.append(document.createElement('span'));
const h=document.createElement('b'),p=document.createElement('p');h.textContent=t;p.textContent=b||'';m.append(h,p)}
const pc=(c,t)=>`<svg viewBox="0 0 45 45"><use href="#p${c}${t}"/></svg>`;
const xy=(s,o=me)=>{const x=s.charCodeAt(0)-97,y=8-s[1];return o=='w'?[x,y]:[7-x,7-y]};
function draw(an){const g=mk(fenAt(view)),h=H[view-1],b=$('bd');b.textContent='';sq={};
for(let y=0;y<8;y++)for(let x=0;x<8;x++){const s=me=='w'?'abcdefgh'[x]+(8-y):'abcdefgh'[7-x]+(y+1),d=document.createElement('div'),p=g.get(s);d.className='q'+((x+y)%2?' d':'');d.dataset.s=s;d.style.cssText=`left:${x*12.5}%;top:${y*12.5}%`;
if(!x)d.insertAdjacentHTML('beforeend',`<small class="r">${s[1]}</small>`);if(y==7)d.insertAdjacentHTML('beforeend',`<small class="f">${s[0]}</small>`);
if(p){d.insertAdjacentHTML('beforeend',pc(p.color,p.type));if(p.type=='k'&&p.color==g.turn()&&g.in_check()&&!(EX?.k=='stalemate'&&EX.st=='play'))d.classList.add('chk')}
b.append(d);sq[s]=d}
if(h){sq[h.uci.slice(0,2)].classList.add('lm');const t=sq[h.uci.slice(2,4)];t.classList.add('lm');if(h.cls&&O.j)for(const s of[h.uci.slice(0,2),h.uci.slice(2,4)])sq[s].style.setProperty('--c',CL[h.cls][2]);
if(h.cls&&O.j){badge(h.uci.slice(2,4),h.cls)}
if(an&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const[a,c]=xy(h.uci.slice(0,2)),[d,e]=xy(h.uci.slice(2,4)),u=b.clientWidth/8;t.style.zIndex=8;t.querySelector('svg')?.animate([{transform:`translate(${(a-d)*u}px,${(c-e)*u}px)`},{transform:'none'}],{duration:180,easing:'ease-out'})}}
if(over&&view==H.length&&H.res)g.board().flat().forEach((p,i)=>{if(p?.type=='k')badge('abcdefgh'[i%8]+(8-(i>>3)),H.res.w==null?'half':p.color==H.res.w?'win':H.res.end=='res'?'exit':'mate')});
thr.forEach(s=>sq[s].classList.add('thr'));gre.forEach(s=>sq[s].classList.add('gre'));redS.concat(MK.s).forEach(s=>sq[s].classList.add('red'));EX?.set?.forEach(s=>sq[s].classList.add('pik'));
if(sel){sq[sel].classList.add('sel');g.moves({square:sel,verbose:true}).forEach(m=>{sq[m.to].classList.add('dot');if(m.captured)sq[m.to].classList.add('cp')})}
arrows();caps(g);bar()}
function badge(s,k){const i=document.createElement('span');i.className='bdg';i.innerHTML=ico(k);const[x,y]=xy(s);if(x==7)i.style.right='0';if(y==0)i.style.top='0';sq[s].append(i);sq[s].style.zIndex=7}
const AC={g:'#3f9e3a',r:'#d8372a',o:'#ffaa00',b:'#3f9bdc'};
function arrows(){$('ar')?.remove();const L=[...ar,...MK.a.map(a=>[a,'o']),...(tmp?[[tmp,'o']]:[])];if(!L.length)return;
$('bd').insertAdjacentHTML('beforeend','<svg id="ar" viewBox="0 0 8 8">'+arrowSvg(L,me)+'</svg>')}
const arrowSvg=(L,o)=>L.map(([m,c])=>{const[a,e]=xy(m.slice(0,2),o),[p,q]=xy(m.slice(2,4),o),k=Math.hypot(p-a,q-e),A=Math.atan2(q-e,p-a)*180/Math.PI;return`<path transform="translate(${a+.5} ${e+.5}) rotate(${A})" d="M.32-.1H${k-.38}V-.26L${k} 0L${k-.38} .26V.1H.32Z" fill="${AC[c]}" opacity=".85"/>`}).join('');
// static board for the home screen
function mini(f,L=[],seg=[]){const g=mk(f),o=g.turn();let h='';for(let y=0;y<8;y++)for(let x=0;x<8;x++){const s=o=='w'?'abcdefgh'[x]+(8-y):'abcdefgh'[7-x]+(y+1),p=g.get(s);h+=`<i class="${(x+y)%2?'d':''}${seg.includes(s)?' k':''}">${p?pc(p.color,p.type):''}</i>`}return`<div class="mini" aria-hidden="true">${h}<svg viewBox="0 0 8 8">${arrowSvg(L,o)}</svg></div>`}
function caps(g){if(EX){$('c0').textContent=$('c1').textContent='';return}const n={w:{p:8,n:2,b:2,r:2,q:1},b:{p:8,n:2,b:2,r:2,q:1}},v={w:0,b:0};g.board().flat().forEach(p=>{if(p&&p.type!='k'){n[p.color][p.type]--;v[p.color]+=V[p.type]}});
const opp=me=='w'?'b':'w',f=(id,c,df)=>{$(id).innerHTML='pnbrq'.split('').map(t=>pc(c,t).repeat(Math.max(0,n[c][t]))).join('')+(df>0?`<b>+${df}</b>`:'')};f('c0',me,v[opp]-v[me]);f('c1',opp,v[me]-v[opp])}
function bar(){const e=$('ev'),h=[...H.slice(0,view)].reverse().find(x=>x.w!=null),w=h?h.w:50;e.style.visibility=O.e&&!EX?'':'hidden';const b=$('evb');b.style.height=(me=='w'?w:100-w)+'%';b.style.bottom='0';b.style.top='auto';b.style.background=me=='w'?'#f5f3e8':'#3b3b3b';e.style.background=me=='w'?'#3b3b3b':'#f5f3e8'}
function list(){const m=$('mv');m.textContent='';H.forEach((h,i)=>{const w=fenAt(i).split(' ')[1]=='w';if(w||!i){const s=document.createElement('span');s.textContent=fenAt(i).split(' ')[5]+(w?'.':'…');m.append(s)}
const b=document.createElement('button');b.textContent=h.san+(h.cls&&O.j&&!['book','best','exc','good'].includes(h.cls)?' '+CL[h.cls][1]:'');if(h.cls&&O.j)b.style.color=BAD(h.cls)?{inacc:'#7d5f00',mist:'#a04f06',skull:'#6b3fa3',brain:'#6b3fa3'}[h.cls]||'#b3261e':{brilliant:'#0b7166',great:'#1f5f9e',sigma:'#5a3b96',flower:'#a0356a',crown:'#0b7166'}[h.cls]||'';b.setAttribute('aria-current',i+1==view);b.onclick=()=>go(i+1);m.append(b);if(i+1==view)requestAnimationFrame(()=>m.scrollLeft=b.offsetLeft-m.offsetLeft-m.clientWidth/2)})}
function go(i){view=Math.max(0,Math.min(H.length,i));wipe();const h=H[view-1];if(h?.cls&&O.j){say(h.san+': '+CL[h.cls][0],h.txt,h.cls);if(h.best&&h.best!=h.uci&&BAD(h.cls)){ar=[[h.best,'g']];view--;draw();view++;list();$('ms').querySelector('p').append(' The green arrow starts from the position before your move.');return}}draw();list()}
let ac;function snd(k){if(!O.s)return;try{ac=ac||new AudioContext();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime({m:330,c:210,x:620,e:440}[k],t);o.frequency.exponentialRampToValueAtTime({m:200,c:110,x:520,e:660}[k],t+.09);g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.13);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.14)}catch{}}
const res=g=>g.in_checkmate()?'mate':g.in_stalemate()?'stale':g.insufficient_material()?'mat':g.in_threefold_repetition()?'rep':g.in_draw()?'50':'';
const wipe=()=>{sel=null;thr=[];ar=[];gre=[];redS=[];MK={a:[],s:[]};tmp=null};
const status=t=>{$('st').textContent=t};
const keep=v=>{loc('g',v)};
function store(){if(!practice&&!EX)keep(over?null:{at:Date.now(),lost,me,h:H.map(h=>({uci:h.uci,san:h.san,fen:h.fen,cls:h.cls,txt:h.txt,best:h.best,w:h.w,loss:h.loss})),cheat})}

function classify(A,uci,B,pre,g,mv){const best=A[0],e=A.find(x=>x.uci==uci),end=res(g),wb=win(best);
let wa=end=='mate'?100:end?50:100-win(B[0]);if(!end&&e)wa=(wa+win(e))/2;if(uci==best.uci&&!end)wa=Math.max(wa,wb);
let loss=Math.max(0,wb-wa),cls,cp=end?(end=='mate'?10000:0):-B[0].cp;
const hs=end?[]:hangs(g.fen()),big=hs[0],got=mv.captured?V[mv.captured]:0,sac=big&&big.p!='p'&&big.v-got>=2,last=H[H.length-1],re=last&&mv.captured&&last.uci.slice(2,4)==mv.to;
if(end=='mate')cls='best',loss=0;
else if(best.mate==1)cls='miss',loss=Math.max(loss,12);
else if(end)cls=loss>=20?'blun':loss>=10?'mist':'good';
else if(loss<=2&&sac&&wb<97&&wa>=50&&A.length>1)cls='brilliant';
else if(uci==best.uci&&A[1]&&wb-win(A[1])>=14&&!re&&wa>=30)cls='great';
else if(loss<=3&&inBook([...H.map(h=>h.san),mv.san])&&!H.f0)cls='book';
else if(uci==best.uci||loss<.4)cls='best';else if(loss<2)cls='exc';else if(loss<5)cls='good';else if(loss<10)cls='inacc';
else if(H.oppGift&&wa>=40)cls='miss';else if(loss<20)cls='mist';else cls='blun';
if('best exc good'.includes(cls)&&uci!=best.uci&&best.cp-cp>=500&&Math.abs(best.cp)<9000&&!end)cls='inacc',loss=Math.max(loss,5);
const bad=BAD(cls),bm=mk(pre).move({from:best.uci.slice(0,2),to:best.uci.slice(2,4),promotion:best.uci[4]||'q'}),to=()=>`${NM[bm.piece]} to ${bm.to}`;let txt,tag=null,red=null;
if(end=='mate')txt='Checkmate!';
else if(end=='stale')txt='Stalemate: my king had no moves left and was not in check. Draw.',tag='stale';
else if(end)txt='That makes it a draw.';
else if(bad){const r=B[0],rm=mk(g.fen()).move({from:r.uci.slice(0,2),to:r.uci.slice(2,4),promotion:r.uci[4]||'q'}),hit=hs.find(h=>h.sq==rm.to&&h.v>=2);
if(best.mate>0&&best.mate<=3)txt=best.mate==1?`There was checkmate: ${to()}.`:`You had mate in ${best.mate}, starting with ${to()}.`,tag='mate';
else if(r.mate>0&&r.mate<=4)txt=`Now I can mate you in ${r.mate}. Better: ${to()}.`,tag='k',red=r.uci;
else if(hit)txt=`Now I can take your ${NM[hit.p]} on ${hit.sq} with my ${NM[rm.piece]}. Better: ${to()}.`,tag=rm.piece,red=r.uci;
else if(bm.captured&&see(mk(pre),bm.to)>=2)txt=`You could take my ${NM[bm.captured]} on ${bm.to} with your ${NM[bm.piece]}.`,tag='free';
else txt=`Better: ${to()}.`}
else txt=cls=='brilliant'?`You leave ${art(big.p)} hanging, but if I take it you are still fine. A real sacrifice!`:cls=='great'?'It was the only really good move, and you found it.':cls=='book'?'A well-known opening move.':/O-O/.test(mv.san)?'King safe and rook in play.':got>=3&&see(mk(pre),mv.to)>=2?`${Art(mv.captured)} was there for the taking, and you saw it.`:cls=='best'?'I would have played the same.':cls=='exc'?'Almost perfect.':`That works. Slightly better: ${to()}.`;
if(O.m){const r=B[0],q=bad&&red&&hs.find(h=>h.sq==red.slice(2,4));
if(end=='mate')cls='crown';else if(cls=='brilliant'&&r.mate<0)cls='flower',txt=`You sacrifice ${art(big.p)} and then it is forced mate. Beautiful.`;else if(cls=='brilliant'&&big.p=='q')cls='sigma',txt='You sacrificed your queen, and it even works!';
else if((cls=='blun'&&r&&r.mate==1)||(end=='stale'&&wb>=80))cls='skull';else if(cls=='blun'&&q&&q.p=='q'&&got<3)cls='brain'}
return{cls,loss,txt,tag,red,best:best.uci,wa}}

const weak=()=>{const t=Object.entries(P.by).filter(x=>x[0]!='k').sort((a,b)=>b[1]-a[1])[0];return t&&t[1]>=2?t[0]:null};
async function pick(B,fen,id){if(FIN)return{uci:B[0].uci};const wb=win(B[0]),g=mk(fen),E=LV.errors(LV.strength(P.R)),mem=P.mem[key(fen)],kn=weak();
if(mem&&!practice&&RND()<.65){const c=Object.entries(mem).filter(([u,m])=>m.e>m.o&&g.moves({verbose:true}).some(x=>x.from+x.to==u.slice(0,2)+u.slice(2,4))).sort((a,b)=>b[1].e-a[1].e)[0];
if(c){const x=B.find(y=>y.uci==c[0]);if(!x||wb-win(x)<25)return{uci:c[0],mem:1}}}
let pe=E.pe;if(wb>75)pe+=.18;if(wb<25)pe*=.35;if(H.length<6)pe*=.3;
if(RND()<pe){const L=await think(fen,Math.min(40,g.moves().length),450);if(id!=gid)return null;const c=L.filter(x=>{const l=wb-win(x);return l>=5&&l<=E.mx&&(E.mates||!(x.mate<0&&x.mate>=-2))});
if(c.length){const w=c.map(x=>P.free>=3&&(()=>{g.move({from:x.uci.slice(0,2),to:x.uci.slice(2,4),promotion:'q'});const h=hangs(g.fen())[0];g.undo();return h&&h.v>=2})()?2.5:1);return{uci:roll(c,w).uci}}}
const tol=E.tol,c=B.filter(x=>wb-win(x)<=tol),w=c.map(x=>{let k=Math.exp(-(wb-win(x))/tol*1.6);if(kn){const m=g.move({from:x.uci.slice(0,2),to:x.uci.slice(2,4),promotion:'q'});if(m){if(m.piece==kn&&!g.in_check()&&hangs(swap(g.fen())).some(h=>h.from==m.to&&h.v>=2))k*=3;g.undo()}}return k});
return{uci:roll(c,w).uci}}
const roll=(c,w)=>{let s=w.reduce((a,b)=>a+b,0)*RND();for(let i=0;i<c.length;i++)if((s-=w[i])<=0)return c[i];return c[0]};

// Before calling a move bad, look again down to depth 13 (2.5 seconds at most each time): the first look is short and, on a slow device, it is sometimes wrong.
async function judge(L,uci,B,pre,mv){const cl=(L,B)=>{const h=H.pop(),r=classify(L,uci,B,pre,G,mv);H.push(h);return r},r=cl(L,B),id=gid,f=G.fen();
if(!BAD(r.cls)||res(G)||L[0].mate||B[0].mate||(r.loss>=20&&Math.min(L[0].d,B[0].d)>=9))return r;status('Checking again…');
const[a]=await think(pre,1,2500,13);if(id!=gid)return r;const[b]=await think(f,1,2500,12);if(id!=gid||!a||!b)return r;
return cl([a,...L.filter(x=>x.uci!=a.uci&&x.uci!=uci)],[b,...B.filter(x=>x.uci!=b.uci)])}
async function mine(uci){if(EX)return exMove(uci);const id=gid;if(busy||over)return;busy=true;wipe();help=0;const pre=G.fen(),mv=G.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci[4]||'q'});
if(!mv){busy=false;return draw()}uci=mv.from+mv.to+(mv.promotion||'');const h={uci,san:mv.san,fen:G.fen(),me:1};H.push(h);view=H.length;draw(!drag);list();snd(G.in_check()?'x':mv.captured?'c':'m');status('Thinking…');
const end=res(G),L=await A;if(id!=gid)return;const B=end?[]:await think(G.fen(),6,700);if(id!=gid)return;
if(L?.length&&(end||B.length)){const r=await judge(L,uci,B,pre,mv);if(id!=gid)return;Object.assign(h,r);h.w=me=='w'?r.wa:100-r.wa;learn(h,r);
if(live()){if(O.j){if(r.red)ar.push([r.red,'r']);if(r.best!=uci&&BAD(r.cls)&&!r.red)ar=[];say(CL[r.cls][0]+(H.memo&&r.loss<5?' this time!':''),r.txt+(H.memo?(r.loss<5?' I brought you back here on purpose: last time you got it wrong.':' You went wrong here before: we will try it again.'):''),r.cls)}else say('My turn','')}
draw();list();store()}
H.memo=0;if(end)return finish(end,'me');
const t0=performance.now(),b=await pick(B,G.fen(),id);if(id!=gid||!b)return;const wt=(O.j&&(BAD(h.cls)||MEME.includes(h.cls)||h.cls=='brilliant'||h.cls=='great')?1300:650)-(performance.now()-t0);if(wt>0)await new Promise(r=>setTimeout(r,wt));if(id!=gid)return;
reply(b,B)}
function reply(b,B){const at=view==H.length,pf=G.fen(),mv=G.move({from:b.uci.slice(0,2),to:b.uci.slice(2,4),promotion:b.uci[4]||'q'}),x=B?.find(y=>y.uci==b.uci),h={uci:mv.from+mv.to+(mv.promotion||''),san:mv.san,fen:G.fen(),pf};
H.push(h);H.memo=b.mem;if(at){view=H.length;wipe();draw(true)}list();snd(G.in_check()?'x':mv.captured?'c':'m');busy=false;const end=res(G);if(end)return finish(end,'bot');
turn(B)}
function turn(B){status('Your turn');const id=gid,f=G.fen();A=think(f,5,900);A.then(L=>{if(id!=gid||!L.length||G.fen()!=f)return;const h=H[H.length-1];if(h&&!h.me){const w=win(L[0]);h.w=me=='w'?w:100-w;H.oppGift=B?.length&&w-(100-win(B[0]))>=12;if(live())bar()}store()})}
function learn(h,r){if(practice)return;P.moves++;const bot=H[H.length-2];
if(bot&&!bot.me&&bot.pf){const k=key(bot.pf),m=P.mem[k]||{},x=m[bot.uci]||{e:0,o:0};if(r.loss>=10){x.e++;m[bot.uci]=x;P.mem[k]=m}else if(m[bot.uci]&&r.loss<5){x.o++;m[bot.uci]=x;P.mem[k]=m}const ks=Object.keys(P.mem);if(ks.length>400)delete P.mem[ks[0]]}
if(r.loss>=5||r.cls=='miss'){if(r.tag=='free')P.free++;else if(r.tag=='mate')P.mate++;else if(r.tag=='stale')P.stale++;else if(P.by[r.tag]!=null)P.by[r.tag]++}
if(r.loss>=10||r.cls=='miss'){const f=fenAt(H.length-1);P.err=[...(P.err||[]).filter(x=>key(x.f)!=key(f)),{f,b:r.best,u:h.uci}].slice(-40)}
if(r.loss>=5||r.cls=='miss')lost.push(r.loss);
if(/O-O/.test(h.san))P.castle=[...P.castle,Math.ceil(H.length/2)].slice(-10);saveP()}

const WHY={mate:'checkmate',stale:'stalemate',mat:'insufficient material',rep:'threefold repetition','50':'the fifty-move rule',res:'resignation'};
function facts(){const o=[],t=weak();if(t)o.push(`You mostly miss attacks by ${art(t)}: ${P.by[t]} times so far. Shadow will show you more of them.`);if(P.free>=2)o.push(`You left ${P.free} pieces you could have taken. Now and then Shadow will leave you one on purpose.`);if(P.mate>=1)o.push(`Quick mates you did not see: ${P.mate}.`);if(P.stale)o.push(`Stalemates given away: ${P.stale}.`);
if(P.castle.length>1)o.push(`You usually castle on move ${Math.round(P.castle.reduce((a,b)=>a+b)/P.castle.length)}.`);const n=Object.keys(P.mem).length;if(n)o.push(`Shadow remembers ${n} position${n==1?'':'s'} where you went wrong, and will try to take you back there.`);return o}
function memo(){$('op').textContent=!EX&&!practice&&P.g?`${P.w}W ${P.d}D ${P.l}L`:''}
function finish(end,by){over=end;busy=false;const w=end=='mate'?by=='me':end=='res'?false:null,sc=w===null?.5:w?1:0,U=H.filter(h=>h.me&&h.cls),was=P.R;H.res={w:w===null?null:w?me:me=='w'?'b':'w',end};if(FIN&&w){exSt('fin')[FIN.i]=1;saveP()}snd('e');
const AL=U.filter(h=>!(h.loss>=5||h.cls=='miss')).map(h=>h.loss).concat(practice?U.filter(h=>h.loss>=5||h.cls=='miss').map(h=>h.loss):lost),acc=AL.length?AL.reduce((s,l)=>s+Math.max(0,Math.min(100,103.1668*Math.exp(-.04354*l)-3.1669)),0)/AL.length:0;
const counts=!practice&&(end!='res'||H.length>=8);if(counts){P.g++;P[w===null?'d':w?'w':'l']++;P.R=LV.update(P.R,sc,P.g-1,cheat);P.hist=[...(P.hist.length?P.hist:[was]),P.R].slice(-200);P.acc=[...P.acc,Math.round(acc)].slice(-30);saveP();}
status('Game over');if(!practice)keep(null);memo();list();
const e=$('end'),bad=U.filter(h=>h.loss>=8).sort((a,b)=>b.loss-a.loss)[0],n=c=>U.filter(h=>h.cls==c).length,f=facts();
e.innerHTML=`<h2>${w===null?'Draw':w?'You won!':'I won'}</h2><p>By ${WHY[end]}. Accuracy: <b>${Math.round(acc)}%</b>${cheat?`, with ${cheat} ${cheat==1?'hint or undo':'hints or undos'}`:''}.</p><div class="kc">${Object.entries(CL).filter(([k])=>!MEME.includes(k)||n(k)).map(([k,c])=>`<div>${ico(k)}${c[0]}<b>${n(k)}</b></div>`).join('')}</div>${practice?`<p>${FIN?w?'Endgame won!':end=='stale'?'Watch out for stalemate: before you move, check that the king still has a square.':'Try again: this endgame can always be won.':'This was practice: it does not count for your level.'}</p>`:`<p>I was playing at about <b>${Math.round(was/10)*10}</b>. ${P.R>was+5?`Next time I go up to ${Math.round(P.R/10)*10}.`:P.R<was-5?`Next time I go down to ${Math.round(P.R/10)*10}.`:'I stay at this level.'}${!counts?' You resigned right away: it does not count.':cheat>2?' With that much help the game does not count for your level.':cheat?' With help it counts for half.':''}</p>${f.length?'<p><b>What Shadow knows about you</b></p><ul>'+f.map(x=>`<li>${x}</li>`).join('')+'</ul>':''}`}<div class="ac">${practice?'<button id="ea" class="go">Try again</button><button id="eb">Menu</button>':`<button id="ea" class="go">${me=='w'?'Rematch as Black':'Rematch as White'}</button><button id="eb">Same color</button>`}${bad?'<button id="ec">Retry your biggest mistake</button>':''}<button id="ed">Copy PGN</button></div>`;
e.hidden=false;const c=me,F=FIN,f0=H.f0;$('ea').onclick=()=>F?final(F.i):practice?start(c,f0):start(c=='w'?'b':'w');$('eb').onclick=()=>practice?home():start(c);if(bad)$('ec').onclick=()=>{const i=H.indexOf(bad);start(c,fenAt(i))};$('ed').onclick=copy;
if(!('me'==by&&w))say(w===null?'Draw':'I won','By '+WHY[end]+'. Use the arrows to go through the game.');draw();if(innerWidth<900)e.scrollIntoView({behavior:'smooth',block:'nearest'})}
function pgn(){let s='';H.forEach((h,i)=>{const f=fenAt(i).split(' ');if(f[1]=='w')s+=f[5]+'. ';else if(!i)s+=f[5]+'... ';s+=h.san+' '});const m=H.length&&mk(H[H.length-1].fen);return s+(over?over=='mate'?(m.turn()=='w'?'0-1':'1-0'):over=='res'?(me=='w'?'0-1':'1-0'):'1/2-1/2':'*')}
async function copy(e){const b=e.target,t=b.textContent;try{await navigator.clipboard.writeText(pgn());b.textContent='Copied'}catch{b.textContent='Could not copy'}setTimeout(()=>b.textContent=t,1500)}
async function start(c,f0,fin){const id=++gid;EX=null;FIN=fin||null;show('play');me=c;H=[];H.f0=f0||null;G=mk(f0);view=0;over='';busy=false;wipe();help=0;cheat=0;lost=[];practice=!!f0;A=null;halt();$('end').hidden=true;scrollTo(0,0);if(!f0)keep(null);
draw();list();memo();if(FIN)say(FIN.n,FIN.t);else if(f0)say('Let\'s try again here','This is the position of your biggest mistake. What do you play this time?');else say(c=='w'?'Your move':'I start',P.g?'I remember how you play.':'I don\'t know you yet: just play, I will learn as we go.');
if(G.turn()==me)turn();else first(id)}
async function first(id){busy=true;status('Thinking…');const B=await think(G.fen(),6,500);if(id!=gid)return;const b=await pick(B,G.fen(),id);if(id==gid&&b)reply(b,B)}
function resume(s){EX=FIN=null;practice=false;over='';busy=false;wipe();$('end').hidden=true;show('play');me=s.me;H=s.h;G=mk();const c=mk();H.forEach((h,i)=>{h.me=(i%2==0)==(me=='w')?1:0;if(!h.me)h.pf=c.fen();c.move({from:h.uci.slice(0,2),to:h.uci.slice(2,4),promotion:h.uci[4]||'q'})});G=c;cheat=s.cheat||0;lost=s.lost||H.filter(h=>h.me&&(h.loss>=5||h.cls=='miss')).map(h=>h.loss);view=H.length;gid++;draw();list();memo();say('Welcome back','The game is right where you left it.');if(G.turn()==me)turn();else first(gid)}

function promo(m){const o=document.createElement('div');o.id='pr';o.innerHTML=['q','r','b','n'].map(t=>`<button data-t="${t}" aria-label="${NM[t]}">${pc(me,t)}</button>`).join('');o.onclick=e=>{const b=e.target.closest('button');e.stopPropagation();o.remove();if(b)mine(m+b.dataset.t);else draw()};o.addEventListener('pointerdown',e=>e.stopPropagation());o.querySelectorAll('svg').forEach(s=>s.style.cssText='width:100%;height:100%');$('bd').append(o)}
const can=(a,b)=>G.moves({square:a,verbose:true}).find(m=>m.to==b);
function tryM(a,b){const m=can(a,b);if(!m)return false;sel=null;if(m.promotion){draw();promo(a+b)}else mine(a+b);return true}
$('bd').addEventListener('contextmenu',e=>e.preventDefault());
const under=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('.q')?.dataset.s,tog=(L,v)=>{const i=L.indexOf(v);i<0?L.push(v):L.splice(i,1)};let mk0=null;
$('bd').addEventListener('pointerdown',e=>{const s=e.target.closest('.q')?.dataset.s;if(!s)return;e.preventDefault();
if(pen||e.button==2){mk0=s;$('bd').setPointerCapture(e.pointerId);return}
if(EX?.tap){if(EX.st=='play')exTap(s);return}if(EX&&EX.st!='play')return;if(!live())return go(H.length);if(over||busy||G.turn()!=me)return;
if(sel&&tryM(sel,s))return;const p=G.get(s);if(p&&p.color==me){const was=sel==s;sel=s;ar=[];draw();drag={s,was,x:e.clientX,y:e.clientY,g:sq[s].querySelector('svg')};$('bd').setPointerCapture(e.pointerId)}else{sel=null;draw()}});
$('bd').addEventListener('pointermove',e=>{if(mk0){const s=under(e),n=s&&s!=mk0?mk0+s:null;if(n!=tmp){tmp=n;arrows()}return}if(drag){drag.g.style.transform=`translate(${e.clientX-drag.x}px,${e.clientY-drag.y}px)`;drag.g.parentNode.style.zIndex=9}});
$('bd').addEventListener('pointerup',e=>{if(mk0){const s=under(e),f=mk0;mk0=tmp=null;if(s==f)tog(MK.s,s);else if(s)tog(MK.a,f+s);return draw()}if(!drag)return;const d=drag,s=under(e);if(s&&s!=d.s&&can(d.s,s)){tryM(d.s,s);drag=null;return}drag=null;if(s==d.s&&d.was)sel=null;draw()});
$('bd').addEventListener('pointercancel',()=>{drag=mk0=tmp=null;draw()});
$('hi').onclick=async()=>{if(over||busy||G.turn()!=me)return;if(!live())go(H.length);help++;sel=null;ar=[];thr=[];const h=H[H.length-1];
if(help==1){if(!practice)cheat++;const t=G.in_check()?[]:hangs(swap(G.fen())),f=hangs(G.fen());thr=t.map(x=>x.sq);const a=[];if(G.in_check())a.push('You are in check: move away, block, or take the attacker.');if(t[0])a.push(`Your pieces in danger are in orange. Look first at ${art(t[0].p)} on ${t[0].sq}, attacked by ${art(t[0].by)} on ${t[0].from}.`);else if(!G.in_check())a.push('None of your pieces is in danger right now.');if(f[0]&&f[0].v>=2)a.push('And there is something of mine you can take.');draw();return say('What is going on',a.join(' '))}
const id=gid,L=await A;if(id!=gid||!L?.length)return;const m=L[0].uci;if(help==2){thr=[m.slice(0,2)];draw();say('Which piece',`Look at ${art(G.get(m.slice(0,2)).type)} on ${m.slice(0,2)}. Where would you move it?`)}else{ar=[[m,'g']];draw();say('The best move',`Follow the arrow: ${m.slice(2,4)}.`)}};
$('un').onclick=()=>{if(pen){MK={a:[],s:[]};return draw()}if(!H.length||(over&&!practice&&over!='')||(H.length==1&&me=='b'))return over?say('The game is over','You can retry your biggest mistake below, or start again.'):0;const id=++gid;halt();do{H.pop();G.undo()}while(H.length&&G.turn()!=me);over='';busy=false;view=H.length;wipe();help=0;H.memo=0;H.res=null;if(!practice)cheat++;$('end').hidden=true;draw();list();say('Move undone','Try again.');store();if(G.turn()==me)turn();else first(id)};
$('pv').onclick=()=>go(view-1);$('nx').onclick=()=>go(view+1);
function setPen(v){pen=v;for(const i of['fr','xf'])$(i).setAttribute('aria-pressed',v);$('un').querySelector('span').textContent=v?'Clear':'Undo'}
$('fr').onclick=$('xf').onclick=()=>{setPen(!pen);if(pen)say('Draw','Drag for an arrow, tap for a red square. Tap Arrows again to go back to moving.')};
function show(v){const c=v=='home';$('home').hidden=!c;$('play').hidden=c;document.body.classList.toggle('playing',!c);$('top').classList.toggle('full',!c||tab!='today');$('an').hidden=EX?.k!='stalemate';$('cg').hidden=!!EX;$('cx').hidden=!EX;$('mv').hidden=!!EX;$('go').hidden=true;$('nm').textContent=EX?EX.n:FIN?FIN.n:'Shadow';$('op').textContent='';setPen(false)}
const KD={stalemate:['Stalemate or mate?','k'],m1:['Mate in 1','q'],m2:['Mate in 2','r'],king:['Where can the king go?','k'],hang:['What is in danger?','b'],free:['Free pieces','p'],fork:['Forks','n']},ML={stalemate:'What is this position? See if the king is in check and if there is any legal move.',m1:'Find the checkmate in one move.',m2:'Mate in two moves. Find the first one.',king:'Tap every square the king can move to, then Confirm.',hang:'One of your pieces can be taken for free. Tap it.',free:'There is a piece you can take at no cost. Take it.',fork:'One move attacks two pieces at once. Find it.',err:'You went wrong here in a game. What do you play now?'};
const exSt=k=>P.ex[k]=P.ex[k]||(k=='fin'||k=='open'?{}:{i:0,ok:0,n:0,s:0,ko:[]});
const FINS=[['Ladder mate (two rooks)','Two rooks and king against king. Push it back one row at a time.','RR'],['Queen and king','Squeeze the king with your queen, bring your own king, then mate. Watch out for stalemate.','Q'],['Rook and king','The longest one: the rook cuts off, the king pushes.','R'],['Pawn to promote','Walk the pawn all the way with your king, then give mate.','P']];
const LES=[['Italian Game, as White','w',[['e4','The pawn takes the center and opens the way for bishop and queen.'],['e5'],['Nf3','The knight comes out and attacks the e5 pawn.'],['Nc6'],['Bc4','The bishop looks at f7, Black\'s weak spot.'],['Bc5'],['O-O','King safe, right away.'],['Nf6'],['d3','Protects e4 and frees your other bishop.'],['d6'],['h3','Now their bishop cannot come to g4 and pin your knight.'],['O-O']]],
['If they answer pawn to d5','w',[['e4','The usual start.'],['d5'],['exd5','Take it. Bishop to c4 is no good here: the pawn would chase it away.'],['Qxd5'],['Nc3','The knight comes out and attacks the queen: you gain a move.'],['Qa5'],['d4','Now the center is yours.'],['Nf6'],['Nf3','Another piece out. Then bishop and castle.']]],
['As Black, against e4','b',[['e4'],['e5','Take a piece of the center too.'],['Nf3'],['Nc6','Protects the e5 pawn.'],['Bc4'],['Nf6','A piece comes out and attacks their e4 pawn.'],['d3'],['Bc5','The bishop comes out and makes room to castle.'],['O-O'],['O-O','King safe.']]],
['Stop the four-move mate','b',[['e4'],['e5','Normal.'],['Qh5'],['Nc6','The queen attacks e5: the knight protects it.'],['Bc4'],['g6','Queen and bishop aim at f7: it was almost mate! The pawn chases the queen away.'],['Qf3'],['Nf6','They were trying mate on f7 again: the knight closes the way.']]],
['Center Game','w',[['e4','The usual start: the center.'],['e5'],['d4','You challenge them in the center right away.'],['exd4'],['Qxd4','Take back with the queen. It is strong, but it comes out early: it can be chased.'],['Nc6'],['Qa4','Here is the knight chasing it. You move it to the side, safe, looking at the knight on c6.'],['Nf6'],['Nc3','Protects the e4 pawn. No more queen moves for now: bring out the other pieces.'],['Bc5'],['Nf3','Another piece comes out.'],['O-O'],['Bg5','The bishop pins the knight to their queen. Then you castle long.']]],
['Scotch Game','w',[['e4','The center.'],['e5'],['Nf3','The knight attacks the e5 pawn.'],['Nc6'],['d4','Open the center. Unlike in the Center Game, you already have a piece out.'],['exd4'],['Nxd4','Take back with the knight, so the queen stays home.'],['Nf6'],['Nc3','Protects e4! A pawn on c3 would leave it alone.'],['Bb4'],['Nxc6','You trade knights, so yours on d4 is no longer a worry.'],['bxc6'],['Bd3','Protects e4 again and makes room to castle.'],['O-O'],['O-O','King safe.']]],
['If they answer pawn to c5 (Sicilian)','w',[['e4','The center.'],['c5'],['Nf3','You prepare d4.'],['d6'],['d4','Open the center.'],['cxd4'],['Nxd4','Take back with the knight.'],['Nf6'],['Nc3','Protects e4.'],['a6'],['Be2','Nice and calm: you prepare to castle.'],['e6'],['O-O','King safe and pieces out.']]],
['London System','w',[['d4','The queen pawn. Easy to remember: you almost always play the same moves.'],['d5'],['Bf4','The bishop comes out before e3 closes its way.'],['Nf6'],['e3','Protects d4 and builds a solid chain.'],['e6'],['Nf3','The knight goes to its square.'],['Bd6'],['Bg3','If they take it, you take back with the h pawn and open the way for your rook.'],['O-O'],['Bd3','Aims at their king.'],['c5'],['c3','The pyramid: b2, c3 and d4 protect each other.']]],
['Queen\'s Gambit','w',[['d4','The center.'],['d5'],['c4','You offer a pawn to attack their center. If they take it, you usually win it back.'],['e6'],['Nc3','More pressure on d5.'],['Nf6'],['Bg5','You pin the knight to the queen.'],['Be7'],['e3','Solid, and it opens your other bishop.'],['O-O'],['Nf3','Only the bishop and castling are left.']]],
['Punish the Englund Gambit','w',[['d4','The center.'],['e5'],['dxe5','It is a gift: take it.'],['Nc6'],['Nf3','Protects the e5 pawn.'],['Qe7'],['Bf4','Protects it again. Careful, here comes the trap.'],['Qb4+'],['Bd2','You block the check. The queen also looks at b2.'],['Qxb2'],['Nc3','This one! Bishop to c3 would lose your queen: they pin it with bishop to b4. With the knight you are doing great.']]],
['Scandinavian, against e4','b',[['e4'],['d5','You attack the center right away.'],['exd5'],['Qxd5','Take back with the queen.'],['Nc3'],['Qa5','The knight chases it, you move it to the side. Same idea as the Center Game, but as Black.'],['d4'],['Nf6','No more queen moves now: bring the pieces out.'],['Nf3'],['c6','Gives the queen a way out and keeps the bishop off b5.'],['Bc4'],['Bf5','The bishop comes out before e6 locks it in.'],['Bd2'],['e6','A solid chain, and it frees your other bishop.']]],
['Against pawn to d4','b',[['d4'],['d5','Take the center too.'],['c4'],['e6','Protect d5. No need to take on c4.'],['Nc3'],['Nf6','Another defender for d5.'],['Bg5'],['Be7','Breaks the pin on your knight.'],['e3'],['O-O','King safe.'],['Nf3'],['h6','Ask the bishop what it wants to do.']]]];
const GH=x=>`<svg class="gh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a8 8 0 0 0-8 8v12l3-2.5L9.5 22l2.5-2.5L14.5 22 17 19.5 20 22V10a8 8 0 0 0-8-8Z" fill="${x||'#fff'}"/><circle cx="9" cy="10.5" r="1.6" fill="#14213d"/><circle cx="15" cy="10.5" r="1.6" fill="#14213d"/></svg>`;
const tile=(id,p,a,b,v=0,x='')=>`<button data-k="${id}" class="${x}"><svg viewBox="0 0 45 45" aria-hidden="true"><use href="#p${p}"/></svg><span><b>${a}</b><small>${b}</small></span><u aria-hidden="true"><i style="width:${Math.round(v*100)}%"></i></u></button>`;
const drill=k=>{const e=exSt(k),N=PZ[k].length;return tile(k,'w'+KD[k][1],KD[k][0],e.n?`${Math.min(e.i,N)} of ${N}${e.ko.length?`, ${e.ko.length} to redo`:''}`:k=='stalemate'?'New':`${N} puzzles`,Math.min(e.i,N)/N,k=='stalemate'&&!e.n?'new':'')};
const share=(k,n)=>Object.keys(exSt(k)).length/n,shown=x=>Math.round(x/10)*10,plural=(n,a,b)=>n==1?a:b;
function bars(){const L=Object.entries(P.by).filter(x=>x[0]!='k'&&x[1]).sort((a,b)=>b[1]-a[1]).slice(0,3),m=L[0]?.[1];return L.length?`<h2>Attacks you miss</h2>${L.map(([t,v],i)=>`<div class="rw${i?'':' top'}"><p><span>${NM[t][0].toUpperCase()+NM[t].slice(1)}</span><span>${v}</span></p><u><i style="width:${v/m*100}%"></i></u></div>`).join('')}`:''}
let tab='today';
const VIEWS={
today(){const s=loc('g'),on=s?.h?.length,E=P.err||[],e=E[0];let sx;
if(e){let played='';if(e.u){const m=mk(e.f).move(PL(e.u));if(m)played=m.san}
sx=`<h1>Replay your mistakes</h1><p class="sub">${E.length} ${plural(E.length,'position','positions')} from your own games.</p><div class="er">${mini(e.f,played?[[e.u.slice(0,4),'r']]:[],played?[e.u.slice(2,4)]:[])}<div><p class="qq">${played?`You played <b>${played}</b> here. `:''}${e.f.split(' ')[1]=='w'?'White':'Black'} to move: find something better.</p>${bars()}<button class="go" data-k="err">Find the move</button></div></div>`}
else{const q=exSt('stalemate'),i=Math.min(q.ko[0]??q.i,PZ.stalemate.length-1),x=PZ.stalemate[i];
sx=`<h1>Stalemate or mate?</h1><p class="sub">${P.g?'No mistakes to replay: well done! Try this one meanwhile.':'After your first game, your own mistakes will show up here.'}</p><div class="er">${mini(x.f)}<div><p class="qq">${x.f.split(' ')[1]=='w'?'White':'Black'} to move. Is it checkmate, stalemate, or is there still a move?</p>${bars()}<button class="go" data-k="stalemate">Answer</button></div></div>`}
return`<div class="today"><section class="lf">${sx}</section><section class="rt">${GH()}<div class="tt"><h2>Play against Shadow</h2><p>${P.g?'At your level, and it takes you back to where you went wrong.':'It adapts to your level and learns from your mistakes.'}</p></div>
<div class="sc"><div><b>${shown(P.R)}</b><small>Level</small></div><div><b>${P.w}</b><small>Won</small></div><div><b>${P.l}</b><small>Lost</small></div></div>
<div class="co">${on?'<button class="yellow" data-k="res">Continue</button><button class="dark" data-k="giveup">Resign</button>':'<button class="light" data-k="w">Play White</button><button class="dark" data-k="b">Play Black</button>'}</div></section>
<section class="st"><h2>Train one thing</h2><div class="tl">${drill('stalemate')+drill('m1')+drill('m2')+drill('fork')+tile('train-fin','wb','Endgames',`${Object.keys(exSt('fin')).length} of ${FINS.length}`,share('fin',FINS.length))+tile('openings','wp','Openings',`${Object.keys(exSt('open')).length} of ${LES.length}`,share('open',LES.length))}</div></section></div>`},
train(){const n=(P.err||[]).length;return`<div class="page"><h1>Puzzles</h1><p class="sub">The ones you get wrong come back after a while.</p><div class="tl">${Object.keys(KD).map(drill).join('')+tile('err','bp','My mistakes',n?`${n} to fix`:'Play a game first')+tile('mix','bq','Mixed','A bit of everything')}</div>
<h2 id="endgames">Endgames</h2><p class="sub">Win them against Shadow, who plays at full strength here.</p><div class="el">${FINS.map((x,i)=>row('fin'+i,['wr','wq','wr','wp'][i],x[0],x[1],exSt('fin')[i]&&'Won')).join('')}</div></div>`},
openings(){const G=c=>`<div class="el">${LES.map((x,i)=>x[1]==c?row('open'+i,c+'n',x[0],x[2].filter((_,j)=>(j%2==0)==(c=='w')).length+' moves to find',exSt('open')[i]&&'Learned'):'').join('')}</div>`;return`<div class="page"><h1>Openings</h1><p class="sub">Guess the move. If you get it wrong, an arrow shows you the right one.</p><h2>As White</h2>${G('w')}<h2>As Black</h2>${G('b')}</div>`},
progress(){const h=P.hist||[],f=facts();return`<div class="page"><h1>Progress</h1><div class="pr"><div class="sc"><div><b>${shown(P.R)}</b><small>Level</small></div><div><b>${P.w}</b><small>Won</small></div><div><b>${P.d}</b><small>Drawn</small></div><div><b>${P.l}</b><small>Lost</small></div></div>${chart(h)}
<p class="note">The level is there to track your own progress and to decide how strong Shadow should be. It is not an official Elo and does not match ratings on other sites.</p></div>
<div class="two"><section>${bars()||'<h2>Your mistakes</h2><p>Play a game and you will see here which attacks you miss.</p>'}</section><section><h2>What Shadow knows about you</h2>${f.length?f.map(x=>`<p>${x}</p>`).join(''):'<p>Not much yet: play a few games.</p>'}</section></div>
<h2>Settings</h2><div class="set">${[['e','Advantage bar'],['j','Verdict on every move'],['m','Joke verdicts (skull, brain, crown)'],['s','Sounds']].map(([k,l])=>`<label><input type="checkbox" data-o="${k}"${O[k]?' checked':''}>${l}</label>`).join('')}</div>
<h2>Your data</h2><p class="note">It stays on this device only. Save a backup if you change phone or clear your browser.</p><div class="data"><button data-k="save">Save a backup</button><button data-k="load">Load a backup</button><button data-k="reset">Start from scratch</button><input type="file" id="fl" accept="application/json,.json" hidden></div><p id="dm" aria-live="polite"></p>
<footer>Free software (<a href="LICENSE">GPL 3</a>) on <a href="https://github.com/duebranch/chess-gym">GitHub</a>. Engine: <a href="https://github.com/niklasf/stockfish.js">Stockfish</a> (GPL 3). Rules: <a href="https://github.com/jhlywa/chess.js">chess.js</a> (BSD). Pieces: <a href="https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces">Colin M.L. Burnett</a> (CC BY-SA 3.0). Fonts: Barlow (OFL).</footer></div>`}};
const row=(k,p,a,b,ok)=>`<button data-k="${k}"><svg viewBox="0 0 45 45" aria-hidden="true"><use href="#p${p}"/></svg><span><b>${a}</b><small>${b}</small></span>${ok?`<em>${ok}</em>`:''}</button>`;
function chart(h){if(h.length<2)return'<p>After your first game you will see here how your level changes.</p>';const a=Math.min(...h)-40,b=Math.max(...h)+40,X=i=>i/(h.length-1)*600,Y=v=>150-(v-a)/(b-a)*150;
return`<svg class="gr1" viewBox="-6 -8 612 166" role="img" aria-label="Level after each game, from ${shown(h[0])} to ${shown(h.at(-1))}"><path d="M0 150H600" stroke="#c9d2e6" stroke-width="2"/><polyline points="${h.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ')}" fill="none" stroke="#1d49c4" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="600" cy="${Y(h.at(-1))}" r="6" fill="#e2622b"/></svg><p class="gl"><span>Start: ${shown(h[0])}</span><span>Now: ${shown(h.at(-1))}</span></p>`}
function home(t){const g0=!$('play').hidden&&!EX&&!practice&&!over&&H.length;if(g0)store();gid++;halt();busy=false;EX=FIN=null;if(t)tab=t;show('home');$('home').innerHTML=VIEWS[tab]();$('top').classList.toggle('full',tab!='today');document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-current',b.dataset.t==tab?'page':'false'));scrollTo(0,0)}
for(const n of document.querySelectorAll('[data-t]'))n.onclick=()=>home(n.dataset.t);
function save(){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify({app:'chess-gym',v:2,p:P})],{type:'application/json'}));a.href=u;a.download='chess-gym.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)}
let armed=0;
$('home').onchange=async e=>{const k=e.target.dataset.o;if(k){O[k]=e.target.checked?1:0;return loc('o',O)}
if(e.target.id=='fl'){const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(d?.app!='chess-gym'||!d.p)throw 0;P={...W0(),...clean(d.p)};saveP();home();$('dm').textContent='Backup loaded.'}catch{$('dm').textContent='This file is not a Chess Gym backup.'}}};
$('home').onclick=e=>{const b=e.target.closest('button'),k=b?.dataset.k;if(!k)return;
if(k=='w'||k=='b')start(k);else if(k=='res')resume(loc('g'));else if(k=='giveup'){resume(loc('g'));gid++;halt();finish('res')}else if(k=='train-fin'){home('train');$('endgames').scrollIntoView()}else if(VIEWS[k])home(k);else if(/^fin\d/.test(k))final(+k[3]);else if(/^open\d/.test(k))lesson(+k.slice(4));
else if(k=='save')save();else if(k=='load')$('fl').click();else if(k=='reset'){if(!armed){armed=1;b.textContent='Delete everything? Tap again';setTimeout(()=>{armed=0;if(b.isConnected)b.textContent='Start from scratch'},4000)}else{armed=0;P=W0();saveP();loc('g',null);home();$('dm').textContent='Everything deleted.'}}
else if(k=='err'&&!(P.err||[]).length)return;else exNext(k)};
$('me').onclick=$('xm').onclick=()=>home();

function final(i){const F=FINS[i],r=n=>Math.floor(RND()*n),S=(x,y)=>'abcdefgh'[x]+(y+1);let g;for(let t=0;t<5000;t++){g=new Chess();g.clear();if(F[2]=='P'){const x=1+r(6);g.put({type:'k',color:'b'},S(x,7));g.put({type:'k',color:'w'},S(x,5));g.put({type:'p',color:'w'},S(x,4));break}
const u=[];while(u.length<F[2].length+2){const s=S(r(8),r(8));if(!u.includes(s))u.push(s)}const kx=u[0].charCodeAt(0)-97,ky=u[0][1]-1;if(kx<2||kx>5||ky<2||ky>5||Math.max(Math.abs(u[1].charCodeAt(0)-97-kx),Math.abs(u[1][1]-1-ky))<3)continue;g.put({type:'k',color:'b'},u[0]);g.put({type:'k',color:'w'},u[1]);[...F[2]].forEach((p,j)=>g.put({type:p.toLowerCase(),color:'w'},u[2+j]));
const b=mk(swap(g.fen()));if(!b.in_check()&&!b.moves({verbose:true}).some(m=>m.captured))break}
start('w',g.fen(),{i,n:F[0],t:F[1]})}

const mateIn1=g=>g.moves({verbose:true}).find(m=>{g.move(m);const r=g.in_checkmate();g.undo();return r});
function att(g,sq,by,skip){const X=sq.charCodeAt(0)-97,Y=+sq[1],r=[],at=(x,y)=>x<0||x>7||y<1||y>8?0:'abcdefgh'[x]+y==skip?null:g.get('abcdefgh'[x]+y),n=(x,y)=>'abcdefgh'[x]+y,ck=(x,y,T)=>{const p=at(x,y);if(p&&p.color==by&&T.includes(p.type))r.push(n(x,y))};
const d=by=='w'?-1:1;ck(X-1,Y+d,'p');ck(X+1,Y+d,'p');for(const[a,b]of[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]])ck(X+a,Y+b,'n');
for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){ck(X+a,Y+b,'k');for(let i=1;;i++){const p=at(X+a*i,Y+b*i);if(p===0)break;if(p){ck(X+a*i,Y+b*i,a&&b?'bq':'rq');break}}}return r}
const wh=(g,s)=>`${art(g.get(s).type)} on ${s}`;

function exNext(k){let q=k;if(k=='mix'){const a=Object.keys(KD);q=a[Math.floor(RND()*a.length)]}
if(q=='err'){if(!P.err.length)return home();return exLoad(q,0,k)}
const e=exSt(q),N=PZ[q].length,l=EX?.k==q?EX.i:-1,c=e.ko.filter(i=>i!=l);if(e.i>=N&&!e.ko.length)e.i=0;exLoad(q,c.length&&(e.n%4==3||e.i>=N)?c[0]:e.i>=N?e.ko[0]:e.i,k)}
function exLoad(k,i,from){gid++;halt();const p=k=='err'?P.err[i]:PZ[k][i];EX={k,i,p,from:from||k,st:'play',first:true,step:0,hint:0,n:k=='err'?'My mistakes':KD[k][0],tap:k=='hang'||k=='king'||k=='stalemate',set:k=='king'?new Set():null};FIN=null;practice=true;exBoard(p.f);show('play');
const e=k=='err'?null:exSt(k);status(k=='err'?`${P.err.length} left`:`${i+1} of ${PZ[k].length}${e.s>1?`, ${e.s} in a row`:''}`);say(ML[k].split('.')[0]+'.',ML[k].split('.').slice(1).join('.').trim()||`${me=='w'?'White':'Black'} to move: that is you, at the bottom.`);if(k=='stalemate')say(`${me=='w'?'White':'Black'} to move. What is it?`,'Is the king in check? Is there any legal move?');if(k=='king')goBtn('Confirm',kingCheck);scrollTo(0,0)}
function exBoard(f){me=f.split(' ')[1];H=[];H.f0=f;G=mk(f);view=0;over='';busy=false;wipe();draw();$('end').hidden=true}
function goBtn(t,f){$('go').hidden=!t;$('go').textContent=t||'';$('go').onclick=f}
function score(ok){if(!EX.first||EX.k=='les')return;EX.first=false;const k=EX.k;if(k=='err'){if(ok&&!EX.hint)P.err.splice(EX.i,1);else P.err.push(P.err.splice(EX.i,1)[0]);return saveP()}
const e=exSt(k);e.n++;if(EX.i==e.i)e.i++;e.ko=e.ko.filter(x=>x!=EX.i);if(ok&&EX.hint<2){e.ok++;e.s++}else{e.s=0;e.ko.push(EX.i)}saveP()}
function exOk(t,b,c){EX.st='ok';score(true);if(H.length)H[H.length-1].cls=c||'best';snd('e');say(t,b,c||'best');draw();goBtn('Next',()=>exNext(EX.from))}
function exBad(t,b){EX.st='bad';score(false);if(H.length)H[H.length-1].cls='blun';say(t,b,'blun');draw();const f=EX.p.f;goBtn('Try again',()=>{exBoard(f);EX.st='play';EX.step=0;goBtn();say(ML[EX.k].split('.')[0]+'.','Take your time and try again.')})}
function push(mv){H.push({uci:mv.from+mv.to+(mv.promotion||''),san:mv.san,fen:G.fen()});view=H.length;snd(G.in_check()?'x':mv.captured?'c':'m')}
const PL=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||'q'});
function why(){const o=G.turn(),K=G.board().flat().map((p,i)=>p&&p.type=='k'&&p.color==o?'abcdefgh'[i%8]+(8-(i>>3)):0).find(Boolean),last=H[H.length-1].uci.slice(2,4);if(G.in_stalemate())return'It is stalemate: the king is not in check but cannot move. Draw!';if(!G.in_check())return'The king is not even in check.';
const M=G.moves({verbose:true}),c=M.find(m=>m.to==last&&m.captured),e=M.find(m=>m.piece=='k'),b=M[0];if(c){ar=[[c.from+c.to,'r']];return`It is check, but ${art(c.piece)} on ${c.from} takes you.`}if(e){ar=[[e.from+e.to,'r']];return`It is check, but the king escapes to ${e.to}.`}ar=[[b.from+b.to,'r']];return`It is check, but ${art(b.piece)} blocks on ${b.to}.`}
async function exMove(uci){if(EX.st!='play'||busy)return;const X=EX,k=X.k,pre=G.fen(),mv=G.move(PL(uci));if(!mv)return draw();wipe();uci=mv.from+mv.to;push(mv);draw(!drag);
if(k=='m1')return G.in_checkmate()?exOk('Checkmate!','No square to run to, nothing to block with, nothing that can take you.','crown'):exBad('Not mate',why());
if(k=='m2'){if(G.in_checkmate())return exOk('Checkmate!','','crown');if(X.step==0){if(uci!=X.p.k.slice(0,4)&&(G.game_over()||G.moves({verbose:true}).some(m=>{G.move(m);const x=!mateIn1(G);G.undo();return x}))){const e=G.moves({verbose:true}).find(m=>{G.move(m);const x=!mateIn1(G);G.undo();return x});if(e)ar=[[e.from+e.to,'r']];return exBad('Not this one',G.in_stalemate()?'It is stalemate: a draw!':e?`They play ${NM[e.piece]} to ${e.to} and you have no mate. Look for a move that takes squares away.`:'Look for a move that leaves very few replies.')}
X.step=1;H[0].cls='great';say('Correct!','Now finish it.','great');draw();busy=true;const id=gid;await new Promise(r=>setTimeout(r,700));if(id!=gid)return;busy=false;const m=G.move(PL(X.p.r))||G.move(G.moves()[0]);push(m);H[0].cls='great';return draw(true)}return exBad('Almost',why())}
if(k=='free'){if(uci==X.p.k.slice(0,4))return exOk('Got it!',`${Art(mv.captured)} was not properly defended.`);if(mv.to==X.p.k.slice(2,4))return exBad('Right target, wrong piece','Take it with another piece.');const h=hangs(G.fen()).find(h=>h.v>=2);if(h){ar=[[h.from+h.sq,'r']];return exBad('That loses material',`${Art(h.by)} on ${h.from} can take your ${NM[h.p]}.`)}return exBad('Not this one','Check each enemy piece: who protects it?')}
if(k=='fork'){if(uci==X.p.k.slice(0,4)){ar=X.p.t.map(s=>[mv.to+s,'o']);const T=X.p.t.map(s=>wh(G,s));return exOk('Fork!',`You attack ${T.slice(0,-1).join(', ')} and ${T.at(-1)} at the same time.`,'great')}const h=hangs(G.fen()).find(h=>h.v>=2);if(h)ar=[[h.from+h.sq,'r']];return exBad('Not this one',h?`Now ${art(h.by)} on ${h.from} can take your ${NM[h.p]}.`:'Look for a square where one of your pieces attacks two.')}
if(k=='les'){const L=X.L[2],s=L[X.step];if(mv.san.replace(/[+#]/,'')!=s[0]){const w=mk(pre).move(s[0]);G.undo();H.pop();view=H.length;ar=[[w.from+w.to,'g']];say('Not in this opening','Follow the arrow: '+s[1]);return draw()}H[H.length-1].cls='book';say('Correct',s[1],'book');X.step++;draw();return lesReply(X)}
busy=true;say('Checking…','');const id=gid,end=res(G),[A0,B]=[await think(pre,5,600),end?[]:await think(G.fen(),4,600)];if(id!=gid)return;const r=await judge(A0,uci+(mv.promotion||''),B,pre,mv);if(id!=gid)return;busy=false;
if(!BAD(r.cls))return exOk(CL[r.cls][0]+'!','Mistake fixed. '+r.txt,r.cls);if(r.red)ar=[[r.red,'r']];exBad(CL[r.cls][0],r.txt);H[0].cls=r.cls;draw()}
async function lesReply(X){const L=X.L[2],id=gid;if(X.step>=L.length)return lesEnd(X);busy=true;await new Promise(r=>setTimeout(r,900));if(id!=gid)return;busy=false;push(G.move(L[X.step][0]));X.step++;wipe();draw(true);if(X.step>=L.length)return lesEnd(X);lesAsk(X)}
const lesAsk=X=>status(`Move ${Math.floor(X.step/2)+1}`);
function lesEnd(X){X.st='ok';exSt('open')[X.i]=1;saveP();status('Done');$('ms').querySelector('p').append(' Lesson done! Repeat it until you need no arrows.');goBtn('More openings',()=>home('openings'))}
function lesson(i){gid++;halt();const L=LES[i];EX={k:'les',i,L,p:{},st:'play',step:0,hint:0,n:L[0]};FIN=null;practice=true;exBoard(mk().fen());me=L[1];show('play');draw();say(L[0],'Try to guess the move. If you get it wrong, I will show you an arrow.');if(me=='b')lesReply(EX);else lesAsk(EX);scrollTo(0,0)}

const kind=g=>g.in_checkmate()?'mate':g.in_stalemate()?'stalemate':'moves';
function exStalemate(a){if(EX?.k!='stalemate'||EX.st!='play')return;$('an').hidden=true;const t=kind(G),op=me=='w'?'b':'w',K=kSq();wipe();let x;
if(t=='moves'){const M=G.moves({verbose:true}),m=M.find(m=>m.piece=='k')||M[0];ar=[[m.from+m.to,'g']];x=`For example ${NM[m.piece]} to ${m.to}, so the game goes on.`}
else{const alt=G.board().flat().filter(p=>p&&p.color==me).length>1;if(t=='mate'){ar=att(G,K,op).map(q=>[q+K,'r']);x=`The king is in check and nothing saves it: it cannot run${alt?', block':''} or take the attacker.`}
else{for(const q in sq){const p=G.get(q);if(q!=K&&Math.max(Math.abs(q.charCodeAt(0)-K.charCodeAt(0)),Math.abs(q[1]-K[1]))==1&&!(p&&p.color==me))redS.push(q)}x=`The king is not in check, but every square around it is covered${alt?' and the other pieces cannot move':''}. It is a draw!`}}
const T={mate:'It is checkmate',stalemate:'It is stalemate',moves:'There is still a move'}[t];if(!a){score(false);EX.st='ok';draw();say(T,x)}else if(a==t)return exOk('Correct! '+T,x);else exBad('No. '+T,x);goBtn('Next',()=>exNext(EX.from))}
$('an').onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(a)exStalemate(a)};
function exTap(s){if(EX.k=='stalemate')return;const p=G.get(s),op=me=='w'?'b':'w';if(EX.k=='king'){const K=kSq();if(s==K)return;const[a,b]=[s.charCodeAt(0)-K.charCodeAt(0),s[1]-K[1]];if(Math.abs(a)>1||Math.abs(b)>1)return say('Too far','The king moves one square at a time.');EX.set.has(s)?EX.set.delete(s):EX.set.add(s);return draw()}
if(!p||p.color!=me)return;wipe();const h=hangs(swap(G.fen())).find(h=>h.sq==EX.p.s),A=att(G,s,op);if(s==EX.p.s){thr=[s];ar=[[h.from+s,'r']];return exOk('Well spotted!',`${Art(h.p)} on ${s} can be taken by ${art(h.by)} on ${h.from}.`)}
const D=att(G,s,me);redS=[s];ar=[...A.map(x=>[x+s,'r']),...(A.length?D.map(x=>[x+s,'g']):[])];exBad('Not that one',!A.length?`Nothing attacks ${wh(G,s)}.`:D.length?`${Art(p.type)} is attacked, but ${wh(G,D[0])} protects it: the trade costs you almost nothing.`:'It is worth little. A more important piece is in danger.')}
const kSq=()=>G.board().flat().map((p,i)=>p&&p.type=='k'&&p.color==me?'abcdefgh'[i%8]+(8-(i>>3)):0).find(Boolean),kOK=()=>G.moves({verbose:true}).filter(m=>m.piece=='k'&&!/[kq]/.test(m.flags)).map(m=>m.to);
function kingCheck(){const L=kOK(),S=EX.set,W=[...S].filter(s=>!L.includes(s)),M=L.filter(s=>!S.has(s)),K=kSq(),op=me=='w'?'b':'w';wipe();gre=L;EX.set=new Set();
if(!W.length&&!M.length)return exOk('Exactly!',L.length==1?`Only ${L[0]}.`:`${L.length} squares: ${L.join(', ')}.`);redS=W;let t='';if(W.length){const s=W[0],p=G.get(s);if(p&&p.color==me)t=`Your own piece is already on ${s}.`;else{const a=att(G,s,op,K);a.forEach(x=>ar.push([x+s,'r']));t=`Not ${s}: ${p?art(p.type)+' there is protected':'it is covered'} by ${wh(G,a[0])}.`}}
if(M.length)t+=` Also possible: ${M.join(', ')}.`;const st=new Set();exBad(W.length?'Not there':M.length>1?'You missed a few':'You missed one',t.trim()+' The right squares are in green.');goBtn('Next',()=>exNext(EX.from))}
const exSol=()=>{const k=EX.k;if(k=='m1'){const m=mateIn1(mk(EX.p.f));return m.from+m.to}if(k=='m2'&&EX.step){const m=mateIn1(G);return m.from+m.to}if(k=='les'){const m=mk(G.fen()).move(EX.L[2][EX.step][0]);return m.from+m.to}return EX.p.k||EX.p.b};
$('xh').onclick=()=>{if(EX.st!='play'||busy)return;const k=EX.k;EX.hint=Math.max(1,EX.hint);if(k=='stalemate')return say('Hint',G.in_check()?'The king is in check. Can it run, block, or take the attacker?':'The king is not in check. Can anything move, even a pawn?');if(k=='king')return say('Hint',`Number of squares: ${kOK().length}. Look at pawn diagonals too, and at who protects the pieces nearby.`);if(k=='hang'){const h=hangs(swap(G.fen())).find(h=>h.sq==EX.p.s);redS=[h.from];draw();return say('Hint',`See where ${art(h.by)} on ${h.from} can go.`)}
const m=exSol();if(k=='m2'&&!EX.step){thr=[m.slice(0,2)];draw();const g=mk(EX.p.f);g.move(PL(m));return say('Hint',`Move ${wh(G,m.slice(0,2))}, `+(g.in_check()?'and it gives check.':'but without check: it takes a square away from the king.'))}
if(k=='free'){redS=[m.slice(2,4)];draw();return say('Hint','This one is not well protected. What can you take it with?')}thr=[m.slice(0,2)];draw();say('Hint',`Move ${wh(G,m.slice(0,2))}.`)};
$('xs').onclick=()=>{if(EX.st!='play'||busy)return;const k=EX.k;EX.hint=2;if(k=='stalemate')return exStalemate();if(k=='king'){EX.set=new Set();score(false);wipe();gre=kOK();EX.st='ok';draw();say('Solution','The squares it can go to are in green.');return goBtn('Next',()=>exNext(EX.from))}if(k=='hang'){const h=hangs(swap(G.fen())).find(h=>h.sq==EX.p.s);score(false);wipe();thr=[h.sq];ar=[[h.from+h.sq,'r']];EX.st='ok';draw();say('Solution',`${Art(h.p)} on ${h.sq}: ${art(h.by)} on ${h.from} can take it.`);return goBtn('Next',()=>exNext(EX.from))}
score(false);wipe();const m=exSol();ar=[[m,'g']];draw();say('Solution',`Move ${wh(G,m.slice(0,2))} to ${m.slice(2,4)}. You play it.`)};

addEventListener('keydown',e=>{if(EX||!$('home').hidden)return;if(e.key=='ArrowLeft')go(view-1);if(e.key=='ArrowRight')go(view+1)});
boot();home('today');if('serviceWorker'in navigator&&location.protocol!='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
