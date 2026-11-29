/* Background worker: joins the three answers into one MP3 (mono, 22 kHz, 48 kbps). */
"use strict";
importScripts("lame.js");
var RATE = 22050, encoder = null, parts = [];

function push(samples) {
  for (var i = 0; i < samples.length; i += 11520) {
    var out = encoder.encodeBuffer(samples.subarray(i, i + 11520));
    if (out.length) parts.push(new Uint8Array(out));
  }
}
// One, two or three short beeps announce question 1, 2 or 3.
function marker(n) {
  var beep = Math.round(RATE * 0.18), gap = Math.round(RATE * 0.14), pad = Math.round(RATE * 0.6);
  var all = new Int16Array(pad * 2 + n * (beep + gap));
  for (var k = 0; k < n; k++) {
    var at = pad + k * (beep + gap);
    for (var i = 0; i < beep; i++) {
      var fade = Math.min(1, i / 200, (beep - i) / 200);
      all[at + i] = Math.round(7000 * fade * Math.sin(2 * Math.PI * 880 * i / RATE));
    }
  }
  return all;
}
onmessage = function (event) {
  var m = event.data;
  try {
    if (!encoder) encoder = new lamejs.Mp3Encoder(1, RATE, 48);
    if (m.type === "add") {
      var f = m.samples, pcm = new Int16Array(f.length);
      for (var i = 0; i < f.length; i++) { var v = Math.max(-1, Math.min(1, f[i])); pcm[i] = v < 0 ? v * 32768 : v * 32767; }
      push(marker(m.n)); push(pcm);
      postMessage({ type: "added", n: m.n });
    } else if (m.type === "finish") {
      var last = encoder.flush(); if (last.length) parts.push(new Uint8Array(last));
      postMessage({ type: "done", blob: new Blob(parts, { type: "audio/mpeg" }) });
    }
  } catch (e) { postMessage({ type: "error", message: String(e && e.message || e) }); }
};
