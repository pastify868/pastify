/* Offline SVG map: pan, pinch and zoom. Coastlines are simplified; no modern borders are drawn. */
const MapView = (() => {
  const LAND = [
   /* Eurasia */ [[-9,37],[-9,43],[-2,44],[-1,46],[-5,48],[2,51],[8,54],[8,57],[11,56],[10,54],[19,55],[24,57],[30,60],[22,60],[21,63],[24,66],[18,63],[17,60],[13,55],[11,59],[5,59],[5,62],[14,68],[26,71],[40,68],[44,66],[60,69],[73,72],[105,77],[140,72],[180,69],[180,65],[163,60],[156,51],[155,57],[143,59],[135,55],[141,52],[131,43],[129,35],[126,35],[125,39],[121,39],[118,39],[122,37],[119,35],[122,30],[117,23],[108,21],[106,20],[109,12],[105,9],[100,13],[99,8],[104,1],[101,3],[98,8],[97,17],[94,16],[92,21],[91,22.5],[89,22],[87,21.5],[85,19.5],[82,16.5],[80,15],[80,10],[77.5,8],[76,10],[74,15],[73,17],[72.8,19],[72.6,21],[70,21],[69,22.3],[67,25],[61,25],[57,26],[50,30],[48,30],[52,24],[56,26],[60,22],[55,17],[45,13],[43,13],[39,21],[35,28],[33,30],[34,31],[36,36],[30,36],[27,37],[26,40],[29,41],[23,41],[24,38],[22,36.5],[19,42],[13,45.5],[13,44],[18,40],[16,38],[15,40],[10,44],[3,43],[-2,37],[-6,36]],
   /* Africa */ [[-6,36],[10,37],[11,33],[20,31],[25,32],[32,31],[33,29],[37,21],[43,12],[51,12],[48,5],[40,-4],[40,-15],[35,-24],[28,-33],[18,-34],[12,-18],[14,-10],[9,-1],[9,4],[-8,4],[-17,15],[-17,21],[-10,30]],
   /* Britain */ [[-5,50],[1,51],[2,53],[-2,56],[-3,58.5],[-6,58],[-5,55],[-3,54],[-5,52]],
   /* Sri Lanka */ [[80,9.8],[81.9,7.5],[81,6],[79.9,6.8]],
   /* Japan */ [[130,31],[136,34],[140,35],[142,40],[145,44],[141,45],[140,40],[136,37],[131,34]],
   /* Madagascar */ [[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]],
   /* Australia */ [[114,-22],[122,-17],[131,-12],[137,-12],[136,-16],[142,-11],[146,-19],[153,-27],[150,-37],[140,-38],[131,-31],[115,-34]],
   /* North America */ [[-168,66],[-156,71],[-125,70],[-95,72],[-82,68],[-95,60],[-82,52],[-78,62],[-65,60],[-56,52],[-66,45],[-70,42],[-76,35],[-81,31],[-80,25],[-84,30],[-97,28],[-97,21],[-90,19],[-87,21],[-88,16],[-83,10],[-79,9],[-86,11],[-105,20],[-115,30],[-124,40],[-124,48],[-135,58],[-150,61],[-166,55]],
   /* South America */ [[-79,9],[-60,9],[-50,0],[-35,-6],[-39,-17],[-48,-26],[-58,-38],[-65,-42],[-68,-55],[-75,-50],[-70,-18],[-81,-5],[-78,2]],
   /* Greenland */ [[-55,60],[-42,60],[-20,70],[-20,80],[-40,83],[-65,80],[-55,70]]
  ];
  const COL = {site:"#1557c0", battle:"#c23b4b", capital:"#d98a00", geo:"#1f8a4c"};
  const VIEWS = {India:[62,38,40,33], Europe:[-12,58,55,30], "West Asia":[20,45,45,30], World:[-170,82,350,140]};
  const X = lon => lon, Y = lat => -lat;
  const path = pts => "M" + pts.map(p => X(p[0]) + " " + Y(p[1])).join("L") + "Z";
  let svg, box, pts = new Map(), moved = 0, onPick;

  function apply(){ svg.setAttribute("viewBox", box.join(" "));
    const r = svg.getBoundingClientRect(), u = Math.max(box[2]/(r.width||360), box[3]/(r.height||420));
    svg.querySelectorAll(".mk").forEach(g => g.setAttribute("transform", `translate(${g.dataset.x} ${g.dataset.y}) scale(${u})`));
    svg.classList.toggle("near", box[2] < 22); }
  function zoom(f, cx, cy){ const w = Math.min(360, Math.max(6, box[2]*f)), k = w/box[2];
    cx ??= box[0]+box[2]/2; cy ??= box[1]+box[3]/2;
    box = [cx-(cx-box[0])*k, cy-(cy-box[1])*k, w, box[3]*k]; apply(); }
  const view = n => { const v = VIEWS[n]; box = [v[0], -v[1], v[2], v[3]]; apply(); };
  const focus = (lat, lon) => { box = [lon-5, -lat-5, 10, 10]; apply(); };
  function toMap(e){ const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; }

  function mount(el, {places, empire, pick}){
    onPick = pick; pts.clear();
    let s = `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Historical map">`;
    s += LAND.map(l => `<path class="land" d="${path(l)}"/>`).join("");
    if (empire) s += `<path d="${path(empire[3])}" fill="${empire[2]}55" stroke="${empire[2]}" vector-effect="non-scaling-stroke" stroke-width="2"/>`;
    s += places.map(p => `<g class="mk" data-id="${p[0]}" data-x="${X(p[3])}" data-y="${Y(p[2])}" tabindex="0" role="button" aria-label="${p[1]}"><circle r="11" fill="transparent"/><circle r="6" fill="${COL[p[4]]}" stroke="#fff" stroke-width="2"/><text x="9" y="4">${p[1].split(" (")[0]}</text></g>`).join("");
    el.innerHTML = s + "</svg>"; svg = el.firstChild;
    svg.onpointerdown = e => { pts.set(e.pointerId, e); moved = 0; };
    svg.onpointermove = e => { const prev = pts.get(e.pointerId); if (!prev) return;
      if (pts.size === 1){ const a = toMap(prev), b = toMap(e); box[0] -= b[0]-a[0]; box[1] -= b[1]-a[1]; apply(); }
      else { const o = [...pts.values()].find(q => q.pointerId !== e.pointerId);
        const d0 = Math.hypot(prev.clientX-o.clientX, prev.clientY-o.clientY), d1 = Math.hypot(e.clientX-o.clientX, e.clientY-o.clientY);
        if (d0 && d1) zoom(d0/d1, ...toMap({clientX:(e.clientX+o.clientX)/2, clientY:(e.clientY+o.clientY)/2})); }
      moved += Math.abs(e.clientX-prev.clientX) + Math.abs(e.clientY-prev.clientY); pts.set(e.pointerId, e); };
    const end = e => pts.delete(e.pointerId);
    svg.onpointercancel = svg.onpointerleave = end;
    svg.onpointerup = e => { end(e); if (moved < 8){ const g = document.elementFromPoint(e.clientX, e.clientY)?.closest(".mk"); if (g) onPick(g.dataset.id); } };
    svg.onkeydown = e => { const g = e.target.closest(".mk"); if (g && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); onPick(g.dataset.id); } };
    svg.addEventListener("wheel", e => { e.preventDefault(); zoom(e.deltaY > 0 ? 1.2 : .83, ...toMap(e)); }, {passive:false});
    view("India");
  }
  return {mount, zoom, view, focus, VIEWS};
})();
