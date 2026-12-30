// node --test
const test=require('node:test'),ok=require('node:assert'),fs=require('fs'),path=require('path'),{Chess}=require('../vendor/chess.js'),LV=require('../js/livello.js');
const leggi=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8'),PZ=new Function(leggi('js/problemi.js')+';'+leggi('js/stallo.js')+';return PZ')();
const app=leggi('js/app.js'),uci=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||'q'}),matto=g=>g.moves({verbose:true}).some(m=>{g.move(m);const r=g.in_checkmate();g.undo();return r});
test('tutte le posizioni sono valide',()=>{for(const k in PZ)for(const p of PZ[k])ok.ok(new Chess().validate_fen(p.f).valid,k+' '+p.f)});
test('stallo o matto: le risposte sono giuste e bilanciate',()=>{const n={};for(const p of PZ.stallo){const g=new Chess(p.f),t=g.in_checkmate()?'matto':g.in_stalemate()?'stallo':'muove';ok.equal(t,p.a,p.f);n[t]=(n[t]||0)+1;const o=p.f.split(' ');o[1]=o[1]=='w'?'b':'w';ok.ok(!new Chess(o.join(' ')).in_check(),'impossibile: '+p.f)}ok.deepEqual(n,{stallo:24,matto:24,muove:24})});
test('stallo o matto: nessun doppione',()=>ok.equal(new Set(PZ.stallo.map(p=>p.f)).size,PZ.stallo.length));
test('matto in 1: il matto esiste',()=>{for(const p of PZ.m1)ok.ok(matto(new Chess(p.f)),p.f)});
test('matto in 2: ogni risposta porta al matto',()=>{for(const p of PZ.m2){const g=new Chess(p.f);ok.ok(g.move(uci(p.k)),p.f);for(const m of g.moves({verbose:true})){g.move(m);ok.ok(matto(g),p.f+' '+m.san);g.undo()}}});
test('pezzi gratis e forchette: la soluzione è una mossa legale',()=>{for(const k of['free','fork'])for(const p of PZ[k])ok.ok(new Chess(p.f).move(uci(p.k)),k+' '+p.f)});
test('aperture: tutte le mosse sono legali',()=>{const LES=new Function('return '+app.match(/const LES=(\[[\s\S]*?\]\]\]\]);/)[1])();ok.equal(LES.length,12);for(const[n,,L]of LES){const g=new Chess();for(const[s]of L)ok.ok(g.move(s),n+' '+s)}});
test('livello: più alto vuol dire meno errori',()=>{let q=null;for(let L=LV.MIN;L<=LV.MAX;L+=25){const f=LV.forza(L),e=LV.errori(f);if(q){ok.ok(f>=q.f);ok.ok(e.pe<=q.pe);ok.ok(e.tol<=q.tol+1e-9);ok.ok(e.mx<=q.mx)}q={...e,f}}});
test('livello: chi vince sale, chi perde scende, una patta non cambia',()=>{ok.equal(LV.nuovo(800,1,20),816);ok.equal(LV.nuovo(800,0,20),784);ok.equal(LV.nuovo(800,.5,20),800);ok.equal(LV.nuovo(800,1,0),880);ok.equal(LV.nuovo(800,1,20,1),808);ok.equal(LV.nuovo(800,1,20,3),800);ok.equal(LV.nuovo(LV.MIN,0,0),LV.MIN);ok.equal(LV.nuovo(LV.MAX,1,0),LV.MAX)});
test('uso senza internet: tutti i file elencati esistono',()=>{for(const f of new Function('return '+leggi('sw.js').match(/FILE=(\[[^\]]*\])/)[1])())ok.ok(fs.existsSync(path.join(__dirname,'..',f||'.')),f)});
