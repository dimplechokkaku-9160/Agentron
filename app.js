const [seed,answers,words]=[[[1, "52D", "Bus A", [0, 1, 3, 2, 4], [3, 3, 5, 6], 0, 28], [2, "105", "Bus B", [2, 1, 3, 4], [5, 5, 9], 0, 37], [3, "216", "Bus C", [0, 2, 3, 4], [7, 5, 10], 3, 40]], {"en": {"bus": "Route {r} is expected in about {m} minutes with about {s} seats available.", "late": "Route {r} is delayed by {d} minutes (simulated).", "ontime": "Route {r} has no reported delay.", "none": "No matching bus information is available.", "old": " This data may be outdated.", "help": "Ask me about the next bus, seats, crowd or delay."}, "te": {"bus": "{r} \u0c2c\u0c38\u0c4d\u0c38\u0c41 \u0c38\u0c41\u0c2e\u0c3e\u0c30\u0c41 {m} \u0c28\u0c3f\u0c2e\u0c3f\u0c37\u0c3e\u0c32\u0c4d\u0c32\u0c4b \u0c35\u0c38\u0c4d\u0c24\u0c41\u0c02\u0c26\u0c3f. \u0c38\u0c41\u0c2e\u0c3e\u0c30\u0c41 {s} \u0c38\u0c40\u0c1f\u0c4d\u0c32\u0c41 \u0c16\u0c3e\u0c33\u0c40\u0c17\u0c3e \u0c09\u0c28\u0c4d\u0c28\u0c3e\u0c2f\u0c3f.", "late": "{r} \u0c2c\u0c38\u0c4d\u0c38\u0c41 {d} \u0c28\u0c3f\u0c2e\u0c3f\u0c37\u0c3e\u0c32\u0c41 \u0c06\u0c32\u0c38\u0c4d\u0c2f\u0c02\u0c17\u0c3e \u0c09\u0c02\u0c26\u0c3f.", "ontime": "{r} \u0c2c\u0c38\u0c4d\u0c38\u0c41\u0c15\u0c41 \u0c06\u0c32\u0c38\u0c4d\u0c2f\u0c02 \u0c28\u0c2e\u0c4b\u0c26\u0c41 \u0c15\u0c3e\u0c32\u0c47\u0c26\u0c41.", "none": "\u0c2c\u0c38\u0c4d\u0c38\u0c41 \u0c38\u0c2e\u0c3e\u0c1a\u0c3e\u0c30\u0c02 \u0c05\u0c02\u0c26\u0c41\u0c2c\u0c3e\u0c1f\u0c41\u0c32\u0c4b \u0c32\u0c47\u0c26\u0c41.", "old": " \u0c08 \u0c38\u0c2e\u0c3e\u0c1a\u0c3e\u0c30\u0c02 \u0c2a\u0c3e\u0c24\u0c26\u0c3f \u0c15\u0c3e\u0c35\u0c1a\u0c4d\u0c1a\u0c41.", "help": "\u0c24\u0c26\u0c41\u0c2a\u0c30\u0c3f \u0c2c\u0c38\u0c4d\u0c38\u0c41, \u0c38\u0c40\u0c1f\u0c4d\u0c32\u0c41, \u0c30\u0c26\u0c4d\u0c26\u0c40 \u0c32\u0c47\u0c26\u0c3e \u0c06\u0c32\u0c38\u0c4d\u0c2f\u0c02 \u0c17\u0c41\u0c30\u0c3f\u0c02\u0c1a\u0c3f \u0c05\u0c21\u0c17\u0c02\u0c21\u0c3f."}, "hi": {"bus": "{r} \u092c\u0938 \u0932\u0917\u092d\u0917 {m} \u092e\u093f\u0928\u091f \u092e\u0947\u0902 \u0906\u090f\u0917\u0940\u0964 \u0932\u0917\u092d\u0917 {s} \u0938\u0940\u091f\u0947\u0902 \u0916\u093e\u0932\u0940 \u0939\u0948\u0902\u0964", "late": "{r} \u092c\u0938 {d} \u092e\u093f\u0928\u091f \u0926\u0947\u0930\u0940 \u0938\u0947 \u0939\u0948\u0964", "ontime": "{r} \u092c\u0938 \u092e\u0947\u0902 \u0915\u094b\u0908 \u0926\u0947\u0930\u0940 \u0926\u0930\u094d\u091c \u0928\u0939\u0940\u0902 \u0939\u0948\u0964", "none": "\u092c\u0938 \u0915\u0940 \u091c\u093e\u0928\u0915\u093e\u0930\u0940 \u0909\u092a\u0932\u092c\u094d\u0927 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964", "old": " \u092f\u0939 \u091c\u093e\u0928\u0915\u093e\u0930\u0940 \u092a\u0941\u0930\u093e\u0928\u0940 \u0939\u094b \u0938\u0915\u0924\u0940 \u0939\u0948\u0964", "help": "\u0905\u0917\u0932\u0940 \u092c\u0938, \u0938\u0940\u091f, \u092d\u0940\u0921\u093c \u092f\u093e \u0926\u0947\u0930\u0940 \u0915\u0947 \u092c\u093e\u0930\u0947 \u092e\u0947\u0902 \u092a\u0942\u091b\u0947\u0902\u0964"}}, {"delay": ["delay", "late", "alasyam", "\u0c06\u0c32\u0c38\u0c4d\u0c2f", "\u0926\u0947\u0930\u0940", "\u0932\u0947\u091f"], "crowd": ["crowd", "raddi", "bheed", "bhid", "\u0c30\u0c26\u0c4d\u0c26\u0c40", "\u092d\u0940\u0921\u093c"], "seats": ["seat", "khaali", "khali", "\u0c38\u0c40\u0c1f\u0c4d", "\u0c16\u0c3e\u0c33\u0c40", "\u0938\u0940\u091f", "\u0916\u093e\u0932\u0940"], "next": ["next", "when", "eppudu", "kab", "bus", "\u0c24\u0c26\u0c41\u0c2a\u0c30\u0c3f", "\u0c0e\u0c2a\u0c4d\u0c2a\u0c41\u0c21\u0c41", "\u0c2c\u0c38\u0c4d", "\u0905\u0917\u0932\u0940", "\u0915\u092c", "\u092c\u0938"]}];
// Words for the three languages, in the order: English, Telugu, Hindi
const WORDS = {
  home:["Home","హోమ్","होम"], buses:["Buses","బస్సులు","बसें"], conductor:["Conductor","కండక్టర్","कंडक्टर"],
  find:["Find Your Bus","మీ బస్సును కనుగొనండి","अपनी बस खोजें"], start:["Starting Stop","ప్రారంభ స్టాప్","प्रारंभिक स्टॉप"],
  dest:["Destination","గమ్యస్థానం","गंतव्य"], search:["Search Buses","బస్సులు వెతకండి","बसें खोजें"],
  seats:["Available Seats","ఖాళీ సీట్లు","खाली सीटें"], full:["Bus Full","బస్సు నిండింది","बस भरी है"],
  nearly:["Nearly Full","దాదాపు నిండింది","लगभग भरी"], available:["Seats Available","సీట్లు ఉన్నాయి","सीटें उपलब्ध"],
  arrival:["Arrival Time","వచ్చే సమయం","आगमन समय"], save:["Save Route","మార్గం సేవ్ చేయండి","मार्ग सहेजें"],
  saved:["Saved Routes","సేవ్ చేసిన మార్గాలు","सहेजे गए मार्ग"], voice:["AI Voice Assistant","AI వాయిస్ అసిస్టెంట్","AI वॉइस सहायक"],
  read:["Read Aloud","చదివి వినిపించు","पढ़कर सुनाएँ"], stop:["Stop Speaking","ఆపండి","बोलना रोकें"],
  reset:["Reset Demo","డెమో రీసెట్","डेमो रीसेट"], empty:["No upcoming buses","బస్సులు లేవు","कोई बस नहीं"],
  demo:["Simulated demo data - not live APSRTC data","ఇది నమూనా డేటా - APSRTC లైవ్ డేటా కాదు","यह नकली डेमो डेटा है - APSRTC लाइव डेटा नहीं"],
  about:["Check arrivals and seats before you travel.","ప్రయాణానికి ముందే బస్సు సమయం, సీట్లు తెలుసుకోండి.","यात्रा से पहले बस का समय और सीटें जानें।"]
};
const STOPS = [["Railway Station","రైల్వే స్టేషన్","रेलवे स्टेशन"],["Bus Stand","బస్ స్టాండ్","बस स्टैंड"],
  ["City Centre","సిటీ సెంటర్","सिटी सेंटर"],["Home","ఇల్లు","घर"],["College","కాలేజీ","कॉलेज"]];
const $ = id => document.getElementById(id);
const all = css => document.querySelectorAll(css);
const page = document.body.dataset.page;
const store = localStorage;
const VALID_LANGS = ["en", "te", "hi"];
let lang = VALID_LANGS.includes(store.getItem("lang")) ? store.getItem("lang") : "en";
let list = [], recognition;
const index = () => {
  const i = VALID_LANGS.indexOf(lang);
  return i >= 0 ? i : 0;
};
const t = key => (WORDS[key] && WORDS[key][index()]) || key;
const stopName = i => (STOPS[i] && STOPS[i][index()]) || "";
const code = () => ({en:"en-IN", te:"te-IN", hi:"hi-IN"})[lang] || "en-IN";
const validStop = v => Number.isInteger(v) && v >= 0 && v < STOPS.length;
const trip = () => {
  const rawS = store.getItem("start");
  const rawD = store.getItem("dest");
  let s = rawS === null ? 3 : Number(rawS);
  let d = rawD === null ? 4 : Number(rawD);
  if (!validStop(s)) s = 3;
  if (!validStop(d) || d === s) d = s === 4 ? 3 : 4;
  return {start: s, dest: d};
};

function toast(message) {
  $("toast").textContent = message;
  setTimeout(() => $("toast").textContent = "", 3500);
}
async function api(url, body, method) {
  const key="Agentron.demo.v1", now=Date.now();
  const fail=msg=>{toast(msg);return null};
  if(url==="/api/reset") {store.removeItem(key);return true}
  let state=JSON.parse(store.getItem(key));
  const save=()=>store.setItem(key,JSON.stringify(state));
  if(!state){
    state={saved:[], buses:seed.map(([id,route,number,path,mins,delay,onboard])=>({
      id,route,number,path,mins,delay,onboard,seats:40,pos:0,updated:now,unticketed:0,prepaid:0
    }))};
    save();
  }
  if(url.startsWith("/api/saved")){
    if(method==="DELETE") state.saved=state.saved.filter(r=>r.id!==Number(url.split("/").pop()));
    else if(body && !state.saved.some(r=>r.start===body.start && r.dest===body.dest))
      state.saved.push({...body,id:now});
    save();
    return state.saved;
  }
  if(url==="/api/update"){
    const {action:a,count:n,bus_id}=body,b=state.buses.find(x=>x.id===bus_id);
    if(a==="location"||a==="next"){
      b.pos=a==="next"?b.pos+1:n;
      if(!Number.isInteger(b.pos)||b.pos<0||b.pos>=b.path.length)return fail("Invalid stop or end of route");
      b.unticketed=b.prepaid=0;
    }else{
      if(!Number.isInteger(n)||n<1||n>60)return fail("Enter a whole number from 1 to 60");
      if(a==="exit"){
        if(n>b.onboard)return fail("Too many exits");
        b.onboard-=n;
        for(const k of ["unticketed","prepaid"])b[k]=Math.min(b[k],b.onboard);
      }else{
        const [mine,other]=a==="board"?["unticketed","prepaid"]:["prepaid","unticketed"];
        const matched=Math.min(n,b[other]);
        b[other]-=matched;b[mine]+=n-matched;b.onboard+=n-matched;
        if(b.onboard>60)return fail("Bus cannot hold that many passengers");
      }
    }
    b.updated=now;save();return true;
  }
  const query=new URL(url,location.href).searchParams;
  const start=body?.start??Number(query.get("start")),dest=body?.dest??Number(query.get("dest"));
  let buses=state.buses.filter(b=>{
    const i=b.path.indexOf(start),age=(now-b.updated)/1000;
    b.available=Math.max(0,40-b.onboard);b.occupied=40-b.available;
    b.status=!b.available?"full":b.available<=5?"nearly":"available";
    b.stale=age>900;
    b.eta_seconds=Math.max(0,Math.floor(60*(b.mins.slice(b.pos,i).reduce((x,y)=>x+y,0)+(i>b.pos?b.delay:0))-age));
    return url==="/api/buses" || (i>=b.pos&&i<b.path.indexOf(dest));
  });
  if(url==="/api/buses")return buses;
  buses.sort((a,b)=>a.eta_seconds-b.eta_seconds);
  if(!body)return buses;
  const q=body.question.toLowerCase(),t=answers[body.lang];
  const intent=Object.keys(words).find(k=>words[k].some(w=>q.includes(w)));
  const named=state.buses.filter(b=>q.includes(b.route.toLowerCase()));
  if(named.length)buses=buses.filter(b=>named.includes(b));
  else if(!intent)return t.help;
  if(!buses.length)return t.none;
  if(intent==="crowd")buses.sort((a,b)=>a.onboard-b.onboard);
  const delay=intent==="delay";
  const b=(!named.length&&buses.find(x=>delay?x.delay:intent==="seats"&&x.available))||buses[0];
  return (delay?(b.delay?t.late:t.ontime):t.bus).replace("{r}",b.route).replace("{m}",Math.ceil(b.eta_seconds/60)).replace("{s}",b.available).replace("{d}",b.delay)+(b.stale?t.old:"");
}
const time = seconds => Math.floor(seconds/60) + ":" + String(seconds%60).padStart(2,"0");

function card(b) {
  const route = b.path.map((s, i) => `<li>${stopName(s)} ${i === b.pos ? "🚌" : ""} ${s === trip().start ? "🙋" : ""} ${s === trip().dest ? "🏁" : ""}</li>`).join("");
  return `<article class="card"><h3>🚌 ${b.route} · ${b.number}</h3>
    <p>${stopName(trip().start)} → ${stopName(trip().dest)}</p>
    <p>${t("arrival")}: <b class="eta" data-s="${b.eta_seconds}">${time(b.eta_seconds)}</b> ${b.delay ? `⚠ +${b.delay} min` : ""}</p>
    <span class="badge ${b.status}">${t(b.status)}</span>
    <p>${t("seats")}: <b>${b.available}</b> / ${b.seats} (estimate)<br>Occupied: ${b.occupied} · Onboard: ${b.onboard}</p>
    <div class="bar"><i class="${b.status}" style="width:${b.occupied / b.seats * 100}%"></i></div>
    <details><summary>Route (simulated map)</summary><ol>${route}</ol></details>
    <small>Updated ${new Date(b.updated*1000).toLocaleTimeString()} ${b.stale ? "⚠ Data is old" : ""}</small></article>`;
}
function draw() {
  const key = $("sort").value;
  list.sort((a, b) => key === "available" ? b.available - a.available : a.eta_seconds - b.eta_seconds);
  const open = [...all("details")].map(d => d.open);
  $("buses").innerHTML = list.map(card).join("") || `<p class="card">${t("empty")}</p>`;
  all("details").forEach((d, i) => d.open = open[i]);
}
async function load() {
  if (page === "dashboard") {
    const data = await api(`/api/buses?start=${trip().start}&dest=${trip().dest}`);
    if (data) { list = data; draw(); }
  }
  if (page === "conductor") {
    const data = await api("/api/buses");
    if (!data) return;
    list = data;
    const chosen = $("bus").value || "1";
    $("bus").innerHTML = list.map(b => `<option value="${b.id}">${b.route} ${b.number}</option>`).join("");
    $("bus").value = chosen;
    showBus();
  }
}
function showBus() {
  const b = list.find(x => x.id == $("bus").value);
  if (!b) return;
  const next = b.path[b.pos + 1];
  $("info").innerHTML = `Current: <b>${stopName(b.path[b.pos])}</b> · Next: <b>${next === undefined ? "End" : stopName(next)}</b><br>
    Onboard: ${b.onboard} · Occupied: ${b.occupied} · Available: <b>${b.available}</b><br>Updated ${new Date(b.updated*1000).toLocaleTimeString()}`;
  $("location").innerHTML = b.path.map((s, i) => `<option value="${i}">${stopName(s)}</option>`).join("");
  $("location").value = b.pos;
}
async function loadSaved() {
  if (!$("saved")) return;
  const data = await api("/api/saved") || [];
  $("saved").innerHTML = data.map(r => `<div class="card">${stopName(r.start)} → ${stopName(r.dest)}<br>
    <button data-open="${r.start},${r.dest}">Open</button><button class="pink" data-remove="${r.id}">Remove</button></div>`).join("") || "<p>—</p>";
}
function openTrip(start, dest) {
  if (start === dest) return toast("Start and destination must be different");
  store.setItem("start", start); store.setItem("dest", dest);
  location.href = "dashboard.html";
}
function translate() {
  document.documentElement.lang = lang;
  $("lang").value = lang;
  all("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
  if ($("start")) for (const id of ["start","dest"]) {
    $(id).innerHTML = STOPS.map((_, i) => `<option value="${i}">${stopName(i)}</option>`).join("");
    $(id).value = trip()[id];
  }
  load(); loadSaved();
}
function speak(text) {
  if (!window.speechSynthesis) return toast("Speech is not supported in this browser");
  speechSynthesis.cancel();
  const voices = speechSynthesis.getVoices();
  const voice = voices.find(v => v.lang.replace("_","-").startsWith(lang));
  if (voices.length && !voice) return toast(`No ${code()} voice on this device. Please read the text.`);
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = code();
  if (voice) speech.voice = voice;
  speech.onerror = () => {};
  speechSynthesis.speak(speech);
}
async function ask(question) {
  if (!question.trim()) return toast("Type a question");
  const reply = await api("/api/ask", {question, lang, ...trip()});
  if (!reply) return;
  for (const text of ["🙋 " + question, "🤖 " + reply]) {
    const p = document.createElement("p"); p.textContent = text; $("chat").append(p);
  }
  $("question").value = "";
  speak(reply);
}
function listen() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) return toast("Voice input is not supported. Please type.");
  try {
    recognition?.abort();
    recognition = new Recognition();
    recognition.lang = code();
    recognition.onstart = () => $("mic").textContent = "🔴 Listening";
    recognition.onend = () => $("mic").textContent = "🎤";
    recognition.onerror = e => toast("Microphone error: " + e.error + ". You can type instead.");
    recognition.onresult = e => ask(e.results[0][0].transcript);
    recognition.start();
  } catch {
    $("mic").textContent = "🎤";
    toast("Could not start microphone. Please type instead.");
  }
}

$("lang").onchange = e => {
  lang = VALID_LANGS.includes(e.target.value) ? e.target.value : "en";
  store.setItem("lang", lang);
  translate();
};
$("fab").onclick = () => $("panel").hidden = !$("panel").hidden;
$("close").onclick = () => $("panel").hidden = true;
$("ask").onclick = () => ask($("question").value);
$("question").onkeydown = e => { if (e.key === "Enter") ask(e.target.value); };
$("mic").onclick = listen;
$("micStop").onclick = () => { try { recognition?.stop(); } catch {} };
$("clear").onclick = () => { $("chat").innerHTML = ""; window.speechSynthesis?.cancel(); };
$("reset").onclick = async () => {
  if (await api("/api/reset", {})) { store.removeItem("start"); store.removeItem("dest"); $("chat").innerHTML = ""; toast("Demo reset"); translate(); }
};
if ($("search")) $("search").onclick = () => openTrip(+$("start").value, +$("dest").value);
if (page === "dashboard") {
  $("sort").onchange = draw;
  $("save").onclick = async () => { if (await api("/api/saved", trip())) { toast("Route saved"); loadSaved(); } };
  $("read").onclick = () => speak(list.map(b => `${b.route}. ${t("arrival")} ${Math.ceil(b.eta_seconds/60)} min. ${t("seats")} ${b.available}. ${t(b.status)}.`).join(" ") || t("empty"));
  $("stop").onclick = () => window.speechSynthesis?.cancel();
  setInterval(load, 5000);
  setInterval(() => all(".eta").forEach(e => { e.dataset.s = Math.max(0, e.dataset.s - 1); e.textContent = time(+e.dataset.s); }), 1000);
}
if (page === "conductor") $("bus").onchange = showBus;
document.addEventListener("click", async e => {
  const el = e.target && e.target.closest ? e.target.closest("[data-q],[data-open],[data-remove],[data-a]") : null;
  if (!el) return;
  const d = el.dataset;
  if (d.q || d.open) openTrip(...(d.q || d.open).split(",").map(Number));
  if (d.remove && await api("/api/saved/" + d.remove, null, "DELETE")) { toast("Route removed"); loadSaved(); }
  if (d.a) {
    const count = Number(d.a === "location" ? $("location").value : $("count").value);
    if (await api("/api/update", {bus_id: +$("bus").value, action: d.a, count})) { toast("Saved! Passenger dashboard updated"); load(); }
  }
});
translate();
