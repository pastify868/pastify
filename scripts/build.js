const fs=require("fs");
fs.rmSync("www",{recursive:true,force:true});fs.mkdirSync("www");
for(const f of ["index.html","styles.css","sw.js","manifest.webmanifest","videos.json","news.json","js","icons"]) fs.cpSync(f,"www/"+f,{recursive:true});
