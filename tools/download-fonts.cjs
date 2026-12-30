// Downloads the fonts used by the app (Barlow, OFL license) and writes css/fonts.css. Usage: node tools/download-fonts.cjs
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
(async()=>{const UA={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'};
const c=await(await fetch('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,800;1,800&family=Barlow:wght@500;600;700&display=swap',{headers:UA})).text();let o='',i=0;
for(const m of c.matchAll(/\/\* latin \*\/\s*(@font-face {[^}]*})/g)){const u=m[1].match(/url\((.*?)\)/)[1],n=`${m[1].match(/family: '(.*?)'/)[1].replace(' ','-')}-${m[1].match(/weight: (\d+)/)[1]}${/italic/.test(m[1])?'-italic':''}.woff2`.toLowerCase();
fs.writeFileSync(path.join(R,'fonts',n),Buffer.from(await(await fetch(u)).arrayBuffer()));o+=m[1].replace(u,'../fonts/'+n)+'\n';i++}
fs.writeFileSync(path.join(R,'css','fonts.css'),o);console.log(i,'fonts')})();
