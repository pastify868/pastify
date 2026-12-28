"use strict";
const $ = (s, r=document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const KEY = "pastify-v2";
const blank = () => ({name:"History explorer", saved:[], read:[], scores:[], videos:[], channel:"", apiKey:""});
let S = blank();
try { S = {...S, ...JSON.parse(localStorage.getItem(KEY) || "{}")}; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast("This browser is not allowing saves."); } };
const inPreview = /claude(usercontent|mcpcontent)?\./.test(location.hostname);
const topicById = id => DATA.topics.find(t => t.id === id);
const catById = id => DATA.cats.find(c => c.id === id) || (id.startsWith("sub:") ? DATA.subjects.find(s => "sub:"+s.id === id) : undefined);
function toast(m){ const t=$("#toast"); t.textContent=m; t.classList.add("show"); clearTimeout(t.h); t.h=setTimeout(()=>t.classList.remove("show"),2200); }

/* ---------- reusable components ---------- */
const bm = key => `<button class="bm ${S.saved.includes(key)?"on":""}" data-act="bm" data-key="${esc(key)}" aria-label="Bookmark" aria-pressed="${S.saved.includes(key)}">${S.saved.includes(key)?"★":"☆"}</button>`;
const topicCard = t => `<div class="card item"><a class="grow item" href="#topic-${t.id}"><span class="thumb">${t.icon}</span><span class="grow"><b>${t.title}</b><span class="small block">${t.period} · ${t.summary}</span></span></a>${bm("t:"+t.id)}</div>`;
const eventCard = e => `<div class="card"><span class="pill">${e[1]}</span> <span class="small">${e[4]}</span><h3>${e[2]}</h3><p class="small">${e[3]}</p></div>`;
const chips = (act, list, cur) => `<div class="chips">${list.map(([v,l])=>`<button class="chip ${v===cur?"on":""}" data-act="${act}" data-v="${v}">${l}</button>`).join("")}</div>`;
const empty = m => `<div class="card small">${m}</div>`;
const tile = (href,i,t,s) => `<a class="card tile" href="#${href}"><span class="emoji">${i}</span><b>${t}</b><span class="small">${s} →</span></a>`;
const videoCard = v => `<div class="card vcard"><button class="vthumb" data-act="play" data-v="${v.id}" aria-label="Play ${esc(v.title)}"><span>▶</span><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()"></button><div class="item"><b class="grow">${esc(v.title)}</b>${bm("v:"+v.id)}</div>${S.videos.some(x=>x.id===v.id)?`<button class="link" data-act="delv" data-v="${v.id}">Remove</button>`:""}</div>`;

/* ---------- videos ---------- */
let apiVideos = [], listVideos = [];
try { listVideos = JSON.parse(localStorage.getItem("pastify-videos") || "[]"); } catch {}
const LIST_URL = "https://raw.githubusercontent.com/pastify868/pastify/main/videos.json";
/* Newest list from GitHub, else the copy packed inside the app. */
async function loadList(){
  for (const url of [LIST_URL, "./videos.json"]) {
    try {
      const r = await fetch(url, {cache:"no-store"}); if (!r.ok) continue;
      const list = await r.json(); if (!Array.isArray(list) || !list.length) continue;
      listVideos = list; try { localStorage.setItem("pastify-videos", JSON.stringify(list)); } catch {}
      if (["home","videos","saved"].includes(route()[0])) render();
      return;
    } catch {}
  }
}
const allVideos = () => { const m = new Map(); [...CONFIG.videos, ...S.videos, ...listVideos, ...apiVideos].forEach(v => /^[\w-]{11}$/.test(v.id) && m.set(v.id, v)); return [...m.values()]; };
const channelUrl = () => S.channel || CONFIG.channelUrl;
const channelId = () => (channelUrl().match(/channel\/(UC[\w-]{22})/) || [])[1];
const videoId = s => (s.trim().match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/|^)([\w-]{11})(?:[?&#/]|$)/) || [])[1];
function cleanChannel(s){ s=s.trim(); if(/^@[\w.-]+$/.test(s)) s="https://www.youtube.com/"+s;
  try{ const u=new URL(/^https?:/.test(s)?s:"https://"+s); return /(^|\.)youtube\.com$/.test(u.hostname)&&u.pathname.length>1?"https://www.youtube.com"+u.pathname.replace(/\/$/,""):""; }catch{return "";} }
async function loadChannel(){
  const key = S.apiKey || CONFIG.youtubeApiKey, url = channelUrl(); if(!key || !url) return;
  const handle = (url.match(/\/(@[\w.-]+)/)||[])[1], id = channelId();
  if(!handle && !id) return toast("Use an @handle or /channel/ link to load videos.");
  try{
    const api = async (p) => { const r = await fetch("https://www.googleapis.com/youtube/v3/"+p+"&key="+encodeURIComponent(key)); if(!r.ok) throw 0; return r.json(); };
    const c = await api("channels?part=contentDetails&"+(id?"id="+id:"forHandle="+encodeURIComponent(handle)));
    const list = c.items[0].contentDetails.relatedPlaylists.uploads;
    const r = await api("playlistItems?part=snippet&maxResults=50&playlistId="+list);
    apiVideos = r.items.map(i => ({id:i.snippet.resourceId.videoId, title:i.snippet.title}));
    render();
  }catch{ toast("Could not load channel videos. Check the link and API key."); }
}
function frame(src){ return `<iframe src="${src}" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; }
function modal(html){ $("#modalBody").innerHTML=html; $("#modal").hidden=false; $("#modal [data-act=close]").focus(); }
function closeModal(){ $("#modal").hidden=true; $("#modalBody").innerHTML=""; }
function play(id){
  const v = allVideos().find(x=>x.id===id) || {title:"Video"}, out = `<a class="btn" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${id}">Watch on YouTube</a>`;
  modal(`<h3>${esc(v.title)}</h3>${inPreview?`<p class="small">This preview cannot play YouTube inside the page. Open it on YouTube; it plays here once the app is hosted or installed.</p>`:frame(`https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1`)}${out}`);
}

/* ---------- pages ---------- */
let videoQ="", libCat="all", tlRegion="all", mapType="all", mapEmpire="none", mapSel="", quiz=null;
function todayBlock(){
  const d=new Date(), md=x=>String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0");
  let hits=DATA.events.filter(e=>e[5]===md(d)), note="On this day";
  if(!hits.length){ const dated=DATA.events.filter(e=>e[5]).sort((a,b)=>a[5].localeCompare(b[5])); hits=[dated.find(e=>e[5]>md(d))||dated[0]]; note="Coming up next"; }
  return `<p class="small">${note} · ${d.toLocaleDateString("en-IN",{day:"numeric",month:"long"})}</p>`+hits.map(eventCard).join("");
}
const pages = {
  home(){
    const f = DATA.topics[(new Date().getDate())%DATA.topics.length], vids=allVideos().slice(0,4);
    return `<div class="hero"><div><span class="pill glass">HISTORY • KNOWLEDGE • DISCOVERY</span><h1>Discover<br>History.</h1><p>Welcome, ${esc(S.name)}. Explore the stories that shaped our world.</p></div><div class="stamp">🏛️</div></div>
    <form class="search" data-form="search">🔎 <input name="q" placeholder="Search history, events, people…" aria-label="Search"><button>Go</button></form>
    <h2>Explore Pastify</h2><div class="grid">${tile("videos","▶️","Videos","Watch & learn")}${tile("history","📚","History Library","Read & explore")}${tile("quiz","🏆","Quiz Zone","Test yourself")}${tile("maps","🗺️","Historical Maps","Explore places")}${tile("timeline","🕰️","Timeline","Events in order")}${tile("saved","★","Saved","Your bookmarks")}</div>
    <h2>Featured videos</h2>${vids.length?`<div class="vgrid">${vids.map(videoCard).join("")}</div>`:empty(`Pastify videos will appear here. <a href="#videos">Add your channel or video links</a>.`)}
    <h2>Trending topics</h2><div class="chips">${["indus","maurya","mughal","plassey","freedom","rome","ww2"].map(i=>`<a class="chip" href="#topic-${i}">${topicById(i).title}</a>`).join("")}</div>
    <h2>Featured story</h2><a class="card item feature" href="#topic-${f.id}"><span class="art">${f.icon}</span><span><span class="pill">${catById(f.cat).name}</span><h3>${f.title}</h3><span class="small">${f.summary} Read story →</span></span></a>
    <h2>Today in history</h2>${todayBlock()}`;
  },
  videos(){
    const list=allVideos().filter(v=>v.title.toLowerCase().includes(videoQ.toLowerCase())), ch=channelUrl(), id=channelId();
    return `<h1>Pastify Videos</h1><p class="small">Your history videos and Shorts, in one place.</p>
    ${ch?`<a class="btn" target="_blank" rel="noopener" href="${esc(ch)}">Open Pastify channel</a>`:""}
    ${id&&!inPreview?`<h2>Latest uploads</h2>${frame("https://www.youtube.com/embed/videoseries?list=UU"+id.slice(2))}`:""}
    <details class="card"><summary>Connect channel / add videos</summary>
      <form data-form="channel"><label>YouTube channel link or @handle<input name="url" value="${esc(S.channel)}" placeholder="https://www.youtube.com/@yourchannel"></label>
      <label>YouTube Data API key (optional, loads titles and thumbnails)<input name="key" type="password" autocomplete="off" value="${esc(S.apiKey)}"></label><button>Save channel</button></form>
      <form data-form="video"><label>Video or Shorts link<input name="url" required placeholder="https://youtu.be/…"></label><label>Title<input name="title" required></label><button>Add video</button></form>
      <p class="small">Channel videos load automatically every day. Anything you add here is saved on this device only.</p></details>
    <h2>All videos</h2>${list.length?`<div class="vgrid">${list.map(videoCard).join("")}</div>`:empty(videoQ?"No matching videos.":"No videos connected yet.")}
    <h2>Coming series</h2>${[["🎬","Ancient Civilizations","History series","indus"],["⚔️","Battle of Plassey","Indian history","plassey"]].map(([i,t,d,id])=>`<a class="card item" href="#topic-${id}"><span class="thumb">${i}</span><span><b>${t}</b><span class="small block">${d} • Read the story while the video is on the way</span></span></a>`).join("")}`;
  },
  history(){
    const l=DATA.topics.filter(t=>libCat==="all"||t.cat===libCat);
    return `<h1>Library</h1><p class="small">Choose a topic to start exploring.</p>${chips("cat",[["all","All"],...DATA.cats.filter(c=>!c.id.startsWith("c9")).map(c=>[c.id,c.icon+" "+c.name])],libCat)}<a class="btn secondary" href="#timeline">🕰️ View timeline</a><div class="list">${l.map(topicCard).join("")}</div>`;
  },
  topic(id){
    const t=topicById(id); if(!t) return empty("Topic not found.");
    if(!S.read.includes(id)){ S.read.push(id); save(); }
    const p=DATA.places.find(x=>x[0]===t.place);
    return `<a class="btn secondary" href="#history">← Library</a><article class="card"><div class="art">${t.icon}</div><span class="pill">${catById(t.cat).name}</span><div class="item"><h1 class="grow">${t.title}</h1>${bm("t:"+t.id)}</div><p class="small">${t.period}</p>${t.body.map(x=>`<p>${x}</p>`).join("")}
    ${p?`<button data-act="showmap" data-v="${p[0]}">📍 See ${p[1].split(" (")[0]} on map</button> `:""}<button class="secondary" data-act="quizstart" data-v="${t.cat}">Take the ${catById(t.cat).name} quiz</button></article>`;
  },
  timeline(){
    const l=DATA.events.filter(e=>tlRegion==="all"||e[4]===tlRegion).sort((a,b)=>a[0]-b[0]);
    return `<h1>Timeline</h1>${chips("region",[["all","All"],["India","India"],["World","World"]],tlRegion)}<div class="timeline">${l.map(eventCard).join("")}</div>`;
  },
  quiz(){
    if(!quiz) return `<h1>Quiz Zone</h1><p class="small">Pick a topic. Each round has up to 8 questions.</p><div class="grid">${[{id:"all",name:"Mixed quiz",icon:"🎲"},...DATA.cats].map(c=>`<button class="card tile plain" data-act="quizstart" data-v="${c.id}"><span class="emoji">${c.icon}</span><b>${c.name}</b><span class="small">${best(c.id)}</span></button>`).join("")}</div>`;
    const q=quiz.qs[quiz.i];
    if(!q) return `<h1>Quiz complete</h1><div class="card center"><div class="art">${quiz.score/quiz.qs.length>=.7?"🏆":"📚"}</div><h2>${quiz.score} / ${quiz.qs.length}</h2><button data-act="quizstart" data-v="${quiz.cat}">Play again</button> <button class="secondary" data-act="quizexit">All quizzes</button></div>`;
    const done=quiz.pick!==null;
    return `<h1>Quiz</h1><div class="card"><div class="item"><span class="pill grow-0">QUESTION ${quiz.i+1} / ${quiz.qs.length}</span><span class="grow"></span><b>Score: ${quiz.score}</b></div><div class="bar"><i style="width:${quiz.i/quiz.qs.length*100}%"></i></div><h3>${q.q}</h3>
    ${q.opts.map((o,i)=>`<button class="answer ${done&&i===q.c?"correct":done&&i===quiz.pick?"wrong":""}" data-act="answer" data-v="${i}" ${done?"disabled":""}>${"ABCD"[i]}. ${o}</button>`).join("")}
    <p aria-live="polite">${done?(quiz.pick===q.c?"✅ Correct. ":"❌ Not quite. ")+q.e:""}</p><button class="secondary" data-act="quizexit">Quit</button> <button data-act="next" ${done?"":"disabled"}>Next</button></div>`;
  },
  maps(){
    const sel=DATA.places.find(p=>p[0]===mapSel);
    return `<h1>Historical Maps</h1>${chips("mtype",[["all","All places"],["site","Sites"],["geo","Geography"],["capital","Capitals"],["battle","Battles"]],mapType)}
    <label class="small">Empire overlay <select id="empire"><option value="none">None</option>${DATA.empires.map(e=>`<option value="${e[0]}" ${e[0]===mapEmpire?"selected":""}>${e[1]}</option>`).join("")}</select></label>
    <div class="chips">${Object.keys(MapView.VIEWS).map(v=>`<button class="chip" data-act="view" data-v="${v}">${v}</button>`).join("")}<button class="chip" data-act="zoom" data-v="0.7" aria-label="Zoom in">＋</button><button class="chip" data-act="zoom" data-v="1.4" aria-label="Zoom out">－</button></div>
    <div id="map"></div><div id="placeInfo">${placeInfo(sel)}</div><p class="small">Simplified learning map. Coastlines and empire areas are approximate, and historical borders changed over time.</p>
    <h2>Places</h2><div class="chips">${shownPlaces().map(p=>`<button class="chip" data-act="place" data-v="${p[0]}">${p[1]}</button>`).join("")}</div>`;
  },
  search(q){
    q=(q||"").trim(); const n=q.toLowerCase(), has=(...a)=>n&&a.join(" ").toLowerCase().includes(n);
    const t=DATA.topics.filter(x=>has(x.title,x.summary,x.period,catById(x.cat).name,...x.body)), e=DATA.events.filter(x=>has(x[1],x[2],x[3])), p=DATA.places.filter(x=>has(x[1],x[5])), v=allVideos().filter(x=>has(x.title));
    const sec=(h,a)=>a.length?`<h2>${h}</h2>${a.join("")}`:"";
    return `<h1>Search</h1><form class="search" data-form="search">🔎 <input name="q" value="${esc(q)}" placeholder="Try Ashoka, Plassey, Rome…" aria-label="Search"><button>Go</button></form>
    ${q&&!(t.length+e.length+p.length+v.length)?empty(`No results for “${esc(q)}”.`):""}${sec("Topics",t.map(topicCard))}${sec("Videos",v.map(videoCard))}${sec("Events",e.map(eventCard))}${sec("Places",p.map(x=>`<button class="card item plain wide" data-act="showmap" data-v="${x[0]}">📍 <span><b>${x[1]}</b><span class="small block">${x[5]}</span></span></button>`))}`;
  },
  saved(){
    const t=S.saved.filter(k=>k.startsWith("t:")).map(k=>topicById(k.slice(2))).filter(Boolean), v=S.saved.filter(k=>k.startsWith("v:")).map(k=>allVideos().find(x=>x.id===k.slice(2))).filter(Boolean);
    return `<h1>Saved</h1><h2>Topics</h2>${t.length?t.map(topicCard).join(""):empty("Tap ☆ on a topic to save it.")}<h2>Videos</h2>${v.length?`<div class="vgrid">${v.map(videoCard).join("")}</div>`:empty("Tap ☆ on a video to save it.")}`;
  },
  profile(){
    const pct=Math.round(S.read.filter(topicById).length/DATA.topics.length*100), tot=S.scores.reduce((a,s)=>a+s.total,0), got=S.scores.reduce((a,s)=>a+s.score,0);
    return `<h1>Your Pastify</h1><div class="card center"><div class="art">👤</div><form data-form="name" class="search"><input name="name" value="${esc(S.name)}" maxlength="30" aria-label="Your name"><button>Save</button></form></div>
    <div class="grid stats">${[[pct+"%","Library progress"],[S.scores.length,"Quizzes taken"],[tot?Math.round(got/tot*100)+"%":"–","Accuracy"],[S.saved.length,"Saved items"]].map(([a,b])=>`<div class="card center"><h2>${a}</h2><span class="small">${b}</span></div>`).join("")}</div>
    <h2>Progress by category</h2><div class="card">${DATA.cats.filter(c=>!c.id.startsWith("c9")).map(c=>{const a=DATA.topics.filter(t=>t.cat===c.id), r=a.filter(t=>S.read.includes(t.id)).length; return `<div class="small">${c.name}: ${r}/${a.length}</div><div class="bar"><i style="width:${r/a.length*100}%"></i></div>`}).join("")}</div>
    <h2>Recent quiz scores</h2>${S.scores.length?S.scores.slice(-6).reverse().map(s=>`<div class="card item"><b class="grow">${catById(s.cat)?.name||"Mixed quiz"}</b><span class="small">${esc(s.date)}</span><span class="pill">${s.score}/${s.total}</span></div>`).join(""):empty("No quizzes yet.")}
    <h2>Saved content</h2><a class="btn" href="#saved">Open saved (${S.saved.length})</a> <button class="secondary" data-act="reset">Reset my progress</button>`;
  }
};
function best(cat){ const a=S.scores.filter(s=>s.cat===cat); return a.length?"Best: "+Math.max(...a.map(s=>Math.round(s.score/s.total*100)))+"%":"Start →"; }
const shownPlaces = () => DATA.places.filter(p=>mapType==="all"||p[4]===mapType);
function placeInfo(p){ if(!p) return `<div class="card small">Tap a marker to learn about a place.</div>`;
  const t=DATA.topics.find(x=>x.place===p[0]);
  return `<div class="card"><span class="pill">${p[4].toUpperCase()}</span><h3>${p[1]}</h3><p class="small">${p[5]}</p>${t?`<a class="btn" href="#topic-${t.id}">Read: ${t.title}</a>`:""}</div>`; }
function pickPlace(id){ mapSel=id; const p=DATA.places.find(x=>x[0]===id); $("#placeInfo").innerHTML=placeInfo(p); }
function drawMap(){ MapView.mount($("#map"),{places:shownPlaces(), empire:DATA.empires.find(e=>e[0]===mapEmpire), pick:pickPlace});
  const p=DATA.places.find(x=>x[0]===mapSel); if(p) MapView.focus(p[2],p[3]);
  $("#empire").onchange=e=>{mapEmpire=e.target.value; const id=mapEmpire; mapSel=""; render(); if(id==="roman"||id==="egypt") MapView.view(id==="roman"?"Europe":"West Asia");}; }

/* ---------- router ---------- */
function route(){ const h=location.hash.slice(1)||"home";
  if(h.startsWith("topic-")) return ["topic",h.slice(6)];
  if(h.startsWith("subject-")) return ["subject",h.slice(8)];
  if(h.startsWith("search")) return ["search",""];
  return [pages[h]?h:"home"]; }
let searchQ="";
function render(){
  const [name,arg]=route();
  $("#app").innerHTML=`<section class="page">${pages[name](name==="search"?searchQ:arg)}</section>`;
  const tab={topic:"subjects",timeline:"subjects",history:"subjects",subject:"subjects",news:"subjects",notes:"subjects",leaderboard:"quiz",help:"profile",saved:"profile"}[name]||name;
  document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+tab));
  if(name==="maps") drawMap();
}
function go(h){ if(location.hash==="#"+h) render(); else location.hash=h; }
addEventListener("hashchange",()=>{ closeModal(); render(); scrollTo(0,0); });

const shuffle = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];} return a; };
const acts = {
  bm(_,el){ const k=el.dataset.key, i=S.saved.indexOf(k); i<0?S.saved.push(k):S.saved.splice(i,1); save(); toast(i<0?"Saved":"Removed from saved");
    if(route()[0]==="saved") render(); else document.querySelectorAll(`[data-key="${k}"]`).forEach(b=>{b.outerHTML=bm(k)}); },
  cat(v){libCat=v;render()}, region(v){tlRegion=v;render()}, mtype(v){mapType=v;mapSel="";render()},
  view(v){MapView.view(v)}, zoom(v){MapView.zoom(+v)},
  place(v){ pickPlace(v); const p=DATA.places.find(x=>x[0]===v); MapView.focus(p[2],p[3]); $("#map").scrollIntoView({behavior:"smooth",block:"center"}); },
  showmap(v){ mapType="all"; mapEmpire="none"; mapSel=v; go("maps"); },
  quizstart(cat){ quiz={cat,i:0,score:0,pick:null,qs:shuffle(DATA.quiz.filter(q=>cat==="all"||q[0]===cat||DATA.subjects.find(s=>"sub:"+s.id===cat)?.cats.includes(q[0]))).slice(0,8).map(([,q,o,c,e])=>{const opts=shuffle(o);return {q,opts,c:opts.indexOf(o[c]),e}})}; go("quiz"); },
  answer(v){ if(quiz.pick!==null)return; quiz.pick=+v; if(quiz.pick===quiz.qs[quiz.i].c)quiz.score++; render(); },
  next(){ quiz.i++; quiz.pick=null; if(quiz.i===quiz.qs.length){ S.scores.push({cat:quiz.cat,score:quiz.score,total:quiz.qs.length,date:new Date().toLocaleDateString("en-IN")}); S.scores=S.scores.slice(-50); save(); } render(); },
  quizexit(){quiz=null;render()},
  play(v){play(v)}, close(){closeModal()},
  delv(v){ S.videos=S.videos.filter(x=>x.id!==v); save(); render(); },
  reset(){ modal(`<h3>Reset progress?</h3><p>This clears scores, saved items and added videos on this device.</p><button data-act="doreset">Yes, reset</button>`); },
  doreset(){ S=blank(); save(); closeModal(); render(); }
};
document.addEventListener("click",e=>{ const el=e.target.closest("[data-act]"); if(el){ acts[el.dataset.act](el.dataset.v,el); } else if(e.target.id==="modal") closeModal(); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeModal(); });
document.addEventListener("submit",e=>{ e.preventDefault(); const f=e.target, v=n=>f.elements[n].value.trim();
  switch(f.dataset.form){
    case "search": searchQ=v("q"); go("search"); break;
    case "name": S.name=v("name")||"History explorer"; save(); toast("Name saved"); break;
    case "channel": { const u=v("url")?cleanChannel(v("url")):""; if(v("url")&&!u) return toast("Enter a YouTube channel link."); S.channel=u; S.apiKey=v("key"); apiVideos=[]; save(); toast("Channel saved"); render(); loadList(); loadChannel(); break; }
    case "video": { const id=videoId(v("url")); if(!id) return toast("That is not a YouTube video link."); S.videos=S.videos.filter(x=>x.id!==id).concat({id,title:v("title")}); save(); toast("Video added"); render(); break; }
  }});

let deferred;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;$("#install").hidden=false;});
$("#install").onclick=async()=>{deferred.prompt();await deferred.userChoice;deferred=null;$("#install").hidden=true;};
if("serviceWorker" in navigator && !inPreview && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});
render(); loadChannel();
