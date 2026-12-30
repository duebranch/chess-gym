// Fa girare vendor/stockfish.js dentro un worker di Node, come se fosse un browser.
(()=>{const{parentPort:p,workerData:d}=require('worker_threads'),vm=require('vm'),c=require('fs').readFileSync(d,'utf8'),g=globalThis;
g.self=g;g.postMessage=m=>p.postMessage(m);g.importScripts=()=>{};g.location={href:'http://x/stockfish.js'};
Object.defineProperty(g,'process',{value:undefined,configurable:true,writable:true});vm.runInThisContext(c);p.on('message',m=>g.onmessage({data:m}))})();
