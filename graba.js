/* "Graba tu receta": three answers recorded and kept on this phone, then shared to WhatsApp.
   Nothing is uploaded. There is no server. */
(function () {
"use strict";
var WARN_S = 540, MAX_S = 600;
// Set to false to always send three separate audios instead of one joined file.
var JOIN = true;

var Q = ["¿Qué ingredientes lleva y cuánto le pones de cada uno?", "¿Para cuántas personas alcanza?", "¿Cómo la preparas, paso a paso?"];
var SHORT = ["ingredientes", "personas", "preparacion"];
var NOTES = {
  short: "La grabación salió muy corta. Toca «Grabar», habla y luego toca «Parar».",
  auto: "Llegaste a 10 minutos. La grabación se guardó.",
  interrupted: "La grabación se detuvo porque saliste de la pantalla. Se guardó lo que alcanzaste a decir. Escúchala.",
  denied: "No pudimos usar el micrófono porque no hay permiso. Toca «Intentar de nuevo» y elige «Permitir». Si no aparece la pregunta: en iPhone toca el menú junto a la dirección (o «aA»), entra a «Ajustes del sitio web» y permite el micrófono. También puedes mandarle a Jorge un mensaje de voz en WhatsApp.",
  nomic: "No encontramos un micrófono, o lo está usando otra aplicación. Termina llamadas, cierra grabadoras e intenta de nuevo.",
  unsupported: "Aquí no se puede grabar. Abre esta página en Safari (iPhone) o Chrome. Si la abriste desde WhatsApp, copia la dirección y pégala en Safari.",
  recfail: "Algo falló al grabar. Intenta de nuevo.",
  noPlay: "Este teléfono no pudo reproducir la grabación. Vuelve a grabarla."
};

var app = document.getElementById("app"), live = document.getElementById("status");
var screen = "intro", fromReview = false, ready = false;
var takes = [null, null, null], notes = [null, null, null];
var rec = null, starting = false, player = null, playing = -1;
var armed = null, armTimer = null, wl = null, storageOk = true;
// What the WhatsApp button will share. Built before the tap, because iPhone
// only opens the share sheet directly from a tap.
var pack = null, job = 0, separate = !JOIN, result = null, showSave = false;

function h(tag, props) {
  var e = document.createElement(tag), p = props || {};
  Object.keys(p).forEach(function (k) {
    if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), p[k]);
    else if (k in e) e[k] = p[k]; else e.setAttribute(k, p[k]);
  });
  for (var i = 2; i < arguments.length; i++) { var c = arguments[i]; if (c || c === 0) e.append(c); }
  return e;
}
function btn(text, cls, fn, id) { return h("button", { type: "button", className: cls, onclick: fn, id: id || "" }, text); }
function clock(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
function say(s) { live.textContent = s; }
function count() { return takes.filter(Boolean).length; }

function wake(on) {
  try {
    if (on && !wl && navigator.wakeLock) navigator.wakeLock.request("screen").then(function (x) { wl = x; x.addEventListener("release", function () { wl = null; }); }).catch(function () {});
    if (!on && wl) { wl.release().catch(function () {}); wl = null; }
  } catch (e) {}
}

/* ---------- storage on this phone (IndexedDB) ---------- */
var dbPromise = null;
function db() {
  if (!dbPromise) dbPromise = new Promise(function (ok, no) {
    var r = indexedDB.open("graba-whatsapp", 1);
    r.onupgradeneeded = function () { r.result.createObjectStore("takes"); };
    r.onsuccess = function () { ok(r.result); };
    r.onerror = function () { no(r.error); };
    setTimeout(function () { no(new Error("timeout")); }, 4000);
  });
  return dbPromise;
}
function tx(mode, fn) {
  return db().then(function (d) {
    return new Promise(function (ok, no) {
      var t = d.transaction("takes", mode), out = fn(t.objectStore("takes"));
      t.oncomplete = function () { ok(out && out.result); };
      t.onerror = t.onabort = function () { no(t.error); };
    });
  });
}
function persist(i) {
  var take = takes[i];
  var work = take
    ? take.blob.arrayBuffer().then(function (buf) {
        if (takes[i] !== take) return;
        return tx("readwrite", function (s) { s.put({ buf: buf, type: take.blob.type, seconds: take.seconds }, i); });
      })
    : tx("readwrite", function (s) { s.delete(i); });
  return work.catch(function () { storageOk = false; render(); });
}
function restore() {
  return Promise.all([0, 1, 2].map(function (i) {
    return tx("readonly", function (s) { return s.get(i); }).then(function (v) {
      if (v && v.buf) setTake(i, new Blob([v.buf], { type: v.type }), v.seconds);
    });
  })).catch(function () { storageOk = false; });
}

/* ---------- takes and playback ---------- */
function ext(type) { return /mp4|aac|m4a/.test(type) ? "m4a" : /webm/.test(type) ? "weba" : /ogg/.test(type) ? "ogg" : /mpeg|mp3/.test(type) ? "mp3" : "wav"; }
function dropPack() { job++; if (pack) pack.files.forEach(function (f) { URL.revokeObjectURL(f.url); }); pack = null; result = null; showSave = false; }
function setTake(i, blob, seconds) {
  if (playing === i) stopPlayer();
  if (takes[i]) URL.revokeObjectURL(takes[i].url);
  takes[i] = blob ? { blob: blob, seconds: seconds, url: URL.createObjectURL(blob) } : null;
  dropPack(); separate = !JOIN;
}
function stopPlayer() { if (player) player.pause(); player = null; playing = -1; }
function togglePlay(i) {
  if (playing === i && player) { if (player.paused) player.play().catch(function () {}); else player.pause(); return; }
  stopPlayer();
  var a = new Audio(takes[i].url); player = a; playing = i;
  a.onplay = a.onpause = render;
  a.onended = function () { stopPlayer(); render(); };
  var p = a.play();
  if (p) p.catch(function (e) { if (player !== a || (e && e.name === "AbortError")) return; stopPlayer(); notes[i] = { k: "noPlay" }; render(); });
}
function playLabel(i) { return playing === i && player && !player.paused ? "⏸ Pausa" : "▶ Escuchar"; }

/* ---------- recording ---------- */
// iPhone records MP4/AAC, which is also what WhatsApp handles best.
function pickType() {
  var list = ["audio/mp4;codecs=mp4a.40.2", "audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus"];
  for (var i = 0; i < list.length; i++) if (window.MediaRecorder.isTypeSupported && window.MediaRecorder.isTypeSupported(list[i])) return list[i];
  return "";
}
function problem(i, k) { notes[i] = { k: k, kept: !!takes[i], mic: k === "denied" || k === "nomic" || k === "recfail" || k === "unsupported" }; }
function startRec(i) {
  if (rec || starting) return;
  stopPlayer(); notes[i] = null; armed = null;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) { problem(i, "unsupported"); render(); return; }
  starting = true; render();
  navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
    starting = false;
    function release() { stream.getTracks().forEach(function (x) { x.stop(); }); }
    if (screen !== i + 1 || document.hidden) { release(); render(); return; }
    var recorder, type = pickType(), chunks = [];
    try { recorder = new MediaRecorder(stream, type ? { mimeType: type, audioBitsPerSecond: 48000 } : { audioBitsPerSecond: 48000 }); }
    catch (e) { try { recorder = new MediaRecorder(stream); } catch (e2) { release(); problem(i, "unsupported"); render(); return; } }
    var r = { i: i, recorder: recorder, start: Date.now(), why: null, failed: false, stopping: false, warned: false, over: false };
    recorder.ondataavailable = function (ev) { if (ev.data && ev.data.size) chunks.push(ev.data); };
    recorder.onerror = function () { r.failed = true; stopRec(); };
    recorder.onstop = function () {
      if (r.over) return; r.over = true;
      clearInterval(r.timer); release(); wake(false);
      var seconds = Math.min(MAX_S, ((r.end || Date.now()) - r.start) / 1000);
      var blob = new Blob(chunks, { type: recorder.mimeType || type || "audio/mp4" });
      rec = null;
      // The earlier take is replaced only when the new one is good.
      if (r.failed && blob.size < 500) problem(i, "recfail");
      else if (seconds < 1 || blob.size < 500) problem(i, "short");
      else {
        setTake(i, blob, seconds); persist(i);
        if (r.why) notes[i] = { k: r.why };
        say("Respuesta grabada, " + clock(seconds));
      }
      render();
    };
    stream.getAudioTracks().forEach(function (track) { track.onended = function () { r.why = "interrupted"; stopRec(); }; });
    rec = r;
    // No time slices: the browser writes one complete file when it stops.
    try { recorder.start(); } catch (e) { rec = null; release(); problem(i, "recfail"); render(); return; }
    r.timer = setInterval(tick, 250);
    wake(true); say("Grabando"); render();
  }).catch(function (e) {
    starting = false;
    var n = e && e.name;
    problem(i, n === "NotAllowedError" || n === "SecurityError" ? "denied" : n === "NotFoundError" || n === "NotReadableError" || n === "OverconstrainedError" ? "nomic" : "recfail");
    render();
  });
}
function tick() {
  if (!rec) return;
  var s = (Date.now() - rec.start) / 1000, c = document.getElementById("clock");
  if (c) c.textContent = clock(Math.min(s, MAX_S));
  if (s >= MAX_S) { rec.why = "auto"; stopRec(); return; }
  if (s >= WARN_S && !rec.warned) {
    rec.warned = true; say("Te queda 1 minuto");
    try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) {}
    render();
  }
}
function stopRec() {
  if (!rec || rec.stopping) return;
  var r = rec; r.stopping = true; r.end = Date.now(); clearInterval(r.timer);
  try { if (r.recorder.state !== "inactive") r.recorder.stop(); else setTimeout(r.recorder.onstop, 300); }
  catch (e) { r.failed = true; r.recorder.onstop(); }
  render();
}
function twice(key, action) {
  if (armed !== key) {
    armed = key; clearTimeout(armTimer);
    armTimer = setTimeout(function () { armed = null; render(); }, 4000); render(); return;
  }
  clearTimeout(armTimer); armed = null; action();
}
function removeTake(i) { twice("del" + i, function () { setTake(i, null); notes[i] = null; persist(i); render(); }); }
function startOver() {
  twice("new", function () {
    [0, 1, 2].forEach(function (i) { setTake(i, null); notes[i] = null; persist(i); });
    go("intro");
  });
}

/* ---------- preparing the files to share ---------- */
function makeFile(blob, name, type) {
  var f = new File([blob], name, { type: type });
  return { file: f, name: name, url: URL.createObjectURL(f) };
}
function separateFiles() {
  return takes.map(function (t, i) {
    var e = ext(t.blob.type), type = { m4a: "audio/mp4", weba: "audio/webm", ogg: "audio/ogg", mp3: "audio/mpeg", wav: "audio/wav" }[e];
    return makeFile(t.blob, (i + 1) + "-" + SHORT[i] + "." + e, type);
  });
}
function decode(buf) {
  var Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  var ctx = new Ctx(1, 1, 22050);   // decoding here also resamples to 22 kHz
  return new Promise(function (ok, no) {
    // Never wait forever: a stuck decode falls back to three separate audios.
    var timer = setTimeout(function () { no(new Error("decode timeout")); }, 60000);
    function done(v) { clearTimeout(timer); ok(v); }
    function fail(e) { clearTimeout(timer); no(e || new Error("decode")); }
    var p = ctx.decodeAudioData(buf, done, fail);
    if (p && p.then) p.then(done, fail);
  });
}
function mono(audio) {
  var out = new Float32Array(audio.getChannelData(0));
  if (audio.numberOfChannels > 1) {
    var b = audio.getChannelData(1);
    for (var i = 0; i < out.length; i++) out[i] = (out[i] + b[i]) / 2;
  }
  return out;
}
async function join(list, mine) {
  var worker = new Worker("graba-mp3.js"), waiting = null;
  worker.onmessage = function (e) { var w = waiting; waiting = null; if (w) (e.data.type === "error" ? w.no(new Error(e.data.message)) : w.ok(e.data)); };
  worker.onerror = function (e) { if (waiting) waiting.no(new Error(e.message || "worker")); waiting = null; };
  function ask(msg, transfer) {
    return new Promise(function (ok, no) {
      var timer = setTimeout(function () { no(new Error("timeout")); }, 150000);
      waiting = { ok: function (v) { clearTimeout(timer); ok(v); }, no: function (e) { clearTimeout(timer); no(e); } };
      worker.postMessage(msg, transfer || []);
    });
  }
  try {
    for (var i = 0; i < 3; i++) {
      if (mine !== job) throw new Error("stale");
      pack.progress = i + 1; render();
      var audio = await decode(await list[i].blob.arrayBuffer());
      // A short result means the browser did not read the whole recording.
      if (audio.duration < list[i].seconds - Math.max(2, list[i].seconds * 0.05)) throw new Error("incomplete");
      var samples = mono(audio);
      await ask({ type: "add", n: i + 1, samples: samples }, [samples.buffer]);
    }
    return (await ask({ type: "finish" })).blob;
  } finally { worker.terminate(); }
}
function prepare() {
  if (pack || count() < 3) return;
  var mine = ++job;
  if (separate) { pack = { ready: true, joined: false, files: separateFiles() }; return; }
  pack = { ready: false, progress: 1, files: [] };
  var list = takes.slice();
  // Start after the current screen has finished drawing.
  new Promise(function (ok) { setTimeout(ok, 0); }).then(function () { return join(list, mine); }).then(function (blob) {
    if (mine !== job) return;
    var one = makeFile(blob, "receta-3-respuestas.mp3", "audio/mpeg");
    // If this phone shares files but not this one, send the originals instead.
    if (navigator.canShare && !canShare([one]) && canShare(separateFiles())) throw new Error("cannot share mp3");
    pack = { ready: true, joined: true, files: [one] }; say("El audio está listo"); render();
  }).catch(function (e) {
    if (mine !== job) return;
    console.warn("Joining failed, sending three audios:", e && e.message);
    pack = { ready: true, joined: false, fallback: true, files: separateFiles() }; render();
  });
}
function useSeparate() { stopPlayer(); separate = true; dropPack(); render(); }

/* ---------- sharing ---------- */
function canShare(files) {
  try { return !!(navigator.share && navigator.canShare && navigator.canShare({ files: files.map(function (f) { return f.file; }) })); }
  catch (e) { return false; }
}
function share() {
  if (!pack || !pack.ready) return;
  stopPlayer();
  var mine = job;
  // Files only. iPhone can drop the audio if text is added.
  var p;
  try { p = navigator.share({ files: pack.files.map(function (f) { return f.file; }) }); }
  catch (e) { p = Promise.reject(e); }
  result = "opening"; render();
  p.then(function () {
    if (mine !== job) return;
    result = "handed"; render();
  }, function (e) {
    if (mine !== job) return;
    var n = e && e.name;
    if (n === "AbortError") result = "cancel";
    else if (n === "InvalidStateError") result = "busy";
    else { result = "error"; showSave = true; }
    render();
  });
}
var RESULT = {
  opening: "Elige WhatsApp, luego el chat de Jorge, y toca Enviar. Esta página no puede saber si lo mandaste.",
  handed: "Revisa el chat de Jorge en WhatsApp. Si ahí ves el audio como enviado, ya está. Si no, toca el botón verde otra vez. Esta página no puede saber si lo mandaste.",
  cancel: "No se compartió. Tus grabaciones siguen aquí. Toca el botón verde cuando quieras.",
  busy: "El menú para compartir sigue abierto. Ciérralo o espera un momento. Si no responde, vuelve a cargar la página. Tus grabaciones se quedan en el teléfono.",
  error: "No se pudo abrir el menú para compartir. Tus grabaciones siguen aquí. Intenta otra vez o guarda el audio."
};
function saveBlock() {
  var many = pack.files.length > 1;
  var box = h("div", { className: "panel", id: "save" }, h("strong", {}, "Guardar audio y adjuntarlo en WhatsApp"),
    h("ol", {},
      h("li", {}, many ? "Toca los tres botones, uno por uno. Si te pregunta, elige «Descargar»." : "Toca «Guardar audio». Si te pregunta, elige «Descargar»."),
      h("li", {}, "Abre WhatsApp y entra al chat de Jorge."),
      h("li", {}, "Toca «+» (o el clip), elige «Documento» y busca en «Descargas»."),
      h("li", {}, (many ? "Elige los tres audios" : "Elige el audio") + " y toca Enviar.")));
  pack.files.forEach(function (f, i) {
    box.append(h("a", { className: "save", href: f.url, download: f.name }, many ? "⬇ Guardar audio " + (i + 1) + " de 3: " + ["ingredientes", "personas", "preparación"][i] : "⬇ Guardar audio"));
  });
  return box;
}

/* ---------- screens ---------- */
function go(s, keepReview) {
  stopRec(); stopPlayer(); armed = null;
  fromReview = !!keepReview;
  screen = s; history.pushState({ s: s, r: fromReview }, ""); render(true);
}
function storageWarning() { return storageOk ? null : h("div", { className: "msg warn" }, "Este navegador no puede guardar las grabaciones. No cierres ni recargues esta página hasta mandarlas."); }
function introScreen() {
  var n = count(), next = takes.findIndex(function (x) { return !x; });
  var out = [h("h1", { tabIndex: -1 }, "Graba tu receta 🎙️"),
    h("p", {}, "Cuéntale tu receta a Jorge. Son 3 preguntas y contestas hablando."),
    h("p", { className: "mute" }, "Tus grabaciones se quedan en este teléfono. Al final las mandas tú por WhatsApp."),
    storageWarning()];
  if (n) out.push(h("p", { className: "saved" }, n === 1 ? "Tienes 1 respuesta guardada." : "Tienes " + n + " respuestas guardadas."),
    btn("Seguir con mi receta", "big gold", function () { go(next < 0 ? "review" : next + 1); }, "resume"),
    btn(armed === "new" ? "Toca otra vez para borrar todo" : "Empezar otra receta", "big" + (armed === "new" ? " red" : ""), startOver, "new"));
  else out.push(btn("Empezar", "big gold", function () { go(1); }, "begin"));
  return out;
}
function questionScreen(i) {
  var take = takes[i], note = notes[i], out = [
    h("p", { className: "step" }, (i + 1) + " de 3"),
    h("div", { className: "dots", "aria-hidden": "true" }, ...[0, 1, 2].map(function (k) { return h("span", { className: k <= i ? "on" : "" }); })),
    h("h2", { tabIndex: -1 }, Q[i])];
  var recording = rec && rec.i === i;
  if (recording) {
    out.push(h("div", { className: "live" }, h("div", { className: "lbl" }, "Grabando…"),
      h("div", { className: "clock", id: "clock", role: "timer" }, clock((Date.now() - rec.start) / 1000))));
    if (rec.warned) out.push(h("div", { className: "msg warn", id: "warn" }, "Te queda 1 minuto. A los 10 minutos la grabación se detiene sola y se guarda."));
    var s = btn(rec.stopping ? "Un momento…" : "⏹ Parar", "big red", stopRec, "stop"); s.disabled = rec.stopping; out.push(s);
  } else {
    if (note) out.push(h("div", { className: "msg" + (note.mic ? "" : " warn"), id: "note" }, NOTES[note.k] + (note.kept ? " Tu grabación anterior sigue guardada." : "")));
    out.push(storageWarning());
    if (starting) { var w = btn("Un momento…", "big gold", null); w.disabled = true; out.push(w); }
    else if (take) {
      out.push(h("p", { className: "saved" }, "✓ Respuesta grabada (" + clock(take.seconds) + ")"),
        btn(playLabel(i), "big gold", function () { togglePlay(i); }, "play"),
        btn("🔁 Volver a grabar", "big", function () { startRec(i); }, "again"),
        btn(armed === "del" + i ? "Toca otra vez para borrar" : "🗑 Borrar", "big" + (armed === "del" + i ? " red" : ""), function () { removeTake(i); }, "del"));
    } else out.push(btn(note && note.mic ? "🎙️ Intentar de nuevo" : "🎙️ Grabar", "big gold", function () { startRec(i); }, "record"));
    var nav = h("div", { className: "nav" },
      btn("← Atrás", "", function () { go(i === 0 ? "intro" : i, fromReview); }, "back"));
    if (fromReview) nav.append(btn("Volver al resumen", take ? "gold" : "", function () { go("review"); }, "toReview"));
    else { var nx = btn("Siguiente →", take ? "gold" : "", function () { go(i === 2 ? "review" : i + 2); }, "next"); nx.disabled = !take; nav.append(nx); }
    out.push(nav);
  }
  return out;
}
function reviewScreen() {
  var out = [h("h2", { tabIndex: -1 }, "Escucha y manda"), storageWarning()];
  [0, 1, 2].forEach(function (i) {
    var take = takes[i], row = h("div", { className: "two" });
    if (take) row.append(btn(playLabel(i), "", function () { togglePlay(i); }, "play" + i));
    row.append(btn(take ? "Cambiar" : "Grabar", take ? "" : "gold", function () { go(i + 1, true); }, "change" + i));
    out.push(h("div", { className: "panel" }, h("strong", {}, (i + 1) + ". " + Q[i]),
      h("div", { className: "mute" }, take ? "Grabada (" + clock(take.seconds) + ")" : "Falta grabar"),
      notes[i] ? h("div", { className: "msg warn" }, NOTES[notes[i].k]) : null, row));
  });
  if (count() < 3) {
    var b = btn("Mandar por WhatsApp", "big wa", null, "send"); b.disabled = true;
    out.push(b, h("p", { className: "mute" }, "Graba las 3 respuestas para poder mandarla."));
    return out;
  }
  prepare();
  if (!pack.ready) {
    var w = btn("Preparando el audio… " + pack.progress + " de 3", "big wa", null, "send"); w.disabled = true;
    out.push(w, h("p", { className: "mute" }, "No salgas de esta página."), btn("¿Tarda mucho? Mandar como 3 audios", "link", useSeparate, "separate"));
    return out;
  }
  if (result) out.push(h("div", { className: "msg warn", id: "result" }, RESULT[result]));
  if (pack.fallback) out.push(h("p", { className: "mute", id: "fallback" }, "Se mandarán como 3 audios separados, en orden."));
  var sharable = canShare(pack.files);
  if (sharable) {
    out.push(btn("Mandar por WhatsApp", "big wa", share, "send"),
      h("p", { className: "mute" }, "Se abre el menú de tu teléfono. Elige WhatsApp y el chat de Jorge."));
    if (pack.joined) out.push(btn("¿No funcionó? Mandar como 3 audios", "link", useSeparate, "separate"));
    if (!showSave) out.push(btn("¿No aparece WhatsApp? Guardar audio", "link", function () { showSave = true; render(); }, "showSave"));
  } else {
    out.push(h("div", { className: "msg warn", id: "noshare" }, "Este navegador no puede compartir el audio directamente. Guárdalo y adjúntalo en WhatsApp."));
    showSave = true;
  }
  if (showSave) out.push(saveBlock());
  out.push(btn(armed === "new" ? "Toca otra vez para borrar todo" : "Empezar otra receta", "big" + (armed === "new" ? " red" : ""), startOver, "new"));
  return out;
}
var shown = null;
function render(moved) {
  if (!ready) return;
  var body = screen === "intro" ? introScreen() : screen === "review" ? reviewScreen() : questionScreen(screen - 1);
  var active = document.activeElement && document.activeElement.id;
  app.replaceChildren(h("a", { className: "home", href: "./" }, "← Recetario"), ...body.filter(Boolean));
  if (moved || shown !== screen) { var head = app.querySelector("h1,h2"); if (head) head.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  else if (active) { var el = document.getElementById(active); if (el) el.focus({ preventScroll: true }); }
  shown = screen;
}

window.addEventListener("popstate", function (e) {
  stopRec(); stopPlayer(); armed = null;
  screen = (e.state && e.state.s) || "intro"; fromReview = !!(e.state && e.state.r); render(true);
});
document.addEventListener("visibilitychange", function () {
  if (document.hidden) { if (rec) { rec.why = "interrupted"; stopRec(); } stopPlayer(); render(); }
  else render();
});
window.addEventListener("pagehide", function () { if (rec) { rec.why = "interrupted"; stopRec(); } });
window.addEventListener("beforeunload", function (e) {
  if (rec || (!storageOk && count())) { e.preventDefault(); e.returnValue = ""; }
});

history.replaceState({ s: "intro" }, "");
restore().then(function () {
  ready = true; render(true);
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
});
})();
