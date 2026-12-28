/* Subjects, news, notes, help and leaderboard. */
S.notes = S.notes || [];
const RAW = "https://raw.githubusercontent.com/pastify868/pastify/main/";
const subById = id => DATA.subjects.find(s=>s.id===id);

/* ---------- news ---------- */
let news = [], newsLang = "all", newsSub = "all", newsState = "Loading news…";
try { news = JSON.parse(localStorage.getItem("pastify-news")||"[]"); } catch {}
async function loadNews(){
  for (const url of [RAW+"news.json","./news.json"]) {
    try { const r = await fetch(url,{cache:"no-store"}); const l = await r.json(); if (!r.ok || !l.length) continue;
      news = l; try { localStorage.setItem("pastify-news",JSON.stringify(l)); } catch {}
      break; } catch {}
  }
  newsState = "No news yet. Check your internet connection.";
  if (["news","subject"].includes(route()[0])) render();
}
const newsCard = n => /^https:\/\//.test(n.link) ? `<a class="card" target="_blank" rel="noopener" href="${esc(n.link)}"><b>${esc(n.title)}</b><span class="small block">${esc(n.source)} · ${esc(n.date)} ↗</span></a>` : "";

/* ---------- leaderboard (Firebase REST) ---------- */
const FB = () => CONFIG.firebase;
let user = null, board = null, boardMsg = "";
try { user = JSON.parse(localStorage.getItem("pastify-user")||"null"); } catch {}
const setUser = u => { user = u; try { u ? localStorage.setItem("pastify-user",JSON.stringify(u)) : localStorage.removeItem("pastify-user"); } catch {} };
const docs = () => `https://firestore.googleapis.com/v1/projects/${FB().projectId}/databases/(default)/documents`;
async function api(url, opt){ const r = await fetch(url,opt); const j = await r.json().catch(()=>({})); if (!r.ok) { const e = new Error((j.error||j[0]?.error)?.message||"Request failed"); e.status=r.status; throw e; } return j; }
const post = (url,body,h={}) => api(url,{method:"POST",headers:{"Content-Type":"application/json",...h},body:JSON.stringify(body)});
const authCall = (op,body) => post(`https://identitytoolkit.googleapis.com/v1/accounts:${op}?key=${FB().apiKey}`,body);
async function token(){
  if (Date.now() < user.exp) return user.id;
  const j = await api(`https://securetoken.googleapis.com/v1/token?key=${FB().apiKey}`,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({grant_type:"refresh_token",refresh_token:user.refresh})});
  setUser({...user,id:j.id_token,refresh:j.refresh_token,exp:Date.now()+3.3e6}); return user.id;
}
const bearer = async () => ({Authorization:"Bearer "+await token()});
async function myRow(){
  try { const d = await api(`${docs()}/leaders/${user.uid}`,{headers:await bearer()}); return {name:d.fields.name.stringValue,points:+d.fields.points.integerValue,quizzes:+d.fields.quizzes.integerValue}; }
  catch(e){ if (e.status===404) return null; throw e; }
}
async function putRow(row){
  await api(`${docs()}/leaders/${user.uid}`,{method:"PATCH",headers:{"Content-Type":"application/json",...await bearer()},body:JSON.stringify({fields:{name:{stringValue:row.name},points:{integerValue:String(row.points)},quizzes:{integerValue:String(row.quizzes)}}})});
}
async function addPoints(score){
  try { const r = await myRow() || {name:user.name,points:0,quizzes:0}; await putRow({name:r.name,points:r.points+score,quizzes:r.quizzes+1}); toast(`+${score} leaderboard points`); }
  catch { toast("Could not update the leaderboard."); }
}
async function loadBoard(){
  boardMsg = "Loading…"; render();
  try { const j = await post(`${docs()}:runQuery`,{structuredQuery:{from:[{collectionId:"leaders"}],orderBy:[{field:{fieldPath:"points"},direction:"DESCENDING"}],limit:50}},await bearer());
    board = j.filter(x=>x.document).map(x=>({uid:x.document.name.split("/").pop(),name:x.document.fields.name.stringValue,points:+x.document.fields.points.integerValue,quizzes:+x.document.fields.quizzes.integerValue})); boardMsg = ""; }
  catch { board = null; boardMsg = "Could not load the leaderboard. Check your internet connection."; }
  if (route()[0]==="leaderboard") render();
}
const AUTH_ERRORS = {EMAIL_EXISTS:"This email already has an account. Use Sign in.",INVALID_LOGIN_CREDENTIALS:"Wrong email or password.",INVALID_EMAIL:"Enter a valid email."};
async function signIn(f, isNew){
  const v = n => f.elements[n].value.trim(), name = v("name").slice(0,30);
  if (isNew && name.length<2) return toast("Enter a username.");
  try {
    const j = await authCall(isNew?"signUp":"signInWithPassword",{email:v("email"),password:f.elements.password.value,returnSecureToken:true});
    setUser({uid:j.localId,id:j.idToken,refresh:j.refreshToken,exp:Date.now()+3.3e6,name:name||"Player"});
    const row = await myRow();
    if (row) setUser({...user,name:row.name}); else await putRow({name:user.name,points:0,quizzes:0});
    board = null; render(); toast("Signed in");
  } catch(e){ toast(AUTH_ERRORS[e.message] || (e.message.startsWith("WEAK_PASSWORD")?"Password needs at least 6 characters.":"Sign in failed. Try again.")); }
}

/* ---------- pages ---------- */
Object.assign(pages, {
  subjects(){ return `<h1>Subjects</h1><div class="grid">${DATA.subjects.map(s=>tile("subject-"+s.id,s.icon,s.name,"Open")).join("")}</div>
    <h2>More</h2><div class="grid">${tile("history","📚","Library","All lessons")}${tile("timeline","🕰️","Timeline","History in order")}${tile("news","📰","News","Daily headlines")}${tile("notes","📝","My notes","Write & save")}</div>`; },
  subject(id){
    const s = subById(id); if (!s) return empty("Subject not found.");
    const t = DATA.topics.filter(x=>s.cats.includes(x.cat)), n = news.filter(x=>x.subject===id).slice(0,4);
    const links = DATA.links.filter(l=>l[0]===id||l[1]===id);
    return `<a class="btn secondary" href="#subjects">← Subjects</a><h1>${s.icon} ${s.name}</h1>
    <button data-act="quizstart" data-v="sub:${id}">🏆 Quiz</button> <button data-act="quizstart" data-v="${s.cats.find(c=>c.startsWith("c9"))}">9️⃣ Class 9 quiz</button> <a class="btn secondary" href="#videos">▶️ Videos</a> ${id==="history"||id==="geography"?`<a class="btn secondary" href="#maps">🗺️ Maps</a> `:""}<a class="btn secondary" href="#notes">📝 Notes</a>
    <h2>Lessons</h2><div class="list">${t.map(topicCard).join("")}</div>
    <h2>Facts</h2>${DATA.facts[id].map(f=>`<div class="card">💡 ${f}</div>`).join("")}
    <h2>Links with other subjects</h2>${links.map(l=>`<a class="card" href="#topic-${l[3]}"><span class="pill">${subById(l[0]).name} ↔ ${subById(l[1]).name}</span><span class="block">${l[2]}</span></a>`).join("")}
    <h2>News</h2>${n.length?n.map(newsCard).join(""):empty(newsState)}<a class="btn secondary" href="#news">All news</a>`;
  },
  news(){
    const l = news.filter(n=>(newsLang==="all"||n.lang===newsLang)&&(newsSub==="all"||n.subject===newsSub));
    return `<h1>News</h1>${chips("nlang",[["all","All"],["hi","हिंदी"],["en","English"]],newsLang)}${chips("nsub",[["all","All subjects"],...DATA.subjects.map(s=>[s.id,s.name])],newsSub)}
    <p class="small">Headlines from the publishers named. Tap to read on their website.</p><div class="list">${l.map(newsCard).join("")}</div>${l.length?"":empty(news.length?"No news for this filter.":newsState)}`;
  },
  notes(){ return `<h1>My notes</h1><form class="card" data-form="note"><label>Title<input name="title" required maxlength="80"></label><label>Note<textarea name="text" required rows="5"></textarea></label><button>Save note</button></form><p class="small">Notes stay on this phone only.</p>
    ${S.notes.map(n=>`<div class="card"><b>${esc(n.title)}</b><p style="white-space:pre-wrap">${esc(n.text)}</p><button class="secondary" data-act="delnote" data-v="${n.id}">Delete</button></div>`).join("")}`; },
  help(){ const m = CONFIG.helpEmail; return `<h1>Ask a doubt</h1>${m?`<form class="card" data-form="doubt"><label>Your question<textarea name="q" required rows="5"></textarea></label><button>Write email</button><p class="small">Or email us: <b>${esc(m)}</b></p></form>`:empty("Doubt help is coming soon. You can ask in the comments on our YouTube channel.")}
    <h2>Follow Pastify</h2><a class="btn" target="_blank" rel="noopener" href="${esc(channelUrl())}">▶️ YouTube</a> ${CONFIG.instagram?`<a class="btn" target="_blank" rel="noopener" href="${esc(CONFIG.instagram)}">📷 Instagram</a>`:""}`; },
  leaderboard(){
    if (!FB().apiKey) return `<h1>Leaderboard</h1>${empty("The leaderboard is coming soon.")}`;
    if (!user) return `<h1>Leaderboard</h1><form class="card" data-form="auth"><p class="small">Sign in to join. Others see only your username and points, never your email.</p><label>Username (for new account)<input name="name" maxlength="30"></label><label>Email<input name="email" type="email" required></label><label>Password<input name="password" type="password" minlength="6" required></label><button name="mode" value="in">Sign in</button> <button name="mode" value="new" class="secondary">Create account</button><br><button type="button" class="link" data-act="forgot">Forgot password?</button></form>`;
    if (!board && !boardMsg) setTimeout(loadBoard);
    return `<h1>Leaderboard</h1><p class="small">Signed in as <b>${esc(user.name)}</b>. Each correct quiz answer is one point.</p><button data-act="refresh">Refresh</button> <button class="secondary" data-act="signout">Sign out</button> <button class="link" data-act="delacc">Delete my account</button>
    ${boardMsg?empty(boardMsg):(board||[]).map((r,i)=>`<div class="card item ${r.uid===user.uid?"me":""}"><b>${["🥇","🥈","🥉"][i]||"#"+(i+1)}</b><span class="grow">${esc(r.name)}<span class="small block">${r.quizzes} quizzes</span></span><span class="pill">${r.points} pts</span></div>`).join("")}`;
  }
});

const home0 = pages.home;
pages.home = () => home0().replace("<h2>Explore Pastify</h2>",`<h2>Subjects</h2><div class="grid">${DATA.subjects.map(s=>tile("subject-"+s.id,s.icon,s.name,"Open")).join("")}</div><h2>New</h2><div class="grid">${tile("news","📰","News","Daily headlines")}${tile("leaderboard","🥇","Leaderboard","Compete")}${tile("notes","📝","Notes","Write & save")}${tile("help","❓","Ask a doubt","Help & follow")}</div><h2>Explore Pastify</h2>`);

const next0 = acts.next;
Object.assign(acts, {
  next(){ next0(); if (quiz && quiz.i===quiz.qs.length && user && FB().apiKey) { board = null; boardMsg = ""; addPoints(quiz.score); } },
  nlang(v){newsLang=v;render()}, nsub(v){newsSub=v;render()},
  delnote(v){ S.notes=S.notes.filter(n=>String(n.id)!==v); save(); render(); },
  refresh(){ loadBoard(); },
  signout(){ setUser(null); board=null; boardMsg=""; render(); },
  async forgot(){ const e=$("[name=email]").value.trim(); if(!e) return toast("Type your email first."); try{ await authCall("sendOobCode",{requestType:"PASSWORD_RESET",email:e}); toast("Check your email for a reset link."); }catch{ toast("Could not send the reset email."); } },
  delacc(){ modal(`<h3>Delete account?</h3><p>This removes your sign in and leaderboard entry.</p><button data-act="dodelete">Yes, delete</button>`); },
  async dodelete(){ try{ await api(`${docs()}/leaders/${user.uid}`,{method:"DELETE",headers:await bearer()}); await authCall("delete",{idToken:await token()}); setUser(null); board=null; closeModal(); render(); toast("Account deleted"); }catch{ closeModal(); toast("Could not delete. Sign out, sign in and try again."); } }
});

document.addEventListener("submit",e=>{ const f=e.target, k=f.dataset.form; if(!["note","doubt","auth"].includes(k)) return; e.preventDefault();
  if(k==="note"){ S.notes.unshift({id:Date.now(),title:f.elements.title.value.trim(),text:f.elements.text.value.trim()}); save(); render(); toast("Note saved"); }
  if(k==="doubt") location.href=`mailto:${CONFIG.helpEmail}?subject=${encodeURIComponent("Pastify doubt")}&body=${encodeURIComponent(f.elements.q.value)}`;
  if(k==="auth") signIn(f, e.submitter?.value==="new");
});
render(); loadNews();
