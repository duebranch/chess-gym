// Creates the "Stalemate or mate?" positions and writes them to js/stalemate.js. Usage: node tools/make-stalemate.cjs
const fs=require('fs'),path=require('path'),{Chess}=require('../vendor/chess.js');
let seed=20261230;const R=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},r=n=>Math.floor(R()*n);
const ATT=['q','q','r','rr','qr','qp','qb','qn','rb','rn','bb','rp','p','pp'],DIF=['','','','p','p','pp','n','b','np'];
const sq=(x,y)=>'abcdefgh'[x]+(y+1),swap=f=>{const a=f.split(' ');a[1]=a[1]=='w'?'b':'w';return a.join(' ')};
function attempt(){const g=new Chess();g.clear();const side=R()<.5?'w':'b',other=side=='w'?'b':'w',used=new Set();
 const edge=R()<.75,kx=edge&&R()<.6?(R()<.5?0:7):r(8),ky=edge&&(kx>0&&kx<7||R()<.4)?(R()<.5?0:7):r(8);
 const put=(t,c,x,y)=>{const s=sq(x,y);if(used.has(s)||(t=='p'&&(y==0||y==7)))return false;used.add(s);return g.put({type:t,color:c},s)};
 put('k',side,kx,ky);let ax,ay;do{ax=r(8);ay=r(8)}while(Math.max(Math.abs(ax-kx),Math.abs(ay-ky))<2);put('k',other,ax,ay);
 for(const t of ATT[r(ATT.length)])if(!put(t,other,r(8),r(8)))return;
 for(const t of DIF[r(DIF.length)])if(!put(t,side,r(8),r(8)))return;
 let f=g.fen().split(' ');f[1]=side;f=f.join(' ');if(new Chess(swap(f)).in_check())return;
 const p=new Chess(f);if(p.insufficient_material())return;const m=p.moves({verbose:true});
 if(!m.length)return{f,a:p.in_check()?'mate':'stalemate'};
 if(m.length<=2&&(p.in_check()||R()<.3))return{f,a:'moves'};}
const N=24,o={stalemate:[],mate:[],moves:[]},seen=new Set();let tries=0;
while(Object.values(o).some(l=>l.length<N)&&tries++<4e6){const x=attempt();if(!x||o[x.a].length>=N)continue;
 // no more than nine per piece count and no repeated set of pieces: looking at the king alone is not enough
 const board=x.f.split(' ')[0],n=board.replace(/[\d/]/g,'').length,signature=board.replace(/[\d/]/g,'').split('').sort().join('')+x.a;
 if([...seen].filter(v=>v==signature).length||o[x.a].filter(y=>y.n==n).length>=9)continue;seen.add(signature);o[x.a].push({...x,n})}
for(const l of Object.values(o))l.sort((a,b)=>a.n-b.n);
const L=[];for(let i=0;i<N;i++){const t=['stalemate','mate','moves'];while(t.length)L.push(o[t.splice(r(t.length),1)[0]][i])}
if(L.some(x=>!x))throw Error('not enough positions '+JSON.stringify(Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v.length]))));
fs.writeFileSync(path.join(__dirname,'../js/stalemate.js'),'// Created by tools/make-stalemate.cjs\nPZ.stalemate='+JSON.stringify(L.map(({f,a})=>({f,a}))).replace(/},/g,'},\n')+';\n');console.log(L.length,'positions,',tries,'tries');
