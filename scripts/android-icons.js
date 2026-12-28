/* Replace Capacitor's default launcher icon with the Pastify icon. */
const fs=require("fs"), res="android/app/src/main/res";
fs.rmSync(res+"/mipmap-anydpi-v26",{recursive:true,force:true});
for(const d of fs.readdirSync(res).filter(d=>d.startsWith("mipmap-")))
  for(const n of ["ic_launcher.png","ic_launcher_round.png","ic_launcher_foreground.png"]) fs.copyFileSync("icons/icon-192.png",`${res}/${d}/${n}`);

/* White system bars with dark icons, so the clock and buttons stay readable. */
const styles=res+"/values/styles.xml";
const items=['android:windowLightStatusBar">true','android:windowLightNavigationBar">true','android:statusBarColor">#ffffff','android:navigationBarColor">#ffffff','android:windowBackground">@android:color/white'];
let x=fs.readFileSync(styles,"utf8");
x=x.replace(/(<style name="AppTheme.NoActionBar"[^>]*>)([\s\S]*?)(<\/style>)/,(m,a,body,z)=>
  a+body.replace(/\s*<item name="android:(background|windowBackground)">[^<]*<\/item>/g,"")+items.map(i=>`    <item name="${i}</item>\n`).join("")+z);
fs.writeFileSync(styles,x);
