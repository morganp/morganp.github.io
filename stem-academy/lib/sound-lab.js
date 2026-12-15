// <sound-lab> — a real oscilloscope: play a tone you can hear, or show your own voice from the microphone.
// attrs: hz (tone frequency in Hz), amp (0–1 tone volume)
// Draws pressure against time (20 ms window), estimates the dominant frequency and the nearest musical note.
// Nothing is recorded or sent anywhere: the audio stays inside this page's Web Audio graph.
(function () {
  if (customElements.get("sound-lab")) return;
  const INK = "#2b2620", ORANGE = "#e8590c", PAPER = "#faf6ef", MUTED = "#6b6156", BLUE = "#2a6fb0";
  const MONO = "'IBM Plex Mono', monospace", BODY = "'Space Grotesk', sans-serif";
  const NOTES = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
  const WINDOW_MS = 20;

  function el(tag, css, text) { const n = document.createElement(tag); if (css) n.style.cssText = css; if (text != null) n.textContent = text; return n; }
  function noteName(hz) {
    const n = Math.round(12 * Math.log2(hz / 440)) + 57; // 57 = A4 counted in semitones from C0
    if (n < 0 || n > 119) return "";
    return NOTES[n % 12] + Math.floor(n / 12);
  }
  // autocorrelation pitch estimate, 70–1200 Hz
  function estimate(buf, sr) {
    const n = buf.length;
    let rms = 0;
    for (let i = 0; i < n; i++) rms += buf[i] * buf[i];
    rms = Math.sqrt(rms / n);
    if (rms < 0.012) return { hz: 0, rms: rms };
    const minL = Math.floor(sr / 1200), maxL = Math.min(Math.floor(sr / 70), n - 64), span = n - maxL;
    const c = new Float32Array(maxL + 2);
    let c0 = 0;
    for (let i = 0; i < span; i++) c0 += buf[i] * buf[i];
    for (let l = minL; l <= maxL; l++) { let s = 0; for (let i = 0; i < span; i++) s += buf[i] * buf[i + l]; c[l] = s; }
    let l = minL;
    while (l < maxL && c[l] > c[l + 1]) l++; // walk down the first slope
    let best = -1, bestV = 0;
    for (; l < maxL; l++) if (c[l] > bestV) { bestV = c[l]; best = l; }
    if (best < 0 || bestV < 0.35 * c0) return { hz: 0, rms: rms };
    for (let k = minL + 1; k < best; k++) if (c[k] > 0.9 * bestV && c[k] >= c[k - 1] && c[k] >= c[k + 1]) { best = k; break; }
    // parabolic refinement around the peak
    const a = c[best - 1], b = c[best], d = c[best + 1], den = a - 2 * b + d;
    const shift = den ? 0.5 * (a - d) / den : 0;
    return { hz: sr / (best + shift), rms: rms };
  }

  class SoundLab extends HTMLElement {
    static get observedAttributes() { return ["hz", "amp"]; }
    connectedCallback() {
      if (this._built) return;
      this._built = true;
      this.style.display = "block";
      this._mode = "idle"; // idle | tone | mic
      this._frame = 0; this._est = { hz: 0, rms: 0 };
      this._build();
      this._loop = this._loop.bind(this);
      this._raf = requestAnimationFrame(this._loop);
    }
    disconnectedCallback() {
      cancelAnimationFrame(this._raf);
      this._stopTone(); this._stopMic();
      if (this._ac) { try { this._ac.close(); } catch (e) {} this._ac = null; }
      this._built = false; this.textContent = "";
    }
    attributeChangedCallback() { this._applyTone(); }

    _hz() { return Math.max(40, Math.min(2000, Number(this.getAttribute("hz") || 220))); }
    _amp() { return Math.max(0, Math.min(1, Number(this.getAttribute("amp") || 0.6))); }

    _build() {
      const btnCss = "font-family: " + MONO + "; font-size: 12px; font-weight: 600; min-height: 44px; padding: 9px 16px; border: 1.5px solid " + INK + "; cursor: pointer;";
      const row = el("div", "display: flex; gap: 10px; flex-wrap: wrap; align-items: center;");
      this._toneBtn = el("button", btnCss, "");
      this._toneBtn.type = "button";
      this._toneBtn.addEventListener("click", () => (this._mode === "tone" ? this._stopTone() : this._startTone()));
      this._micBtn = el("button", btnCss, "");
      this._micBtn.type = "button";
      this._micBtn.addEventListener("click", () => (this._mode === "mic" ? this._stopMic() : this._startMic()));
      this._status = el("span", "font-family: " + MONO + "; font-size: 11px; color: " + MUTED + "; flex: 1; min-width: 180px;");
      this._status.setAttribute("role", "status");
      row.appendChild(this._toneBtn); row.appendChild(this._micBtn); row.appendChild(this._status);

      this._cv = el("canvas", "width: 100%; height: 240px; border: 2px solid " + INK + "; background: #fbf7f0; display: block;");
      this._cv.setAttribute("role", "img");
      this._cv.setAttribute("aria-label", "Live oscilloscope trace: sound pressure against time over 20 milliseconds");

      this._read = el("div", "display: flex; gap: 10px; flex-wrap: wrap; align-items: stretch;");
      const chip = (label) => {
        const box = el("div", "border: 1.5px solid " + INK + "; background: #fff; padding: 8px 12px; font-family: " + MONO + "; font-size: 12px; min-width: 150px;");
        box.appendChild(el("span", "opacity: .75; font-size: 10px; display: block;", label));
        const v = el("b", "font-size: 15px;", "—");
        box.appendChild(v);
        this._read.appendChild(box);
        return { box: box, v: v };
      };
      this._cHz = chip("FREQUENCY → PITCH");
      this._cNote = chip("NEAREST MUSICAL NOTE");
      this._cVol = chip("AMPLITUDE → LOUDNESS");
      this._bar = el("div", "height: 8px; margin-top: 6px; border: 1px solid " + INK + "; background: #fff;");
      this._barFill = el("div", "height: 100%; width: 0%; background: " + ORANGE + ";");
      this._bar.appendChild(this._barFill); this._cVol.box.appendChild(this._bar);

      const wrap = el("div", "display: flex; flex-direction: column; gap: 12px;");
      wrap.appendChild(row); wrap.appendChild(this._cv); wrap.appendChild(this._read);
      wrap.appendChild(el("div", "font-family: " + BODY + "; font-size: 13px; line-height: 1.5; color: #554c42;", "Microphone sound is only drawn on this screen. Nothing is recorded, saved or sent anywhere."));
      this.appendChild(wrap);
      this._labels();
    }
    _labels() {
      this._toneBtn.textContent = this._mode === "tone" ? "■ STOP THE TONE" : "▶ PLAY THE TONE";
      this._toneBtn.style.background = this._mode === "tone" ? INK : ORANGE; this._toneBtn.style.color = PAPER;
      this._micBtn.textContent = this._mode === "mic" ? "■ STOP THE MICROPHONE" : "● USE MY MICROPHONE";
      this._micBtn.style.background = this._mode === "mic" ? INK : PAPER; this._micBtn.style.color = this._mode === "mic" ? PAPER : INK;
      if (this._mode === "tone") this._status.textContent = "Playing the tone set by the sliders above. Move them and listen.";
      else if (this._mode === "mic") this._status.textContent = "Listening. Try a whistle, a hum, then a clap.";
      else if (!this._msg) this._status.textContent = "Press play to hear the wave, or use the microphone to see your own voice.";
    }

    _ctx() {
      if (!this._ac) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        this._ac = new AC();
        this._an = this._ac.createAnalyser(); this._an.fftSize = 2048; this._an.smoothingTimeConstant = 0;
        this._buf = new Float32Array(this._an.fftSize);
      }
      if (this._ac.state === "suspended") this._ac.resume();
      return this._ac;
    }
    _read_() {
      if (this._an.getFloatTimeDomainData) this._an.getFloatTimeDomainData(this._buf);
      else { const b = new Uint8Array(this._an.fftSize); this._an.getByteTimeDomainData(b); for (let i = 0; i < b.length; i++) this._buf[i] = (b[i] - 128) / 128; }
      return this._buf;
    }

    _startTone() {
      this._stopMic();
      const ac = this._ctx();
      if (!ac) { this._say("This browser cannot play Web Audio."); return; }
      this._osc = ac.createOscillator(); this._osc.type = "sine";
      this._gain = ac.createGain(); this._gain.gain.value = 0;
      this._osc.connect(this._gain); this._gain.connect(this._an); this._gain.connect(ac.destination);
      this._osc.start();
      this._mode = "tone"; this._msg = null;
      this._applyTone(); this._labels();
    }
    _applyTone() {
      if (this._mode !== "tone" || !this._osc) return;
      const t = this._ac.currentTime;
      this._osc.frequency.setTargetAtTime(this._hz(), t, 0.02);
      this._gain.gain.setTargetAtTime(this._amp() * 0.3, t, 0.03); // capped: never loud
    }
    _stopTone() {
      if (this._osc) { try { this._osc.stop(); this._osc.disconnect(); this._gain.disconnect(); } catch (e) {} this._osc = null; this._gain = null; }
      if (this._mode === "tone") { this._mode = "idle"; this._labels(); }
    }
    _startMic() {
      this._stopTone();
      const md = navigator.mediaDevices;
      if (!md || !md.getUserMedia) { this._say("The microphone is not available here. Open the page directly in a browser tab (https) and try again."); return; }
      const ac = this._ctx();
      if (!ac) { this._say("This browser cannot use Web Audio."); return; }
      this._say("Waiting for permission to use the microphone…");
      md.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).then((stream) => {
        this._stream = stream;
        this._src = ac.createMediaStreamSource(stream);
        this._src.connect(this._an); // not connected to the speakers, so no feedback howl
        this._mode = "mic"; this._msg = null; this._labels();
      }).catch(() => { this._say("Microphone blocked or not found. You can still play the tone. To use the mic, allow it in the browser's address bar."); });
    }
    _stopMic() {
      if (this._src) { try { this._src.disconnect(); } catch (e) {} this._src = null; }
      if (this._stream) { this._stream.getTracks().forEach(t => t.stop()); this._stream = null; }
      if (this._mode === "mic") { this._mode = "idle"; this._labels(); }
    }
    _say(m) { this._msg = m; this._status.textContent = m; }

    _loop() {
      this._raf = requestAnimationFrame(this._loop);
      const cv = this._cv, dpr = window.devicePixelRatio || 1;
      const cw = cv.clientWidth, ch = cv.clientHeight;
      if (!cw) return;
      if (cv.width !== Math.round(cw * dpr) || cv.height !== Math.round(ch * dpr)) { cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr); }
      const ctx = cv.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);
      const L = 46, R = 12, T = 14, B = 34, pw = cw - L - R, ph = ch - T - B, mid = T + ph / 2;

      // grid + axes (time in ms, pressure relative)
      ctx.font = "10px " + MONO; ctx.textBaseline = "middle";
      for (let ms = 0; ms <= WINDOW_MS; ms += 5) {
        const x = L + pw * ms / WINDOW_MS;
        ctx.strokeStyle = "#e6dfd3"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, T); ctx.lineTo(x, T + ph); ctx.stroke();
        ctx.fillStyle = MUTED; ctx.textAlign = "center"; ctx.fillText(String(ms), x, T + ph + 10);
      }
      [1, 0, -1].forEach(v => {
        const y = mid - v * ph / 2;
        ctx.strokeStyle = v === 0 ? "#c9c0b2" : "#e6dfd3"; ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(L + pw, y); ctx.stroke();
        ctx.fillStyle = MUTED; ctx.textAlign = "right"; ctx.fillText(v === 0 ? "0" : v > 0 ? "+" : "−", L - 8, y);
      });
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, T + ph); ctx.lineTo(L + pw, T + ph); ctx.stroke();
      ctx.fillStyle = INK; ctx.textAlign = "center"; ctx.fillText("TIME (ms)", L + pw / 2, ch - 8);
      ctx.save(); ctx.translate(12, mid); ctx.rotate(-Math.PI / 2); ctx.fillText("PRESSURE (relative)", 0, 0); ctx.restore();

      if (this._mode === "idle" || !this._an) {
        ctx.fillStyle = MUTED; ctx.textAlign = "center"; ctx.font = "11px " + MONO;
        ctx.fillText("SILENCE — A FLAT LINE", L + pw / 2, mid - 14);
        ctx.strokeStyle = ORANGE; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(L, mid); ctx.lineTo(L + pw, mid); ctx.stroke();
        this._show(0, 0);
        return;
      }
      const buf = this._read_(), sr = this._ac.sampleRate;
      const need = Math.min(Math.round(sr * WINDOW_MS / 1000), buf.length - 2);
      // trigger on a rising zero crossing so the trace stands still
      let start = 0;
      for (let i = 1; i < buf.length - need; i++) if (buf[i - 1] < 0 && buf[i] >= 0 && buf[i + 2] > buf[i]) { start = i; break; }
      const scale = this._mode === "mic" ? 2.2 : 3.0; // visual gain
      ctx.strokeStyle = this._mode === "mic" ? BLUE : ORANGE; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let i = 0; i <= need; i++) {
        const v = Math.max(-1, Math.min(1, buf[start + i] * scale));
        const x = L + pw * i / need, y = mid - v * ph / 2;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
      if (this._frame++ % 4 === 0) this._est = estimate(buf, sr);
      this._show(this._est.hz, this._est.rms);
    }
    _show(hz, rms) {
      const hzTxt = hz ? "≈ " + Math.round(hz) + " Hz" : (this._mode === "idle" ? "—" : "no clear pitch");
      if (this._cHz.v.textContent !== hzTxt) this._cHz.v.textContent = hzTxt;
      const nt = hz ? noteName(hz) || "—" : "—";
      if (this._cNote.v.textContent !== nt) this._cNote.v.textContent = nt;
      const pct = Math.max(0, Math.min(100, Math.round(rms * (this._mode === "mic" ? 400 : 470))));
      const vt = this._mode === "idle" ? "—" : pct < 12 ? "QUIET" : pct < 50 ? "MEDIUM" : "LOUD";
      if (this._cVol.v.textContent !== vt) this._cVol.v.textContent = vt;
      this._barFill.style.width = pct + "%";
    }
  }
  customElements.define("sound-lab", SoundLab);
})();
