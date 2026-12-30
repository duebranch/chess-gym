// Palestra di scacchi. Licenza GPL-3.0-or-later.
{
const $=i=>document.getElementById(i),V={p:1,n:3,b:3,r:5,q:9,k:100},KEY='palestra-v1',RND=Math.random;
const NM={p:['il','pedone'],n:['il','cavallo'],b:["l'",'alfiere'],r:['la','torre'],q:['la','donna'],k:['il','re']};
const art=t=>NM[t][0]+(NM[t][0].endsWith("'")?'':' ')+NM[t][1],Art=t=>{const a=art(t);return a[0].toUpperCase()+a.slice(1)};
const CL={sigma:['QI in notazione scientifica','Σ','#5a3b96'],flower:['Scacchi divini','','#e27fa8'],crown:['Miglior mossa possibile','♛','#14796d'],brilliant:['Geniale','!!','#1fb0a0'],great:['Grande','!','#4a8fd4'],book:['Da manuale','','#b07a45'],best:['Migliore','','#76b032'],exc:['Eccellente','','#76b032'],good:['Buona','','#8dae72'],inacc:['Imprecisione','?!','#e2b11c'],mist:['Errore','?','#e08a2c'],miss:['Occasione mancata','✕','#e0604f'],blun:['Erroraccio','??','#d43a2c'],skull:['Peggior mossa possibile','☠','#a86bdc'],brain:['QI negativo','−','#7a45b5']};
const MEME=['sigma','flower','crown','skull','brain'],BAD=c=>['inacc','mist','miss','blun','skull','brain'].includes(c);
const IC={best:'<path d="M12 4.800l2.200 4.700 5.100.6-3.800 3.500 1 5.100L12 16.200l-4.500 2.500 1-5.100-3.800-3.500 5.100-.6Z"/>',exc:'<path d="M5.800 11h2.700v7H5.800zM9.500 11l2.700-5.500c1.500 0 2.200 1 1.900 2.300L13.800 10h3.800c1 0 1.600.8 1.400 1.700l-1.200 5c-.2.800-.8 1.300-1.600 1.300H9.500Z"/>',good:'<path d="M7 12.500l3.300 3.300L17 8.800" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',miss:'<path d="M8.300 8.300l7.400 7.400M15.700 8.300l-7.400 7.400" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>',book:'<path d="M11.400 8.200C9.800 7.100 7.600 6.900 5.500 7.200v9.300c2.100-.3 4.300-.1 5.900 1zM12.600 8.200c1.600-1.100 3.800-1.300 5.900-1v9.300c-2.100-.3-4.300-.1-5.900 1z"/>',crown:'<path d="M6.300 16.800L5 8.300l4 3.200 3-5.300 3 5.300 4-3.200-1.300 8.500z"/>',skull:'<path d="M12 5.300c-3.800 0-6.400 2.500-6.400 5.900 0 2 1 3.500 2.600 4.300v3h7.600v-3c1.600-.8 2.600-2.300 2.600-4.300 0-3.400-2.600-5.900-6.400-5.900Z"/><g fill="#a86bdc"><circle cx="9.500" cy="11.500" r="1.700"/><circle cx="14.500" cy="11.500" r="1.700"/><path d="M11.500 15.500h1v3h-1z"/></g>',brain:'<circle cx="9" cy="9.300" r="3"/><circle cx="15" cy="9.300" r="3"/><circle cx="7.900" cy="13" r="2.900"/><circle cx="16.100" cy="13" r="2.900"/><circle cx="10" cy="15.500" r="2.700"/><circle cx="14" cy="15.500" r="2.700"/><path d="M12 6.500v12M8 10.500c1.200 0 1.800.7 1.800 1.700M16 10.500c-1.200 0-1.800.7-1.800 1.700M8.500 15.500l1.500-.8M15.500 15.500l-1.500-.8" fill="none" stroke="#7a45b5" stroke-width="1.200" stroke-linecap="round"/>',flower:'<circle cx="12" cy="7.800" r="2.900"/><circle cx="16" cy="10.700" r="2.900"/><circle cx="14.500" cy="15.400" r="2.900"/><circle cx="9.500" cy="15.400" r="2.900"/><circle cx="8" cy="10.700" r="2.900"/><circle cx="12" cy="12" r="2" fill="#e27fa8"/>',exit:'<path d="M12.500 7h5v10h-5M13.500 12H6.500M9 9.300L6.300 12 9 14.700" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'};
const TX={sigma:'Σ',brilliant:'!!',great:'!',inacc:'?!',mist:'?',blun:'??',half:'½',mate:'#'},CO={win:'#76b032',exit:'#dc2f2f',mate:'#dc2f2f',half:'#8a8f8b'};
const ico=(k,b)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="${CO[k]||CL[k][2]}"/><g fill="#fff">${TX[k]?`<text x="12" y="17.300" text-anchor="middle" font-family="Barlow,sans-serif" font-weight="800" font-size="15.500">${TX[k]}</text>`:IC[k=='win'?'crown':k]}</g></svg>`;
const BOOK=['e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6','e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O O-O','e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7','e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6','e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4','e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6','e4 e5 Nc3 Nf6 Bc4 Nc6 d3','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3','e4 c5 Nf3 Nc6 Bb5 g6','e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7','e4 e6 d4 d5 exd5 exd5 Nf3 Nf6','e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6','e4 c6 Nf3 d5 exd5 cxd5 d4 Nf6','e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6','e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7','d4 d5 c4 e6 Nc3 Nf6 Nf3 Be7 Bg5 O-O','d4 d5 c4 c6 Nf3 Nf6 Nc3','d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6','d4 d5 Bf4 Nf6 e3 e6 Nf3 c5','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O','d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7','d4 Nf6 Nf3 d5 c4 e6','c4 e5 Nc3 Nf6 Nf3 Nc6','Nf3 d5 d4 Nf6 c4 e6','Nf3 d5 g3 Nf6 Bg2 e6 O-O'];
const inBook=h=>{const s=h.join(' ');return BOOK.some(b=>b==s||b.startsWith(s+' '))};

const W0=()=>({v:2,R:LV.INIZIO,hist:[],g:0,w:0,d:0,l:0,by:{p:0,n:0,b:0,r:0,q:0,k:0},free:0,mate:0,stale:0,castle:[],mem:{},acc:[],moves:0,n:0,ex:{},err:[]});
// Controlla dati salvati o caricati da file: tiene solo quello che ha la forma giusta
function pulisci(d){if(!d||typeof d!='object')return{};const N=(x,z=0)=>Number.isFinite(+x)?+x:z,o={},U=/^[a-h][1-8][a-h][1-8][qrbn]?$/,F=f=>{try{return typeof f=='string'&&f.length<100&&new Chess().validate_fen(f).valid}catch{return false}};
o.R=Math.max(LV.MIN,Math.min(LV.MAX,N(d.R,LV.INIZIO)));for(const k of['g','w','d','l','free','mate','stale','moves','n'])o[k]=Math.max(0,Math.round(N(d[k])));
o.by={};for(const k of'pnbrqk')o.by[k]=Math.max(0,N(d.by?.[k]));const A=x=>(Array.isArray(x)?x:[]).map(y=>N(y));o.castle=A(d.castle).slice(-10);o.acc=A(d.acc).slice(-30);o.hist=A(d.hist).slice(-200);
o.err=(Array.isArray(d.err)?d.err:[]).filter(x=>x&&F(x.f)&&U.test(x.b)).map(x=>({f:x.f,b:x.b,...(U.test(x.u)?{u:x.u}:{})})).slice(-40);
o.mem={};for(const[k,m]of Object.entries(d.mem||{}).slice(-400)){if(typeof m!='object'||!m||k.length>100)continue;const y={};for(const[u,v]of Object.entries(m))if(U.test(u))y[u]={e:N(v?.e),o:N(v?.o)};o.mem[k]=y}
o.ex={};for(const[k,e]of Object.entries(d.ex||{})){if(k=='fin'||k=='open'){o.ex[k]={};for(const i in e)if(/^\d+$/.test(i)&&e[i])o.ex[k][i]=1}else if(PZ[k]){const M=PZ[k].length;o.ex[k]={i:Math.min(M,Math.max(0,Math.round(N(e.i)))),ok:N(e.ok),n:N(e.n),s:N(e.s),ko:A(e.ko).filter(i=>Number.isInteger(i)&&i>=0&&i<M)}}}return o}
let P=W0(),O={e:1,j:1,s:1,m:1};
const loc=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(KEY+k)||'null');localStorage.setItem(KEY+k,JSON.stringify(v))}catch{return null}};
P={...P,...pulisci(loc('p'))};O={...O,...(loc('o')||{})};
function saveP(){P.n=(P.n||0)+1;loc('p',P)}

let eng,cur=null,qe=[],ready=false,dead=false;
function boot(){try{eng=new Worker('vendor/stockfish.js')}catch{dead=true;return}
eng.onerror=()=>{dead=true;say('Il motore non è partito','Ricarica la pagina. Se succede ancora, scrivilo nelle segnalazioni su GitHub.');qe=[];cur=null};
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
if(p){d.insertAdjacentHTML('beforeend',pc(p.color,p.type));if(p.type=='k'&&p.color==g.turn()&&g.in_check()&&!(EX?.k=='stallo'&&EX.st=='play'))d.classList.add('chk')}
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
$('bd').insertAdjacentHTML('beforeend','<svg id="ar" viewBox="0 0 8 8">'+frecce(L,me)+'</svg>')}
const frecce=(L,o)=>L.map(([m,c])=>{const[a,e]=xy(m.slice(0,2),o),[p,q]=xy(m.slice(2,4),o),k=Math.hypot(p-a,q-e),A=Math.atan2(q-e,p-a)*180/Math.PI;return`<path transform="translate(${a+.5} ${e+.5}) rotate(${A})" d="M.32-.1H${k-.38}V-.26L${k} 0L${k-.38} .26V.1H.32Z" fill="${AC[c]}" opacity=".85"/>`}).join('');
// scacchiera ferma, per la schermata principale
function mini(f,L=[],seg=[]){const g=mk(f),o=g.turn();let h='';for(let y=0;y<8;y++)for(let x=0;x<8;x++){const s=o=='w'?'abcdefgh'[x]+(8-y):'abcdefgh'[7-x]+(y+1),p=g.get(s);h+=`<i class="${(x+y)%2?'d':''}${seg.includes(s)?' k':''}">${p?pc(p.color,p.type):''}</i>`}return`<div class="mini" aria-hidden="true">${h}<svg viewBox="0 0 8 8">${frecce(L,o)}</svg></div>`}
function caps(g){if(EX){$('c0').textContent=$('c1').textContent='';return}const n={w:{p:8,n:2,b:2,r:2,q:1},b:{p:8,n:2,b:2,r:2,q:1}},v={w:0,b:0};g.board().flat().forEach(p=>{if(p&&p.type!='k'){n[p.color][p.type]--;v[p.color]+=V[p.type]}});
const opp=me=='w'?'b':'w',f=(id,c,df)=>{$(id).innerHTML='pnbrq'.split('').map(t=>pc(c,t).repeat(Math.max(0,n[c][t]))).join('')+(df>0?`<b>+${df}</b>`:'')};f('c0',me,v[opp]-v[me]);f('c1',opp,v[me]-v[opp])}
function bar(){const e=$('ev'),h=[...H.slice(0,view)].reverse().find(x=>x.w!=null),w=h?h.w:50;e.style.visibility=O.e&&!EX?'':'hidden';const b=$('evb');b.style.height=(me=='w'?w:100-w)+'%';b.style.bottom='0';b.style.top='auto';b.style.background=me=='w'?'#f5f3e8':'#3b3b3b';e.style.background=me=='w'?'#3b3b3b':'#f5f3e8'}
function list(){const m=$('mv');m.textContent='';H.forEach((h,i)=>{const w=fenAt(i).split(' ')[1]=='w';if(w||!i){const s=document.createElement('span');s.textContent=fenAt(i).split(' ')[5]+(w?'.':'…');m.append(s)}
const b=document.createElement('button');b.textContent=ita(h.san)+(h.cls&&O.j&&!['book','best','exc','good'].includes(h.cls)?' '+CL[h.cls][1]:'');if(h.cls&&O.j)b.style.color=BAD(h.cls)?{inacc:'#7d5f00',mist:'#a04f06',skull:'#6b3fa3',brain:'#6b3fa3'}[h.cls]||'#b3261e':{brilliant:'#0b7166',great:'#1f5f9e',sigma:'#5a3b96',flower:'#a0356a',crown:'#0b7166'}[h.cls]||'';b.setAttribute('aria-current',i+1==view);b.onclick=()=>go(i+1);m.append(b);if(i+1==view)requestAnimationFrame(()=>m.scrollLeft=b.offsetLeft-m.offsetLeft-m.clientWidth/2)})}
const ita=s=>s.replace(/[KQRBN]/g,c=>({K:'R',Q:'D',R:'T',B:'A',N:'C'}[c]));
function go(i){view=Math.max(0,Math.min(H.length,i));wipe();const h=H[view-1];if(h?.cls&&O.j){say(ita(h.san)+': '+CL[h.cls][0],h.txt,h.cls);if(h.best&&h.best!=h.uci&&BAD(h.cls)){ar=[[h.best,'g']];view--;draw();view++;list();$('ms').querySelector('p').append(' La freccia verde parte dalla posizione di prima.');return}}draw();list()}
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
const bad=BAD(cls),bm=mk(pre).move({from:best.uci.slice(0,2),to:best.uci.slice(2,4),promotion:best.uci[4]||'q'}),to=s=>`${art(bm.piece)} in ${bm.to}`;let txt,tag=null,red=null;
if(end=='mate')txt='Scacco matto!';
else if(end=='stale')txt='Stallo: il mio re non aveva più mosse e non era sotto scacco. Patta.',tag='stale';
else if(end)txt='Così è patta.';
else if(bad){const r=B[0],rm=mk(g.fen()).move({from:r.uci.slice(0,2),to:r.uci.slice(2,4),promotion:r.uci[4]||'q'}),hit=hs.find(h=>h.sq==rm.to&&h.v>=2);
if(best.mate>0&&best.mate<=3)txt=best.mate==1?`C'era scacco matto: ${to()}.`:`Avevi un matto in ${best.mate}, partendo da ${to()}.`,tag='mate';
else if(r.mate>0&&r.mate<=4)txt=`Così posso darti matto in ${r.mate}. Meglio ${to()}.`,tag='k',red=r.uci;
else if(hit)txt=`Così posso mangiarti ${art(hit.p)} in ${hit.sq} con ${art(rm.piece)}. Meglio ${to()}.`,tag=rm.piece,red=r.uci;
else if(bm.captured&&see(mk(pre),bm.to)>=2)txt=`Potevi mangiare ${art(bm.captured)} in ${bm.to} con ${art(bm.piece)}.`,tag='free';
else txt=`Meglio ${to()}.`}
else txt=cls=='brilliant'?`Lasci lì ${art(big.p)}, ma se la mangio ti va bene lo stesso. Sacrificio vero!`.replace('la mangio',NM[big.p][0]=='la'?'la mangio':'lo mangio'):cls=='great'?'Era l\'unica mossa davvero buona, e l\'hai trovata.':cls=='book'?'Mossa d\'apertura conosciuta.':/O-O/.test(mv.san)?'Re al sicuro e torre in gioco.':got>=3&&see(mk(pre),mv.to)>=2?`${Art(mv.captured)} era lì da prendere, e l'hai vista.`.replace("l'hai vista",NM[mv.captured][0]=='la'?"l'hai vista":"l'hai visto"):cls=='best'?'Avrei giocato la stessa cosa.':cls=='exc'?'Quasi perfetta.':`Va bene. Un po' meglio ${to()}.`;
if(O.m){const r=B[0],q=bad&&red&&hs.find(h=>h.sq==red.slice(2,4));
if(end=='mate')cls='crown';else if(cls=='brilliant'&&r.mate<0)cls='flower',txt=`Sacrifichi ${art(big.p)} e poi è matto forzato. Bellissima.`;else if(cls=='brilliant'&&big.p=='q')cls='sigma',txt='Hai sacrificato la donna, ed è pure giusto!';
else if((cls=='blun'&&r&&r.mate==1)||(end=='stale'&&wb>=80))cls='skull';else if(cls=='blun'&&q&&q.p=='q'&&got<3)cls='brain'}
return{cls,loss,txt,tag,red,best:best.uci,wa}}

const weak=()=>{const t=Object.entries(P.by).filter(x=>x[0]!='k').sort((a,b)=>b[1]-a[1])[0];return t&&t[1]>=2?t[0]:null};
async function pick(B,fen,id){if(FIN)return{uci:B[0].uci};const wb=win(B[0]),g=mk(fen),E=LV.errori(LV.forza(P.R)),mem=P.mem[key(fen)],kn=weak();
if(mem&&!practice&&RND()<.65){const c=Object.entries(mem).filter(([u,m])=>m.e>m.o&&g.moves({verbose:true}).some(x=>x.from+x.to==u.slice(0,2)+u.slice(2,4))).sort((a,b)=>b[1].e-a[1].e)[0];
if(c){const x=B.find(y=>y.uci==c[0]);if(!x||wb-win(x)<25)return{uci:c[0],mem:1}}}
let pe=E.pe;if(wb>75)pe+=.18;if(wb<25)pe*=.35;if(H.length<6)pe*=.3;
if(RND()<pe){const L=await think(fen,Math.min(40,g.moves().length),450);if(id!=gid)return null;const c=L.filter(x=>{const l=wb-win(x);return l>=5&&l<=E.mx&&(E.matti||!(x.mate<0&&x.mate>=-2))});
if(c.length){const w=c.map(x=>P.free>=3&&(()=>{g.move({from:x.uci.slice(0,2),to:x.uci.slice(2,4),promotion:'q'});const h=hangs(g.fen())[0];g.undo();return h&&h.v>=2})()?2.5:1);return{uci:roll(c,w).uci}}}
const tol=E.tol,c=B.filter(x=>wb-win(x)<=tol),w=c.map(x=>{let k=Math.exp(-(wb-win(x))/tol*1.6);if(kn){const m=g.move({from:x.uci.slice(0,2),to:x.uci.slice(2,4),promotion:'q'});if(m){if(m.piece==kn&&!g.in_check()&&hangs(swap(g.fen())).some(h=>h.from==m.to&&h.v>=2))k*=3;g.undo()}}return k});
return{uci:roll(c,w).uci}}
const roll=(c,w)=>{let s=w.reduce((a,b)=>a+b,0)*RND();for(let i=0;i<c.length;i++)if((s-=w[i])<=0)return c[i];return c[0]};

// Prima di dire che una mossa è sbagliata la si riguarda fino a profondità 13 (al massimo 2,5 secondi a volta): la prima occhiata è corta e, su un dispositivo lento, ogni tanto si sbaglia.
async function giudica(L,uci,B,pre,mv){const cl=(L,B)=>{const h=H.pop(),r=classify(L,uci,B,pre,G,mv);H.push(h);return r},r=cl(L,B),id=gid,f=G.fen();
if(!BAD(r.cls)||res(G)||L[0].mate||B[0].mate||(r.loss>=20&&Math.min(L[0].d,B[0].d)>=9))return r;status('Ricontrollo…');
const[a]=await think(pre,1,2500,13);if(id!=gid)return r;const[b]=await think(f,1,2500,12);if(id!=gid||!a||!b)return r;
return cl([a,...L.filter(x=>x.uci!=a.uci&&x.uci!=uci)],[b,...B.filter(x=>x.uci!=b.uci)])}
async function mine(uci){if(EX)return exMove(uci);const id=gid;if(busy||over)return;busy=true;wipe();help=0;const pre=G.fen(),mv=G.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci[4]||'q'});
if(!mv){busy=false;return draw()}uci=mv.from+mv.to+(mv.promotion||'');const h={uci,san:mv.san,fen:G.fen(),me:1};H.push(h);view=H.length;draw(!drag);list();snd(G.in_check()?'x':mv.captured?'c':'m');status('Sto pensando…');
const end=res(G),L=await A;if(id!=gid)return;const B=end?[]:await think(G.fen(),6,700);if(id!=gid)return;
if(L?.length&&(end||B.length)){const r=await giudica(L,uci,B,pre,mv);if(id!=gid)return;Object.assign(h,r);h.w=me=='w'?r.wa:100-r.wa;learn(h,r);
if(live()){if(O.j){if(r.red)ar.push([r.red,'r']);if(r.best!=uci&&BAD(r.cls)&&!r.red)ar=[];say(CL[r.cls][0]+(H.memo&&r.loss<5?', stavolta sì!':''),r.txt+(H.memo?(r.loss<5?' Ti avevo rimesso qui apposta, l\'altra volta avevi sbagliato.':' Qui avevi già sbagliato: ci riproveremo.'):''),r.cls)}else say('Tocca a me','')}
draw();list();store()}
H.memo=0;if(end)return finish(end,'me');
const t0=performance.now(),b=await pick(B,G.fen(),id);if(id!=gid||!b)return;const wt=(O.j&&(BAD(h.cls)||MEME.includes(h.cls)||h.cls=='brilliant'||h.cls=='great')?1300:650)-(performance.now()-t0);if(wt>0)await new Promise(r=>setTimeout(r,wt));if(id!=gid)return;
reply(b,B)}
function reply(b,B){const at=view==H.length,pf=G.fen(),mv=G.move({from:b.uci.slice(0,2),to:b.uci.slice(2,4),promotion:b.uci[4]||'q'}),x=B?.find(y=>y.uci==b.uci),h={uci:mv.from+mv.to+(mv.promotion||''),san:mv.san,fen:G.fen(),pf};
H.push(h);H.memo=b.mem;if(at){view=H.length;wipe();draw(true)}list();snd(G.in_check()?'x':mv.captured?'c':'m');busy=false;const end=res(G);if(end)return finish(end,'bot');
turn(B)}
function turn(B){status('Tocca a te');const id=gid,f=G.fen();A=think(f,5,900);A.then(L=>{if(id!=gid||!L.length||G.fen()!=f)return;const h=H[H.length-1];if(h&&!h.me){const w=win(L[0]);h.w=me=='w'?w:100-w;H.oppGift=B?.length&&w-(100-win(B[0]))>=12;if(live())bar()}store()})}
function learn(h,r){if(practice)return;P.moves++;const bot=H[H.length-2];
if(bot&&!bot.me&&bot.pf){const k=key(bot.pf),m=P.mem[k]||{},x=m[bot.uci]||{e:0,o:0};if(r.loss>=10){x.e++;m[bot.uci]=x;P.mem[k]=m}else if(m[bot.uci]&&r.loss<5){x.o++;m[bot.uci]=x;P.mem[k]=m}const ks=Object.keys(P.mem);if(ks.length>400)delete P.mem[ks[0]]}
if(r.loss>=5||r.cls=='miss'){if(r.tag=='free')P.free++;else if(r.tag=='mate')P.mate++;else if(r.tag=='stale')P.stale++;else if(P.by[r.tag]!=null)P.by[r.tag]++}
if(r.loss>=10||r.cls=='miss'){const f=fenAt(H.length-1);P.err=[...(P.err||[]).filter(x=>key(x.f)!=key(f)),{f,b:r.best,u:h.uci}].slice(-40)}
if(r.loss>=5||r.cls=='miss')lost.push(r.loss);
if(/O-O/.test(h.san))P.castle=[...P.castle,Math.ceil(H.length/2)].slice(-10);saveP()}

const WHY={mate:'scacco matto',stale:'stallo',mat:'pezzi insufficienti',rep:'posizione ripetuta tre volte','50':'cinquanta mosse senza progressi',res:'abbandono'};
function facts(){const o=[],t=weak();if(t)o.push(`Ti sfuggono soprattutto gli attacchi con ${art(t)}: ${P.by[t]} volte finora. Ombra te ne farà vedere di più.`);if(P.free>=2)o.push(`Hai lasciato lì ${P.free} pezzi che potevi mangiare. Ogni tanto Ombra te ne lascerà uno apposta.`);if(P.mate>=1)o.push(`Matti vicini non visti: ${P.mate}.`);if(P.stale)o.push(`Stalli regalati: ${P.stale}.`);
if(P.castle.length>1)o.push(`Di solito arrocchi alla mossa ${Math.round(P.castle.reduce((a,b)=>a+b)/P.castle.length)}.`);const n=Object.keys(P.mem).length;if(n)o.push(`Ombra ricorda ${n} posizion${n==1?'e':'i'} dove hai sbagliato, e proverà a riportartici.`);return o}
function memo(){$('op').textContent=!EX&&!practice&&P.g?`${P.w}V ${P.d}P ${P.l}S`:''}
function finish(end,by){over=end;busy=false;const w=end=='mate'?by=='me':end=='res'?false:null,sc=w===null?.5:w?1:0,U=H.filter(h=>h.me&&h.cls),was=P.R;H.res={w:w===null?null:w?me:me=='w'?'b':'w',end};if(FIN&&w){exSt('fin')[FIN.i]=1;saveP()}snd('e');
const AL=U.filter(h=>!(h.loss>=5||h.cls=='miss')).map(h=>h.loss).concat(practice?U.filter(h=>h.loss>=5||h.cls=='miss').map(h=>h.loss):lost),acc=AL.length?AL.reduce((s,l)=>s+Math.max(0,Math.min(100,103.1668*Math.exp(-.04354*l)-3.1669)),0)/AL.length:0;
const conta=!practice&&(end!='res'||H.length>=8);if(conta){P.g++;P[w===null?'d':w?'w':'l']++;P.R=LV.nuovo(P.R,sc,P.g-1,cheat);P.hist=[...(P.hist.length?P.hist:[was]),P.R].slice(-200);P.acc=[...P.acc,Math.round(acc)].slice(-30);saveP();}
status('Finita');if(!practice)keep(null);memo();list();
const e=$('end'),bad=U.filter(h=>h.loss>=8).sort((a,b)=>b.loss-a.loss)[0],n=c=>U.filter(h=>h.cls==c).length,f=facts();
e.innerHTML=`<h2>${w===null?'Patta':w?'Hai vinto!':'Ho vinto io'}</h2><p>Per ${WHY[end]}. Precisione: <b>${Math.round(acc)}%</b>${cheat?`, con ${cheat} ${cheat==1?'aiuto':'aiuti'}`:''}.</p><div class="kc">${Object.entries(CL).filter(([k])=>!MEME.includes(k)||n(k)).map(([k,c])=>`<div>${ico(k)}${c[0]}<b>${n(k)}</b></div>`).join('')}</div>${practice?`<p>${FIN?w?'Finale chiuso!':end=='stale'?'Attento allo stallo: prima di muovere guarda se il re ha ancora una casella.':'Riprova, è un finale che si vince sempre.':'Era un allenamento: non conta per il livello.'}</p>`:`<p>Stavo giocando a circa <b>${Math.round(was/10)*10}</b>. ${P.R>was+5?`La prossima volta salgo a ${Math.round(P.R/10)*10}.`:P.R<was-5?`La prossima volta scendo a ${Math.round(P.R/10)*10}.`:'Resto a questo livello.'}${!conta?' Hai abbandonato subito: non conta.':cheat>2?' Con tanti aiuti la partita non conta per il livello.':cheat?' Con gli aiuti conta la metà.':''}</p>${f.length?'<p><b>Cosa sa Ombra di te</b></p><ul>'+f.map(x=>`<li>${x}</li>`).join('')+'</ul>':''}`}<div class="ac">${practice?'<button id="ea" class="go">Riprova</button><button id="eb">Menu</button>':`<button id="ea" class="go">${me=='w'?'Rivincita col nero':'Rivincita col bianco'}</button><button id="eb">Stesso colore</button>`}${bad?'<button id="ec">Riprova l\'errore più grosso</button>':''}<button id="ed">Copia PGN</button></div>`;
e.hidden=false;const c=me,F=FIN,f0=H.f0;$('ea').onclick=()=>F?final(F.i):practice?start(c,f0):start(c=='w'?'b':'w');$('eb').onclick=()=>practice?home():start(c);if(bad)$('ec').onclick=()=>{const i=H.indexOf(bad);start(c,fenAt(i))};$('ed').onclick=copy;
if(!('me'==by&&w))say(w===null?'Patta':'Ho vinto io','Per '+WHY[end]+'. Usa le frecce per rivedere la partita.');draw();if(innerWidth<900)e.scrollIntoView({behavior:'smooth',block:'nearest'})}
function pgn(){let s='';H.forEach((h,i)=>{const f=fenAt(i).split(' ');if(f[1]=='w')s+=f[5]+'. ';else if(!i)s+=f[5]+'... ';s+=h.san+' '});const m=H.length&&mk(H[H.length-1].fen);return s+(over?over=='mate'?(m.turn()=='w'?'0-1':'1-0'):over=='res'?(me=='w'?'0-1':'1-0'):'1/2-1/2':'*')}
async function copy(e){const b=e.target,t=b.textContent;try{await navigator.clipboard.writeText(pgn());b.textContent='Copiato'}catch{b.textContent='Non riesco a copiare'}setTimeout(()=>b.textContent=t,1500)}
async function start(c,f0,fin){const id=++gid;EX=null;FIN=fin||null;show('play');me=c;H=[];H.f0=f0||null;G=mk(f0);view=0;over='';busy=false;wipe();help=0;cheat=0;lost=[];practice=!!f0;A=null;halt();$('end').hidden=true;scrollTo(0,0);if(!f0)keep(null);
draw();list();memo();if(FIN)say(FIN.n,FIN.t);else if(f0)say('Riproviamo qui','È la posizione del tuo errore più grosso. Stavolta cosa giochi?');else say(c=='w'?'Muovi tu':'Comincio io',P.g?'Mi ricordo come giochi.':'Non ti conosco ancora: gioca normale, ti studio mentre giochiamo.');
if(G.turn()==me)turn();else first(id)}
async function first(id){busy=true;status('Sto pensando…');const B=await think(G.fen(),6,500);if(id!=gid)return;const b=await pick(B,G.fen(),id);if(id==gid&&b)reply(b,B)}
function resume(s){EX=FIN=null;practice=false;over='';busy=false;wipe();$('end').hidden=true;show('play');me=s.me;H=s.h;G=mk();const c=mk();H.forEach((h,i)=>{h.me=(i%2==0)==(me=='w')?1:0;if(!h.me)h.pf=c.fen();c.move({from:h.uci.slice(0,2),to:h.uci.slice(2,4),promotion:h.uci[4]||'q'})});G=c;cheat=s.cheat||0;lost=s.lost||H.filter(h=>h.me&&(h.loss>=5||h.cls=='miss')).map(h=>h.loss);view=H.length;gid++;draw();list();memo();say('Bentornato','La partita è rimasta dove l\'avevi lasciata.');if(G.turn()==me)turn();else first(gid)}

function promo(m){const o=document.createElement('div');o.id='pr';o.innerHTML=['q','r','b','n'].map(t=>`<button data-t="${t}" aria-label="${NM[t][1]}">${pc(me,t)}</button>`).join('');o.onclick=e=>{const b=e.target.closest('button');e.stopPropagation();o.remove();if(b)mine(m+b.dataset.t);else draw()};o.addEventListener('pointerdown',e=>e.stopPropagation());o.querySelectorAll('svg').forEach(s=>s.style.cssText='width:100%;height:100%');$('bd').append(o)}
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
if(help==1){if(!practice)cheat++;const t=G.in_check()?[]:hangs(swap(G.fen())),f=hangs(G.fen());thr=t.map(x=>x.sq);const a=[];if(G.in_check())a.push('Sei sotto scacco: scappa, copriti o mangia chi ti attacca.');if(t[0])a.push(`In arancione i tuoi pezzi in pericolo. Il primo da guardare è ${art(t[0].p)} in ${t[0].sq}, attaccat${NM[t[0].p][0]=='la'?'a':'o'} da ${art(t[0].by)} in ${t[0].from}.`);else if(!G.in_check())a.push('Nessun tuo pezzo è in pericolo adesso.');if(f[0]&&f[0].v>=2)a.push('E c\'è qualcosa di mio che puoi mangiare.');draw();return say('Cosa sta succedendo',a.join(' '))}
const id=gid,L=await A;if(id!=gid||!L?.length)return;const m=L[0].uci;if(help==2){thr=[m.slice(0,2)];draw();say('Quale pezzo',`Guarda ${art(G.get(m.slice(0,2)).type)} in ${m.slice(0,2)}. Dove lo porteresti?`)}else{ar=[[m,'g']];draw();say('La mossa migliore',`Segui la freccia: ${m.slice(2,4)}.`)}};
$('un').onclick=()=>{if(pen){MK={a:[],s:[]};return draw()}if(!H.length||(over&&!practice&&over!='')||(H.length==1&&me=='b'))return over?say('Partita finita','Puoi riprovare l\'errore più grosso qui sotto, oppure ricominciare.'):0;const id=++gid;halt();do{H.pop();G.undo()}while(H.length&&G.turn()!=me);over='';busy=false;view=H.length;wipe();help=0;H.memo=0;H.res=null;if(!practice)cheat++;$('end').hidden=true;draw();list();say('Mossa annullata','Riprova.');store();if(G.turn()==me)turn();else first(id)};
$('pv').onclick=()=>go(view-1);$('nx').onclick=()=>go(view+1);
function setPen(v){pen=v;for(const i of['fr','xf'])$(i).setAttribute('aria-pressed',v);$('un').querySelector('span').textContent=v?'Pulisci':'Annulla'}
$('fr').onclick=$('xf').onclick=()=>{setPen(!pen);if(pen)say('Disegna','Trascina per una freccia, tocca per una casella rossa. Tocca ancora Frecce per tornare a muovere.')};
function show(v){const c=v=='home';$('home').hidden=!c;$('play').hidden=c;document.body.classList.toggle('gioco',!c);$('top').classList.toggle('tutto',!c||tab!='oggi');$('an').hidden=EX?.k!='stallo';$('cg').hidden=!!EX;$('cx').hidden=!EX;$('mv').hidden=!!EX;$('go').hidden=true;$('nm').textContent=EX?EX.n:FIN?FIN.n:'Ombra';$('op').textContent='';setPen(false)}
const KD={stallo:['Stallo o matto?','k'],m1:['Matto in 1','q'],m2:['Matto in 2','r'],king:['Dove va il re?','k'],hang:['Cosa è in pericolo?','b'],free:['Pezzi gratis','p'],fork:['Forchette','n']},ML={stallo:'Che posizione è? Guarda se il re è sotto scacco e se c\'è almeno una mossa.',m1:'Trova lo scacco matto in una mossa.',m2:'Matto in due mosse. Trova la prima.',king:'Tocca tutte le caselle dove il re può andare, poi Conferma.',hang:'Un tuo pezzo può essere mangiato gratis. Toccalo.',free:'C\'è un pezzo che puoi mangiare senza rimetterci. Prendilo.',fork:'Una mossa attacca due pezzi insieme. Trovala.',err:'Qui avevi sbagliato in partita. Cosa giochi adesso?'};
const exSt=k=>P.ex[k]=P.ex[k]||(k=='fin'||k=='open'?{}:{i:0,ok:0,n:0,s:0,ko:[]});
const FINS=[['La scala (due torri)','Due torri e re contro re. Chiudilo una riga alla volta.','RR'],['Donna e re','Stringi il re con la donna, porta il tuo re, poi matto. Occhio allo stallo.','Q'],['Torre e re','Il più lungo: torre che taglia, re che spinge.','R'],['Pedone da promuovere','Accompagna il pedone col re fino in fondo, poi dai matto.','P']];
const LES=[['Italiana, col bianco','w',[['e4','Il pedone prende il centro e apre la strada ad alfiere e donna.'],['e5'],['Nf3','Esce il cavallo e attacca il pedone in e5.'],['Nc6'],['Bc4','L\'alfiere guarda f7, il punto debole del nero.'],['Bc5'],['O-O','Re al sicuro, subito.'],['Nf6'],['d3','Protegge e4 e libera l\'altro alfiere.'],['d6'],['h3','Così il suo alfiere non può venire in g4 a inchiodarti il cavallo.'],['O-O']]],
['Se risponde pedone in d5','w',[['e4','Si parte uguale.'],['d5'],['exd5','Mangialo. Qui l\'alfiere in c4 non va, il pedone lo caccerebbe.'],['Qxd5'],['Nc3','Esce il cavallo e attacca la donna: guadagni una mossa.'],['Qa5'],['d4','Adesso il centro è tuo.'],['Nf6'],['Nf3','Un altro pezzo fuori. Poi alfiere e arrocco.']]],
['Col nero, contro e4','b',[['e4'],['e5','Prendi anche tu un pezzo di centro.'],['Nf3'],['Nc6','Protegge il pedone in e5.'],['Bc4'],['Nf6','Esce un pezzo e attacca il suo pedone in e4.'],['d3'],['Bc5','L\'alfiere esce e lascia libero l\'arrocco.'],['O-O'],['O-O','Re al sicuro.']]],
['Fermare il matto del barbiere','b',[['e4'],['e5','Normale.'],['Qh5'],['Nc6','La donna attacca e5: il cavallo lo protegge.'],['Bc4'],['g6','Donna e alfiere puntano f7: era quasi matto! Il pedone caccia la donna.'],['Qf3'],['Nf6','Riprovava il matto in f7: il cavallo chiude la strada.']]],
["Centro con la donna","w",[["e4","Il solito inizio: centro."],["e5"],["d4","Lo sfidi subito al centro."],["exd4"],["Qxd4","Riprendi con la donna. È forte, ma esce presto: può essere cacciata."],["Nc6"],["Qa4","Ecco il cavallo che la caccia. La sposti di lato, al sicuro, e guardi il cavallo in c6."],["Nf6"],["Nc3","Protegge il pedone in e4. Da adesso basta donna: fuori gli altri pezzi."],["Bc5"],["Nf3","Esce un altro pezzo."],["O-O"],["Bg5","L'alfiere inchioda il cavallo alla sua donna. Poi arrocchi lungo."]]],
["Scozzese","w",[["e4","Centro."],["e5"],["Nf3","Il cavallo attacca il pedone in e5."],["Nc6"],["d4","Apri il centro. Rispetto a quella della donna, qui hai già un pezzo fuori."],["exd4"],["Nxd4","Riprendi col cavallo, così la donna resta a casa."],["Nf6"],["Nc3","Protegge e4! Il pedone in c3 invece lo lascerebbe da solo."],["Bb4"],["Nxc6","Cambi i cavalli, così il tuo in d4 non è più un problema."],["bxc6"],["Bd3","Protegge ancora e4 e libera l'arrocco."],["O-O"],["O-O","Re al sicuro."]]],
["Se risponde pedone in c5 (Siciliana)","w",[["e4","Centro."],["c5"],["Nf3","Prepari d4."],["d6"],["d4","Apri il centro."],["cxd4"],["Nxd4","Riprendi col cavallo."],["Nf6"],["Nc3","Protegge e4."],["a6"],["Be2","Tranquillo: prepari l'arrocco."],["e6"],["O-O","Re al sicuro e pezzi fuori."]]],
["Londra","w",[["d4","Il pedone di donna. Facile da ricordare: giochi quasi sempre le stesse mosse."],["d5"],["Bf4","L'alfiere esce prima di chiudergli la strada con e3."],["Nf6"],["e3","Protegge d4 e fa una catena solida."],["e6"],["Nf3","Cavallo al suo posto."],["Bd6"],["Bg3","Se te lo mangia, riprendi col pedone in h e apri la strada alla torre."],["O-O"],["Bd3","Punta verso il suo re."],["c5"],["c3","La piramide: b2, c3, d4 si proteggono a vicenda."]]],
["Gambetto di donna","w",[["d4","Centro."],["d5"],["c4","Offri un pedone per attaccare il suo centro. Se lo mangia, di solito lo riprendi."],["e6"],["Nc3","Più pressione su d5."],["Nf6"],["Bg5","Inchiodi il cavallo alla donna."],["Be7"],["e3","Solido, e apre l'altro alfiere."],["O-O"],["Nf3","Manca solo alfiere e arrocco."]]],
["Punire il Gambetto Englund","w",[["d4","Centro."],["e5"],["dxe5","Te lo regala: mangialo."],["Nc6"],["Nf3","Protegge il pedone in e5."],["Qe7"],["Bf4","Lo protegge ancora. Occhio, adesso arriva la trappola."],["Qb4+"],["Bd2","Pari lo scacco. La donna guarda anche b2."],["Qxb2"],["Nc3","Questa! L'alfiere in c3 perderebbe la donna: lui lo inchioda con alfiere in b4. Col cavallo invece stai benissimo."]]],
["Scandinava, contro e4","b",[["e4"],["d5","Lo attacchi subito al centro."],["exd5"],["Qxd5","Riprendi con la donna."],["Nc3"],["Qa5","Il cavallo la caccia, tu la sposti di lato. La stessa idea del centro con la donna, ma col nero."],["d4"],["Nf6","Adesso basta donna: fuori i pezzi."],["Nf3"],["c6","Dà alla donna una via di fuga e tiene lontano l'alfiere da b5."],["Bc4"],["Bf5","L'alfiere esce prima di chiuderlo con e6."],["Bd2"],["e6","Catena solida, e libera l'altro alfiere."]]],
["Contro pedone in d4","b",[["d4"],["d5","Prendi anche tu il centro."],["c4"],["e6","Proteggi d5. Non serve mangiare in c4."],["Nc3"],["Nf6","Altro difensore di d5."],["Bg5"],["Be7","Togli l'inchiodatura al cavallo."],["e3"],["O-O","Re al sicuro."],["Nf3"],["h6","Chiedi all'alfiere cosa vuole fare."]]]];
const GH=x=>`<svg class="gh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a8 8 0 0 0-8 8v12l3-2.5L9.5 22l2.5-2.5L14.5 22 17 19.5 20 22V10a8 8 0 0 0-8-8Z" fill="${x||'#fff'}"/><circle cx="9" cy="10.5" r="1.6" fill="#14213d"/><circle cx="15" cy="10.5" r="1.6" fill="#14213d"/></svg>`;
const tile=(id,p,a,b,v=0,x='')=>`<button data-k="${id}" class="${x}"><svg viewBox="0 0 45 45" aria-hidden="true"><use href="#p${p}"/></svg><span><b>${a}</b><small>${b}</small></span><u aria-hidden="true"><i style="width:${Math.round(v*100)}%"></i></u></button>`;
const fatti=k=>{const e=exSt(k),N=PZ[k].length;return tile(k,'w'+KD[k][1],KD[k][0],e.n?`${Math.min(e.i,N)} di ${N}${e.ko.length?`, ${e.ko.length} da rifare`:''}`:k=='stallo'?'Nuovo':`${N} esercizi`,Math.min(e.i,N)/N,k=='stallo'&&!e.n?'new':'')};
const quanti=(k,n)=>Object.keys(exSt(k)).length/n,liv=x=>Math.round(x/10)*10,uno=(n,a,b)=>n==1?a:b;
function barre(){const L=Object.entries(P.by).filter(x=>x[0]!='k'&&x[1]).sort((a,b)=>b[1]-a[1]).slice(0,3),m=L[0]?.[1];return L.length?`<h2>Attacchi che ti sfuggono</h2>${L.map(([t,v],i)=>`<div class="rw${i?'':' top'}"><p><span>${NM[t][1][0].toUpperCase()+NM[t][1].slice(1)}</span><span>${v}</span></p><u><i style="width:${v/m*100}%"></i></u></div>`).join('')}`:''}
let tab='oggi';
const VISTE={
oggi(){const s=loc('g'),on=s?.h?.length,E=P.err||[],e=E[0];let sx;
if(e){let giocata='';if(e.u){const m=mk(e.f).move(PL(e.u));if(m)giocata=ita(m.san)}
sx=`<h1>Rifai i tuoi errori</h1><p class="sub">${E.length} ${uno(E.length,'posizione presa','posizioni prese')} dalle tue partite.</p><div class="er">${mini(e.f,giocata?[[e.u.slice(0,4),'r']]:[],giocata?[e.u.slice(2,4)]:[])}<div><p class="qq">${giocata?`Qui avevi giocato <b>${giocata}</b>. `:''}Tocca al ${e.f.split(' ')[1]=='w'?'bianco':'nero'}: trova di meglio.</p>${barre()}<button class="go" data-k="err">Trova la mossa</button></div></div>`}
else{const q=exSt('stallo'),i=Math.min(q.ko[0]??q.i,PZ.stallo.length-1),x=PZ.stallo[i];
sx=`<h1>Stallo o matto?</h1><p class="sub">${P.g?'Nessun errore da rifare: bravo! Intanto prova questa.':'Dopo la prima partita, qui trovi i tuoi errori da rifare.'}</p><div class="er">${mini(x.f)}<div><p class="qq">Tocca al ${x.f.split(' ')[1]=='w'?'bianco':'nero'}. È scacco matto, è stallo, o può ancora muovere?</p>${barre()}<button class="go" data-k="stallo">Rispondi</button></div></div>`}
return`<div class="oggi"><section class="lf">${sx}</section><section class="rt">${GH()}<div class="tt"><h2>Gioca contro Ombra</h2><p>${P.g?'Al tuo livello, e ti riporta dove hai sbagliato.':'Si adatta al tuo livello e impara dai tuoi errori.'}</p></div>
<div class="sc"><div><b>${liv(P.R)}</b><small>Livello</small></div><div><b>${P.w}</b><small>${uno(P.w,'Vinta','Vinte')}</small></div><div><b>${P.l}</b><small>${uno(P.l,'Persa','Perse')}</small></div></div>
<div class="co">${on?'<button class="gia" data-k="res">Continua</button><button class="nero" data-k="giveup">Abbandona</button>':'<button class="bianco" data-k="w">Col bianco</button><button class="nero" data-k="b">Col nero</button>'}</div></section>
<section class="st"><h2>Allenati su una cosa sola</h2><div class="tl">${fatti('stallo')+fatti('m1')+fatti('m2')+fatti('fork')+tile('es-fin','wb','Finali',`${Object.keys(exSt('fin')).length} di ${FINS.length}`,quanti('fin',FINS.length))+tile('ap','wp','Aperture',`${Object.keys(exSt('open')).length} di ${LES.length}`,quanti('open',LES.length))}</div></section></div>`},
es(){const n=(P.err||[]).length;return`<div class="pag"><h1>Esercizi</h1><p class="sub">Quelli che sbagli tornano dopo un po'.</p><div class="tl">${Object.keys(KD).map(fatti).join('')+tile('err','bp','I miei errori',n?`${n} da sistemare`:'Prima gioca una partita')+tile('mix','bq','Misto','Un po\' di tutto')}</div>
<h2 id="finali">Finali</h2><p class="sub">Vincili contro Ombra, che qui gioca al massimo.</p><div class="el">${FINS.map((x,i)=>riga('fin'+i,['wr','wq','wr','wp'][i],x[0],x[1],exSt('fin')[i]&&'Vinto')).join('')}</div></div>`},
ap(){const G=c=>`<div class="el">${LES.map((x,i)=>x[1]==c?riga('open'+i,c+'n',x[0],x[2].filter((_,j)=>(j%2==0)==(c=='w')).length+' mosse tue',exSt('open')[i]&&'Imparata'):'').join('')}</div>`;return`<div class="pag"><h1>Aperture</h1><p class="sub">Indovina la mossa. Se sbagli, una freccia ti mostra quella giusta.</p><h2>Col bianco</h2>${G('w')}<h2>Col nero</h2>${G('b')}</div>`},
pr(){const h=P.hist||[],f=facts();return`<div class="pag"><h1>Progressi</h1><div class="pr"><div class="sc"><div><b>${liv(P.R)}</b><small>Livello</small></div><div><b>${P.w}</b><small>${uno(P.w,'Vinta','Vinte')}</small></div><div><b>${P.d}</b><small>${uno(P.d,'Patta','Patte')}</small></div><div><b>${P.l}</b><small>${uno(P.l,'Persa','Perse')}</small></div></div>${linea(h)}
<p class="nota">Il livello serve a confrontarti con te stesso e a scegliere quanto deve essere forte Ombra. Non è un Elo ufficiale e non corrisponde ai punti di altri siti.</p></div>
<div class="due"><section>${barre()||'<h2>I tuoi errori</h2><p>Gioca una partita e qui vedrai quali attacchi ti sfuggono.</p>'}</section><section><h2>Cosa sa Ombra di te</h2>${f.length?f.map(x=>`<p>${x}</p>`).join(''):'<p>Ancora poco: gioca qualche partita.</p>'}</section></div>
<h2>Impostazioni</h2><div class="set">${[['e','Barra del vantaggio'],['j','Giudizio su ogni mossa'],['m','Giudizi scherzosi (teschio, cervello, corona)'],['s','Suoni']].map(([k,l])=>`<label><input type="checkbox" data-o="${k}"${O[k]?' checked':''}>${l}</label>`).join('')}</div>
<h2>I tuoi dati</h2><p class="nota">Restano solo su questo dispositivo. Salva una copia se cambi telefono o svuoti il browser.</p><div class="dati"><button data-k="salva">Salva una copia</button><button data-k="carica">Carica una copia</button><button data-k="azzera">Ricomincia da zero</button><input type="file" id="fl" accept="application/json,.json" hidden></div><p id="dm" aria-live="polite"></p>
<footer>Codice libero (<a href="LICENSE">GPL 3</a>) su <a href="https://github.com/duebranch/palestra-scacchi">GitHub</a>. Motore: <a href="https://github.com/niklasf/stockfish.js">Stockfish</a> (GPL 3). Regole: <a href="https://github.com/jhlywa/chess.js">chess.js</a> (BSD). Pezzi: <a href="https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces">Colin M.L. Burnett</a> (CC BY-SA 3.0). Caratteri: Barlow (OFL).</footer></div>`}};
const riga=(k,p,a,b,ok)=>`<button data-k="${k}"><svg viewBox="0 0 45 45" aria-hidden="true"><use href="#p${p}"/></svg><span><b>${a}</b><small>${b}</small></span>${ok?`<em>${ok}</em>`:''}</button>`;
function linea(h){if(h.length<2)return'<p>Dopo la prima partita qui vedrai come cambia il tuo livello.</p>';const a=Math.min(...h)-40,b=Math.max(...h)+40,X=i=>i/(h.length-1)*600,Y=v=>150-(v-a)/(b-a)*150;
return`<svg class="gr1" viewBox="-6 -8 612 166" role="img" aria-label="Livello dopo ogni partita, da ${liv(h[0])} a ${liv(h.at(-1))}"><path d="M0 150H600" stroke="#c9d2e6" stroke-width="2"/><polyline points="${h.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ')}" fill="none" stroke="#1d49c4" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="600" cy="${Y(h.at(-1))}" r="6" fill="#e2622b"/></svg><p class="gl"><span>Inizio: ${liv(h[0])}</span><span>Adesso: ${liv(h.at(-1))}</span></p>`}
function home(t){const g0=!$('play').hidden&&!EX&&!practice&&!over&&H.length;if(g0)store();gid++;halt();busy=false;EX=FIN=null;if(t)tab=t;show('home');$('home').innerHTML=VISTE[tab]();$('top').classList.toggle('tutto',tab!='oggi');document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-current',b.dataset.t==tab?'page':'false'));scrollTo(0,0)}
for(const n of document.querySelectorAll('[data-t]'))n.onclick=()=>home(n.dataset.t);
function salva(){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify({app:'palestra-scacchi',v:2,p:P})],{type:'application/json'}));a.href=u;a.download='palestra-scacchi.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)}
let sicuro=0;
$('home').onchange=async e=>{const k=e.target.dataset.o;if(k){O[k]=e.target.checked?1:0;return loc('o',O)}
if(e.target.id=='fl'){const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(d?.app!='palestra-scacchi'||!d.p)throw 0;P={...W0(),...pulisci(d.p)};saveP();home();$('dm').textContent='Copia caricata.'}catch{$('dm').textContent='Questo file non è una copia della Palestra.'}}};
$('home').onclick=e=>{const b=e.target.closest('button'),k=b?.dataset.k;if(!k)return;
if(k=='w'||k=='b')start(k);else if(k=='res')resume(loc('g'));else if(k=='giveup'){resume(loc('g'));gid++;halt();finish('res')}else if(k=='es-fin'){home('es');$('finali').scrollIntoView()}else if(VISTE[k])home(k);else if(/^fin\d/.test(k))final(+k[3]);else if(/^open\d/.test(k))lesson(+k.slice(4));
else if(k=='salva')salva();else if(k=='carica')$('fl').click();else if(k=='azzera'){if(!sicuro){sicuro=1;b.textContent='Cancello tutto? Tocca ancora';setTimeout(()=>{sicuro=0;if(b.isConnected)b.textContent='Ricomincia da zero'},4000)}else{sicuro=0;P=W0();saveP();loc('g',null);home();$('dm').textContent='Tutto cancellato.'}}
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
const wh=(g,s)=>`${art(g.get(s).type)} in ${s}`;

function exNext(k){let q=k;if(k=='mix'){const a=Object.keys(KD);q=a[Math.floor(RND()*a.length)]}
if(q=='err'){if(!P.err.length)return home();return exLoad(q,0,k)}
const e=exSt(q),N=PZ[q].length,l=EX?.k==q?EX.i:-1,c=e.ko.filter(i=>i!=l);if(e.i>=N&&!e.ko.length)e.i=0;exLoad(q,c.length&&(e.n%4==3||e.i>=N)?c[0]:e.i>=N?e.ko[0]:e.i,k)}
function exLoad(k,i,from){gid++;halt();const p=k=='err'?P.err[i]:PZ[k][i];EX={k,i,p,from:from||k,st:'play',first:true,step:0,hint:0,n:k=='err'?'I miei errori':KD[k][0],tap:k=='hang'||k=='king'||k=='stallo',set:k=='king'?new Set():null};FIN=null;practice=true;exBoard(p.f);show('play');
const e=k=='err'?null:exSt(k);status(k=='err'?`${P.err.length} rimasti`:`${i+1} di ${PZ[k].length}${e.s>1?`, ${e.s} di fila`:''}`);say(ML[k].split('.')[0]+'.',ML[k].split('.').slice(1).join('.').trim()||`${me=='w'?'Muove il bianco':'Muove il nero'}: sei tu, in basso.`);if(k=='stallo')say(`Tocca al ${me=='w'?'bianco':'nero'}. Che posizione è?`,'Il re è sotto scacco? C\'è almeno una mossa?');if(k=='king')goBtn('Conferma',kingCheck);scrollTo(0,0)}
function exBoard(f){me=f.split(' ')[1];H=[];H.f0=f;G=mk(f);view=0;over='';busy=false;wipe();draw();$('end').hidden=true}
function goBtn(t,f){$('go').hidden=!t;$('go').textContent=t||'';$('go').onclick=f}
function score(ok){if(!EX.first||EX.k=='les')return;EX.first=false;const k=EX.k;if(k=='err'){if(ok&&!EX.hint)P.err.splice(EX.i,1);else P.err.push(P.err.splice(EX.i,1)[0]);return saveP()}
const e=exSt(k);e.n++;if(EX.i==e.i)e.i++;e.ko=e.ko.filter(x=>x!=EX.i);if(ok&&EX.hint<2){e.ok++;e.s++}else{e.s=0;e.ko.push(EX.i)}saveP()}
function exOk(t,b,c){EX.st='ok';score(true);if(H.length)H[H.length-1].cls=c||'best';snd('e');say(t,b,c||'best');draw();goBtn('Prossimo',()=>exNext(EX.from))}
function exBad(t,b){EX.st='bad';score(false);if(H.length)H[H.length-1].cls='blun';say(t,b,'blun');draw();const f=EX.p.f;goBtn('Riprova',()=>{exBoard(f);EX.st='play';EX.step=0;goBtn();say(ML[EX.k].split('.')[0]+'.','Riprova con calma.')})}
function push(mv){H.push({uci:mv.from+mv.to+(mv.promotion||''),san:mv.san,fen:G.fen()});view=H.length;snd(G.in_check()?'x':mv.captured?'c':'m')}
const PL=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||'q'});
function why(){const o=G.turn(),K=G.board().flat().map((p,i)=>p&&p.type=='k'&&p.color==o?'abcdefgh'[i%8]+(8-(i>>3)):0).find(Boolean),last=H[H.length-1].uci.slice(2,4);if(G.in_stalemate())return'È stallo: il re non è sotto scacco ma non può muoversi. Patta!';if(!G.in_check())return'Il re non è nemmeno sotto scacco.';
const M=G.moves({verbose:true}),c=M.find(m=>m.to==last&&m.captured),e=M.find(m=>m.piece=='k'),b=M[0];if(c){ar=[[c.from+c.to,'r']];return`È scacco, ma ${art(c.piece)} in ${c.from} ti mangia.`}if(e){ar=[[e.from+e.to,'r']];return`È scacco, ma il re scappa in ${e.to}.`}ar=[[b.from+b.to,'r']];return`È scacco, ma si copre con ${art(b.piece)} in ${b.to}.`}
async function exMove(uci){if(EX.st!='play'||busy)return;const X=EX,k=X.k,pre=G.fen(),mv=G.move(PL(uci));if(!mv)return draw();wipe();uci=mv.from+mv.to;push(mv);draw(!drag);
if(k=='m1')return G.in_checkmate()?exOk('Scacco matto!','Nessuna casella, nessuno che copre, nessuno che mangia.','crown'):exBad('Non è matto',why());
if(k=='m2'){if(G.in_checkmate())return exOk('Scacco matto!','','crown');if(X.step==0){if(uci!=X.p.k.slice(0,4)&&(G.game_over()||G.moves({verbose:true}).some(m=>{G.move(m);const x=!mateIn1(G);G.undo();return x}))){const e=G.moves({verbose:true}).find(m=>{G.move(m);const x=!mateIn1(G);G.undo();return x});if(e)ar=[[e.from+e.to,'r']];return exBad('Non è questa',G.in_stalemate()?'È stallo: patta!':e?`Lui gioca ${art(e.piece)} in ${e.to} e non hai il matto. Cerca una mossa che gli tolga caselle.`:'Cerca una mossa che gli lasci pochissime risposte.')}
X.step=1;H[0].cls='great';say('Giusto!','Adesso chiudi.','great');draw();busy=true;const id=gid;await new Promise(r=>setTimeout(r,700));if(id!=gid)return;busy=false;const m=G.move(PL(X.p.r))||G.move(G.moves()[0]);push(m);H[0].cls='great';return draw(true)}return exBad('Quasi',why())}
if(k=='free'){if(uci==X.p.k.slice(0,4))return exOk('Preso!',`${Art(mv.captured)} non aveva difese buone.`);if(mv.to==X.p.k.slice(2,4))return exBad('Bersaglio giusto, pezzo sbagliato','Prendilo con un altro pezzo.');const h=hangs(G.fen()).find(h=>h.v>=2);if(h){ar=[[h.from+h.sq,'r']];return exBad('Così ci rimetti',`${Art(h.by)} in ${h.from} può mangiarti ${art(h.p)}.`)}return exBad('Non è questa','Controlla ogni pezzo dell\'avversario: chi me lo protegge?')}
if(k=='fork'){if(uci==X.p.k.slice(0,4)){ar=X.p.t.map(s=>[mv.to+s,'o']);const T=X.p.t.map(s=>wh(G,s));return exOk('Forchetta!',`Attacchi insieme ${T.slice(0,-1).join(', ')} e ${T.at(-1)}.`,'great')}const h=hangs(G.fen()).find(h=>h.v>=2);if(h)ar=[[h.from+h.sq,'r']];return exBad('Non è questa',h?`Così ${art(h.by)} in ${h.from} può mangiarti ${art(h.p)}.`:'Cerca una casella da cui un tuo pezzo ne attacca due.')}
if(k=='les'){const L=X.L[2],s=L[X.step];if(mv.san.replace(/[+#]/,'')!=s[0]){const w=mk(pre).move(s[0]);G.undo();H.pop();view=H.length;ar=[[w.from+w.to,'g']];say('In questa apertura no','Segui la freccia: '+s[1]);return draw()}H[H.length-1].cls='book';say('Giusto',s[1],'book');X.step++;draw();return lesReply(X)}
busy=true;say('Controllo…','');const id=gid,end=res(G),[A0,B]=[await think(pre,5,600),end?[]:await think(G.fen(),4,600)];if(id!=gid)return;const r=await giudica(A0,uci+(mv.promotion||''),B,pre,mv);if(id!=gid)return;busy=false;
if(!BAD(r.cls))return exOk(CL[r.cls][0]+'!','Errore sistemato. '+r.txt,r.cls);if(r.red)ar=[[r.red,'r']];exBad(CL[r.cls][0],r.txt);H[0].cls=r.cls;draw()}
async function lesReply(X){const L=X.L[2],id=gid;if(X.step>=L.length)return lesEnd(X);busy=true;await new Promise(r=>setTimeout(r,900));if(id!=gid)return;busy=false;push(G.move(L[X.step][0]));X.step++;wipe();draw(true);if(X.step>=L.length)return lesEnd(X);lesAsk(X)}
const lesAsk=X=>status(`Mossa ${Math.floor(X.step/2)+1}`);
function lesEnd(X){X.st='ok';exSt('open')[X.i]=1;saveP();status('Finita');$('ms').querySelector('p').append(' Lezione finita! Rifalla finché ti viene senza frecce.');goBtn('Altre aperture',()=>home('ap'))}
function lesson(i){gid++;halt();const L=LES[i];EX={k:'les',i,L,p:{},st:'play',step:0,hint:0,n:L[0]};FIN=null;practice=true;exBoard(mk().fen());me=L[1];show('play');draw();say(L[0],'Prova a indovinare la mossa. Se sbagli ti faccio vedere la freccia.');if(me=='b')lesReply(EX);else lesAsk(EX);scrollTo(0,0)}

const tipo=g=>g.in_checkmate()?'matto':g.in_stalemate()?'stallo':'muove';
function exStallo(a){if(EX?.k!='stallo'||EX.st!='play')return;$('an').hidden=true;const t=tipo(G),op=me=='w'?'b':'w',K=kSq();wipe();let x;
if(t=='muove'){const M=G.moves({verbose:true}),m=M.find(m=>m.piece=='k')||M[0];ar=[[m.from+m.to,'g']];x=`Può ancora giocare ${art(m.piece)} in ${m.to}, quindi la partita continua.`}
else{const alt=G.board().flat().filter(p=>p&&p.color==me).length>1;if(t=='matto'){ar=att(G,K,op).map(q=>[q+K,'r']);x=`Il re è sotto scacco e niente lo salva: non può scappare${alt?', coprirsi':''} o mangiare chi lo attacca.`}
else{for(const q in sq){const p=G.get(q);if(q!=K&&Math.max(Math.abs(q.charCodeAt(0)-K.charCodeAt(0)),Math.abs(q[1]-K[1]))==1&&!(p&&p.color==me))redS.push(q)}x=`Il re non è sotto scacco, ma ogni casella vicina è controllata${alt?' e gli altri pezzi sono bloccati':''}. È patta!`}}
const T={matto:'È scacco matto',stallo:'È stallo',muove:'Può ancora muovere'}[t];if(!a){score(false);EX.st='ok';draw();say(T,x)}else if(a==t)return exOk('Giusto! '+T,x);else exBad('No. '+T,x);goBtn('Prossimo',()=>exNext(EX.from))}
$('an').onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(a)exStallo(a)};
function exTap(s){if(EX.k=='stallo')return;const p=G.get(s),op=me=='w'?'b':'w';if(EX.k=='king'){const K=kSq();if(s==K)return;const[a,b]=[s.charCodeAt(0)-K.charCodeAt(0),s[1]-K[1]];if(Math.abs(a)>1||Math.abs(b)>1)return say('Troppo lontano','Il re si muove di una casella sola.');EX.set.has(s)?EX.set.delete(s):EX.set.add(s);return draw()}
if(!p||p.color!=me)return;wipe();const h=hangs(swap(G.fen())).find(h=>h.sq==EX.p.s),A=att(G,s,op);if(s==EX.p.s){thr=[s];ar=[[h.from+s,'r']];return exOk('Visto!',`${Art(h.p)} in ${s} può essere mangiat${NM[h.p][0]=='la'?'a':'o'} da ${art(h.by)} in ${h.from}.`)}
const D=att(G,s,me);redS=[s];ar=[...A.map(x=>[x+s,'r']),...(A.length?D.map(x=>[x+s,'g']):[])];exBad('Non è quello',!A.length?`Nessuno attacca ${wh(G,s)}.`:D.length?`${Art(p.type)} è sotto attacco, ma ${wh(G,D[0])} lo protegge: lo scambio non ti costa quasi niente.`.replace('lo protegge',NM[p.type][0]=='la'?'la protegge':'lo protegge'):'Vale poco. C\'è un pezzo più importante in pericolo.')}
const kSq=()=>G.board().flat().map((p,i)=>p&&p.type=='k'&&p.color==me?'abcdefgh'[i%8]+(8-(i>>3)):0).find(Boolean),kOK=()=>G.moves({verbose:true}).filter(m=>m.piece=='k'&&!/[kq]/.test(m.flags)).map(m=>m.to);
function kingCheck(){const L=kOK(),S=EX.set,W=[...S].filter(s=>!L.includes(s)),M=L.filter(s=>!S.has(s)),K=kSq(),op=me=='w'?'b':'w';wipe();gre=L;EX.set=new Set();
if(!W.length&&!M.length)return exOk('Esatto!',L.length==1?`Solo ${L[0]}.`:`${L.length} caselle: ${L.join(', ')}.`);redS=W;let t='';if(W.length){const s=W[0],p=G.get(s);if(p&&p.color==me)t=`In ${s} c'è già un tuo pezzo.`;else{const a=att(G,s,op,K);a.forEach(x=>ar.push([x+s,'r']));t=`In ${s} no: ${p?`${art(p.type)} è protett${NM[p.type][0]=='la'?'a':'o'} da`:'la controlla'} ${wh(G,a[0])}.`.replace(/da il /,'dal ').replace(/da la /,'dalla ').replace(/da l'/,'dall\'')}}
if(M.length)t+=` Ti ${M.length==1?'mancava':'mancavano'} ${M.join(', ')}.`;const st=new Set();exBad(W.length?'Lì no':'Ne mancava una'.replace('una',M.length>1?'qualcuna':'una'),t.trim()+' In verde quelle giuste.');goBtn('Prossimo',()=>exNext(EX.from))}
const exSol=()=>{const k=EX.k;if(k=='m1'){const m=mateIn1(mk(EX.p.f));return m.from+m.to}if(k=='m2'&&EX.step){const m=mateIn1(G);return m.from+m.to}if(k=='les'){const m=mk(G.fen()).move(EX.L[2][EX.step][0]);return m.from+m.to}return EX.p.k||EX.p.b};
$('xh').onclick=()=>{if(EX.st!='play'||busy)return;const k=EX.k;EX.hint=Math.max(1,EX.hint);if(k=='stallo')return say('Indizio',G.in_check()?'Il re è sotto scacco. Può scappare, coprirsi o mangiare chi lo attacca?':'Il re non è sotto scacco. Riesce a muovere qualcosa, anche un pedone?');if(k=='king')return say('Indizio',`Sono ${kOK().length}. Guarda anche le diagonali dei pedoni e chi protegge i pezzi vicini.`);if(k=='hang'){const h=hangs(swap(G.fen())).find(h=>h.sq==EX.p.s);redS=[h.from];draw();return say('Indizio',`Segui dove arriva ${art(h.by)} in ${h.from}.`)}
const m=exSol();if(k=='m2'&&!EX.step){thr=[m.slice(0,2)];draw();const g=mk(EX.p.f);g.move(PL(m));return say('Indizio',`Si muove ${wh(G,m.slice(0,2))}, `+(g.in_check()?'e dà scacco.':'ma senza dare scacco: toglie una casella al re.'))}
if(k=='free'){redS=[m.slice(2,4)];draw();return say('Indizio','Questo non è protetto bene. Con cosa lo prendi?')}thr=[m.slice(0,2)];draw();say('Indizio',`Si muove ${wh(G,m.slice(0,2))}.`)};
$('xs').onclick=()=>{if(EX.st!='play'||busy)return;const k=EX.k;EX.hint=2;if(k=='stallo')return exStallo();if(k=='king'){EX.set=new Set();score(false);wipe();gre=kOK();EX.st='ok';draw();say('Soluzione','In verde le caselle dove può andare.');return goBtn('Prossimo',()=>exNext(EX.from))}if(k=='hang'){const h=hangs(swap(G.fen())).find(h=>h.sq==EX.p.s);score(false);wipe();thr=[h.sq];ar=[[h.from+h.sq,'r']];EX.st='ok';draw();say('Soluzione',`${Art(h.p)} in ${h.sq}: ${art(h.by)} in ${h.from} può mangiarl${NM[h.p][0]=='la'?'a':'o'}.`);return goBtn('Prossimo',()=>exNext(EX.from))}
score(false);wipe();const m=exSol();ar=[[m,'g']];draw();say('Soluzione',`${Art(G.get(m.slice(0,2)).type)} in ${m.slice(2,4)}. Giocala tu.`)};

addEventListener('keydown',e=>{if(EX||!$('home').hidden)return;if(e.key=='ArrowLeft')go(view-1);if(e.key=='ArrowRight')go(view+1)});
boot();home('oggi');if('serviceWorker'in navigator&&location.protocol!='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
