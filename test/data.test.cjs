// node --test
const test=require('node:test'),ok=require('node:assert'),fs=require('fs'),path=require('path'),{Chess}=require('../vendor/chess.js'),LV=require('../js/level.js');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8'),PZ=new Function(read('js/puzzles.js')+';'+read('js/stalemate.js')+';return PZ')();
const app=read('js/app.js'),uci=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||'q'}),hasMate=g=>g.moves({verbose:true}).some(m=>{g.move(m);const r=g.in_checkmate();g.undo();return r});
test('every position is valid',()=>{for(const k in PZ)for(const p of PZ[k])ok.ok(new Chess().validate_fen(p.f).valid,k+' '+p.f)});
test('stalemate or mate: answers are right and balanced',()=>{const n={};for(const p of PZ.stalemate){const g=new Chess(p.f),t=g.in_checkmate()?'mate':g.in_stalemate()?'stalemate':'moves';ok.equal(t,p.a,p.f);n[t]=(n[t]||0)+1;const o=p.f.split(' ');o[1]=o[1]=='w'?'b':'w';ok.ok(!new Chess(o.join(' ')).in_check(),'impossible: '+p.f)}ok.deepEqual(n,{stalemate:24,mate:24,moves:24})});
test('stalemate or mate: no duplicates',()=>ok.equal(new Set(PZ.stalemate.map(p=>p.f)).size,PZ.stalemate.length));
test('mate in 1: the mate exists',()=>{for(const p of PZ.m1)ok.ok(hasMate(new Chess(p.f)),p.f)});
test('mate in 2: every reply leads to mate',()=>{for(const p of PZ.m2){const g=new Chess(p.f);ok.ok(g.move(uci(p.k)),p.f);for(const m of g.moves({verbose:true})){g.move(m);ok.ok(hasMate(g),p.f+' '+m.san);g.undo()}}});
test('free pieces and forks: the solution is a legal move',()=>{for(const k of['free','fork'])for(const p of PZ[k])ok.ok(new Chess(p.f).move(uci(p.k)),k+' '+p.f)});
test('openings: every move is legal',()=>{const LES=new Function('return '+app.match(/const LES=(\[[\s\S]*?\]\]\]\]);/)[1])();ok.equal(LES.length,12);for(const[n,,L]of LES){const g=new Chess();for(const[s]of L)ok.ok(g.move(s),n+' '+s)}});
test('level: higher means fewer mistakes',()=>{let q=null;for(let L=LV.MIN;L<=LV.MAX;L+=25){const f=LV.strength(L),e=LV.errors(f);if(q){ok.ok(f>=q.f);ok.ok(e.pe<=q.pe);ok.ok(e.tol<=q.tol+1e-9);ok.ok(e.mx<=q.mx)}q={...e,f}}});
test('level: a win goes up, a loss goes down, a draw changes nothing',()=>{ok.equal(LV.update(800,1,20),816);ok.equal(LV.update(800,0,20),784);ok.equal(LV.update(800,.5,20),800);ok.equal(LV.update(800,1,0),880);ok.equal(LV.update(800,1,20,1),808);ok.equal(LV.update(800,1,20,3),800);ok.equal(LV.update(LV.MIN,0,0),LV.MIN);ok.equal(LV.update(LV.MAX,1,0),LV.MAX)});
test('offline use: every listed file exists',()=>{for(const f of new Function('return '+read('sw.js').match(/FILES=(\[[^\]]*\])/)[1])())ok.ok(fs.existsSync(path.join(__dirname,'..',f||'.')),f)});
