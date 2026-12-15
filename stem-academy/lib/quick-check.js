// <quick-check> — end-of-topic retrieval check: three multiple-choice questions with instant feedback.
// attrs: topic="<progress id>"  bank="<url of the subject's question bank, e.g. ../lib/checks/chemistry.js>"
// Question banks register on window.LSA_CHECKS as  id -> [ [question, [correct, wrong, wrong, wrong], why], ... ]
// (the correct answer is always written first in the bank; options are shuffled on screen).
// Scores go to Progress.recordCheck(id, score, total) — best score is kept and shown on the progress page.
(function () {
  if (customElements.get("quick-check")) return;
  const INK = "#2b2620", PAPER = "#faf6ef", ORANGE = "#e8590c", MUTED = "#6b6156";
  const GOOD = "#2f7d3a", GOOD_BG = "#e4f1e6", BAD = "#a8380a", BAD_BG = "#fbe7dc";
  const MONO = "'IBM Plex Mono', monospace", BODY = "'Space Grotesk', sans-serif", DISPLAY = "'Archivo', sans-serif";
  const PER_ROUND = 3;
  const loading = {};

  function el(tag, style, text) {
    const n = document.createElement(tag);
    if (style) n.style.cssText = style;
    if (text != null) n.textContent = text;
    return n;
  }
  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }
  function loadBank(url) {
    if (!url) return Promise.resolve();
    if (!loading[url]) {
      loading[url] = new Promise(function (resolve) {
        const s = document.createElement("script");
        s.src = url; s.onload = resolve; s.onerror = resolve;
        document.head.appendChild(s);
      });
    }
    return loading[url];
  }

  class QuickCheck extends HTMLElement {
    connectedCallback() {
      if (this._built) return;
      this._built = true;
      this.style.display = "block";
      this._topic = this.getAttribute("topic") || "";
      const have = window.LSA_CHECKS && window.LSA_CHECKS[this._topic];
      if (have) this._start();
      else {
        this._shell("Loading questions…");
        loadBank(this.getAttribute("bank")).then(() => {
          if (window.LSA_CHECKS && window.LSA_CHECKS[this._topic]) this._start();
          else this._shell("No check questions for this topic yet.");
        });
      }
    }

    _frame() {
      this.textContent = "";
      const box = el("div", "border: 2px solid " + INK + "; background: #fff; box-shadow: 6px 6px 0 rgba(43,38,32,0.15); padding: 24px; display: flex; flex-direction: column; gap: 18px;");
      const head = el("div", "display: flex; justify-content: space-between; align-items: baseline; gap: 12px; flex-wrap: wrap;");
      head.appendChild(el("div", "font-family: " + MONO + "; font-size: 11px; font-weight: 600; color: " + ORANGE + ";", "// QUICK CHECK — " + PER_ROUND + " QUESTIONS"));
      this._bestEl = el("div", "font-family: " + MONO + "; font-size: 11px; font-weight: 600; color: " + MUTED + ";");
      head.appendChild(this._bestEl);
      box.appendChild(head);
      this.appendChild(box);
      this._box = box;
      this._showBest();
      return box;
    }
    _shell(msg) {
      const box = this._frame();
      box.appendChild(el("div", "font-family: " + BODY + "; font-size: 14.5px; color: " + MUTED + ";", msg));
    }
    _showBest() {
      const P = window.Progress;
      const c = P && P.checkFor ? P.checkFor(this._topic) : null;
      this._bestEl.textContent = c ? "YOUR BEST: " + c.best + " / " + c.total : "NOT TRIED YET";
    }

    _start() {
      const all = window.LSA_CHECKS[this._topic] || [];
      // prefer questions not used in the previous round when the bank is bigger than one round
      let pool = shuffle(all);
      if (this._last && all.length >= PER_ROUND * 2) pool = pool.filter(q => this._last.indexOf(q) < 0);
      this._qs = pool.slice(0, PER_ROUND).map(q => ({ src: q, text: q[0], opts: shuffle(q[1]), correct: q[1][0], why: q[2], picked: null }));
      this._last = this._qs.map(q => q.src);
      this._render();
    }

    _render() {
      const box = this._frame();
      box.appendChild(el("div", "font-family: " + BODY + "; font-size: 14.5px; line-height: 1.55; color: #554c42;", "Answer from memory first — pulling an idea back out of your head is what makes it stick. Each answer explains itself."));
      this._qs.forEach((q, qi) => {
        const wrap = el("div", "display: flex; flex-direction: column; gap: 10px; border-top: 1.5px solid " + INK + "; padding-top: 16px;");
        wrap.setAttribute("role", "group");
        wrap.setAttribute("aria-label", "Question " + (qi + 1));
        const row = el("div", "display: flex; gap: 10px; align-items: baseline;");
        row.appendChild(el("span", "font-family: " + MONO + "; font-size: 12px; font-weight: 600; color: " + ORANGE + "; flex: none;", "Q" + (qi + 1)));
        row.appendChild(el("span", "font-family: " + DISPLAY + "; font-weight: 700; font-size: 16.5px; line-height: 1.35;", q.text));
        wrap.appendChild(row);
        const grid = el("div", "display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 8px;");
        q.opts.forEach(opt => {
          const b = el("button", "font-family: " + BODY + "; font-size: 14.5px; line-height: 1.35; text-align: left; min-height: 44px; padding: 10px 14px; border: 1.5px solid " + INK + "; background: " + PAPER + "; color: " + INK + "; cursor: pointer; display: flex; gap: 8px; align-items: baseline;");
          b.type = "button";
          const mark = el("span", "font-family: " + MONO + "; font-weight: 600; flex: none; width: 14px;", "");
          b.appendChild(mark);
          b.appendChild(el("span", "", opt));
          if (q.picked != null) {
            b.disabled = true; b.style.cursor = "default";
            if (opt === q.correct) { b.style.background = GOOD_BG; b.style.borderColor = GOOD; b.style.borderWidth = "2px"; mark.textContent = "✓"; mark.style.color = GOOD; }
            else if (opt === q.picked) { b.style.background = BAD_BG; b.style.borderColor = BAD; b.style.borderWidth = "2px"; mark.textContent = "✗"; mark.style.color = BAD; }
            else { b.style.opacity = "0.55"; }
          } else {
            b.addEventListener("click", () => { q.picked = opt; this._afterPick(); });
          }
          grid.appendChild(b);
        });
        wrap.appendChild(grid);
        if (q.picked != null) {
          const ok = q.picked === q.correct;
          const fb = el("div", "font-family: " + BODY + "; font-size: 14.5px; line-height: 1.55; padding: 10px 14px; border-left: 4px solid " + (ok ? GOOD : BAD) + "; background: " + PAPER + ";");
          fb.setAttribute("role", "status");
          fb.appendChild(el("strong", "color: " + (ok ? GOOD : BAD) + ";", ok ? "✓ Correct. " : "✗ Not quite. "));
          fb.appendChild(document.createTextNode(q.why));
          wrap.appendChild(fb);
        }
        box.appendChild(wrap);
      });

      const done = this._qs.every(q => q.picked != null);
      if (done) {
        const score = this._qs.filter(q => q.picked === q.correct).length;
        const total = this._qs.length;
        const foot = el("div", "display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; border-top: 1.5px solid " + INK + "; padding-top: 16px;");
        const left = el("div", "display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap;");
        left.appendChild(el("span", "font-family: " + DISPLAY + "; font-weight: 900; font-size: 30px; color: " + (score === total ? GOOD : INK) + ";", score + " / " + total));
        const msg = score === total ? "All three — this one has stuck."
          : score === total - 1 ? "Nearly. Re-read the explanation you missed, then try a fresh round."
          : "Worth another pass through the page above, then try again.";
        left.appendChild(el("span", "font-family: " + BODY + "; font-size: 14.5px; color: #554c42;", msg));
        foot.appendChild(left);
        const again = el("button", "font-family: " + MONO + "; font-size: 12px; font-weight: 600; min-height: 44px; padding: 10px 18px; border: 2px solid " + INK + "; background: " + (score === total ? PAPER : ORANGE) + "; color: " + (score === total ? INK : PAPER) + "; cursor: pointer;", "TRY AGAIN ↻");
        again.type = "button";
        again.addEventListener("click", () => this._start());
        foot.appendChild(again);
        box.appendChild(foot);
      }
    }

    _afterPick() {
      const done = this._qs.every(q => q.picked != null);
      if (done) {
        const score = this._qs.filter(q => q.picked === q.correct).length;
        const P = window.Progress;
        if (P && P.recordCheck) { try { P.recordCheck(this._topic, score, this._qs.length); } catch (e) {} }
        this.dispatchEvent(new CustomEvent("quickcheck", { bubbles: true, detail: { topic: this._topic, score: score, total: this._qs.length } }));
      }
      this._render();
    }
  }
  customElements.define("quick-check", QuickCheck);
})();
