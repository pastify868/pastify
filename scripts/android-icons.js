/* Replace Capacitor's default launcher icon with the Pastify icon. */
const fs=require("fs"), res="android/app/src/main/res";
fs.rmSync(res+"/mipmap-anydpi-v26",{recursive:true,force:true});
for(const d of fs.readdirSync(res).filter(d=>d.startsWith("mipmap-")))
  for(const n of ["ic_launcher.png","ic_launcher_round.png","ic_launcher_foreground.png"]) fs.copyFileSync("icons/icon-192.png",`${res}/${d}/${n}`);
