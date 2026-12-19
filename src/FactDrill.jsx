import { useState, useEffect, useRef } from "react";

// Timed fact drill shared by the perfect squares and cubes mental math.
// New facts and review facts are shuffled together (like Stage 3 of the times tables):
//   - a new fact needs 2 correct answers (newNeeded), a review fact needs 1
//   - every miss or timeout adds 1 to what that fact needs
//   - a fact that is not cleared yet comes back 3-5 questions later, not right away

const SUP2 = "\u00b2", SUP3 = "\u00b3", TIMES = "\u00d7", DIV = "\u00f7";
const NEW_NEEDED = 2;
const REVIEW_NEEDED = 1;

function ri(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function range(a, b) { return Array.from({ length: b - a + 1 }, (_, i) => a + i); }
function shuffle(arr) { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

export const squareFacts = (from, to) => range(from, to).map(b => ({ key: "sq" + b, prompt: b + SUP2, answer: b * b }));
export const cubeFacts = (from, to) => range(from, to).map(b => ({ key: "cu" + b, prompt: b + SUP3, answer: b * b * b }));
// n x 1 through n x 10, as in the times tables
export const timesFacts = tables => tables.flatMap(n => range(1, 10).map(b => ({ key: "x" + n + "-" + b, prompt: n + " " + TIMES + " " + b, answer: n * b })));
// (d x 1) / d through (d x 9) / d, as in the division tables
export const divisionFacts = divisors => divisors.flatMap(d => range(1, 9).map(q => ({ key: "d" + d + "-" + q, prompt: (d * q) + " " + DIV + " " + d, answer: q })));

// -- Generated problems (n different ones) --
const SUPS = ["\u2070", "\u00b9", "\u00b2", "\u00b3", "\u2074"];
export const fmtNum = n => Number.isInteger(n) ? n.toLocaleString("en-US") : String(parseFloat(n.toPrecision(12)));
const zeros = z => z + " zero" + (z === 1 ? "" : "s");
function distinct(gen, n) {
  const out = [], seen = new Set();
  for (let t = 0; out.length < n && t < 2000; t++) { const f = gen(); if (!seen.has(f.key)) { seen.add(f.key); out.push(f); } }
  return out;
}
// Multiplying with zeros: (1-5 followed by 1-3 zeros) x (1-3 followed by 0-3 zeros)
export const multZerosFacts = n => distinct(() => {
  const a = ri(1, 5), k = ri(1, 3), b = ri(1, 3), m = ri(0, 3);
  const v1 = a * 10 ** k, v2 = b * 10 ** m, p = v1 * v2;
  return { key: "mz" + v1 + "x" + v2, prompt: fmtNum(v1) + " " + TIMES + " " + fmtNum(v2), answer: p,
    explain: a + " " + TIMES + " " + b + " = " + (a * b) + ", then attach " + zeros(k + m) + ": " + fmtNum(p) };
}, n);
// Division with zeros: (a x b followed by 2-4 zeros) / (b followed by 0-2 zeros)
export const divZerosFacts = n => distinct(() => {
  const a = ri(1, 9), b = ri(1, 9), k = pick([2, 3, 4]), m = pick([0, 1, 2]);
  const dividend = a * b * 10 ** k, divisor = b * 10 ** m, q = a * 10 ** (k - m);
  return { key: "dz" + dividend + "/" + divisor, prompt: fmtNum(dividend) + " " + DIV + " " + fmtNum(divisor), answer: q,
    explain: (a * b) + " " + DIV + " " + b + " = " + a + ", and 10" + SUPS[k] + " " + DIV + " 10" + SUPS[m] + " = 10" + SUPS[k - m] + ", so " + a + " " + TIMES + " " + fmtNum(10 ** (k - m)) + " = " + fmtNum(q) };
}, n);
// Decimal (1-3 decimal places, 0.1 to 9.999) times or divided by 10, 100 or 1000
export const decMentalFacts = n => distinct(() => {
  const mult = Math.random() < 0.5, power = pick([10, 100, 1000]), places = ri(1, 3);
  let dp = ""; for (let i = 0; i < places; i++) dp += ri(i === 0 ? 1 : 0, 9);
  const value = parseFloat(ri(0, 9) + "." + dp);
  const answer = parseFloat((mult ? value * power : value / power).toPrecision(12));
  const e = String(power).length - 1;
  return { key: "dm" + value + (mult ? "x" : "/") + power, prompt: value + " " + (mult ? TIMES : DIV) + " " + fmtNum(power), answer,
    explain: (mult ? TIMES : DIV) + " " + fmtNum(power) + ": move the decimal point " + e + " place" + (e > 1 ? "s" : "") + (mult ? " right" : " left") };
}, n);

// Typed answer matches the number? Commas allowed ("6,000"); nothing else extra.
function numOk(input, answer) {
  const s = String(input).replace(/,/g, "").trim();
  if (!/^(\d+\.?\d*|\.\d+)$/.test(s)) return false;
  return Math.abs(parseFloat(s) - answer) <= 1e-9 * Math.max(1, Math.abs(answer));
}

export default function FactDrill({ newFacts, reviewFacts = [], newNeeded = NEW_NEEDED, timer = 5, timerDisabled = false, reviewLabel, onDone }) {
  const [queue, setQueue] = useState(() => shuffle([
    ...newFacts.map(f => ({ ...f, isNew: true, needed: newNeeded, correct: 0 })),
    ...reviewFacts.map(f => ({ ...f, isNew: false, needed: REVIEW_NEEDED, correct: 0 })),
  ]));
  const total = useRef(newFacts.length + reviewFacts.length).current;
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [round, setRound] = useState(0);        // goes up by one for every question shown
  const [timeLeft, setTimeLeft] = useState(timer);
  const timerRef = useRef(null);
  const inputRef = useRef(null);
  const nextRef = useRef(null);
  const cur = queue[0];

  // Focus "Next Problem" a moment after the answer is shown, so the Enter key that
  // submitted the answer does not also skip past the Correct/Incorrect screen
  useEffect(() => {
    if (!feedback) return;
    const t = setTimeout(() => nextRef.current?.focus(), 300);
    return () => clearTimeout(t);
  }, [feedback]);

  // One timer per question, running only while the question is on screen
  useEffect(() => {
    clearInterval(timerRef.current);
    setTimeLeft(timer);
    if (timerDisabled || !cur) return;
    let left = timer;
    timerRef.current = setInterval(() => {
      left -= 1; setTimeLeft(Math.max(left, 0));
      if (left <= 0) { clearInterval(timerRef.current); setFeedback({ correct: false, timeout: true }); }
    }, 1000);
    setTimeout(() => inputRef.current?.focus(), 80);
    return () => clearInterval(timerRef.current);
  }, [round, timerDisabled]);

  const submit = () => {
    if (feedback || !input.trim()) return;
    clearInterval(timerRef.current);
    setFeedback({ correct: numOk(input, cur.answer) });
  };

  const next = () => {
    const item = { ...cur };
    if (feedback.correct) item.correct += 1; else item.needed += 1;
    const rest = queue.slice(1);
    if (item.correct >= item.needed) {
      if (rest.length === 0) { onDone(); return; }
      setQueue(rest);
    } else {
      const pos = Math.min(rest.length, 3 + Math.floor(Math.random() * 3));
      setQueue([...rest.slice(0, pos), item, ...rest.slice(pos)]);
    }
    setInput(""); setFeedback(null); setRound(r => r + 1);
  };

  if (!cur) return null;
  const cleared = total - queue.length;
  const pct = (timeLeft / timer) * 100;
  const color = timeLeft <= timer * 0.3 ? "var(--red)" : timeLeft <= timer * 0.6 ? "var(--amber)" : "var(--green)";

  return (
    <div>
      {reviewLabel && <div style={{ fontSize: 17, color: "var(--text3)", marginBottom: 8, textAlign: "center" }}>Includes review: {reviewLabel}</div>}
      {!timerDisabled && (
        <div style={{ marginBottom: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, color: "var(--text3)", marginBottom: 4 }}>
            <span>Time</span><span style={{ fontWeight: 700, color }}>{timeLeft}s</span>
          </div>
          <div style={{ height: 6, background: "var(--surface2)", borderRadius: 99, overflow: "hidden" }}>
            <div style={{ height: "100%", width: pct + "%", background: color, borderRadius: 99, transition: "width 0.9s linear" }} />
          </div>
        </div>
      )}
      <div style={{ marginBottom: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, color: "var(--text3)", marginBottom: 4 }}>
          <span>Cleared</span><span>{cleared}/{total}</span>
        </div>
        <div style={{ height: 8, background: "var(--surface2)", borderRadius: 99, overflow: "hidden" }}>
          <div style={{ height: "100%", width: (cleared / total * 100) + "%", background: "var(--green)", borderRadius: 99, transition: "width 0.3s" }} />
        </div>
      </div>
      <div style={{ textAlign: "center", fontSize: 18, fontWeight: 700, color: "var(--orange)", minHeight: 24, marginBottom: 4 }}>{cur.isNew ? "" : "Review"}</div>
      <div style={{ textAlign: "center", fontSize: cur.prompt.length > 11 ? 30 : 40, fontWeight: 900, fontFamily: "var(--mono)", marginBottom: 10 }}>{cur.prompt} = ?</div>
      <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 14 }}>
        {Array.from({ length: cur.needed }).map((_, i) => (
          <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: i < cur.correct ? "var(--green)" : "var(--surface2)", border: "2px solid " + (i < cur.correct ? "var(--green)" : "var(--border2)") }} />
        ))}
      </div>
      {feedback ? (
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: feedback.correct ? "var(--green)" : "var(--red)", marginBottom: 8 }}>
            {feedback.correct ? "Correct!" : feedback.timeout ? "Time's up" : "Incorrect"}
          </div>
          <div style={{ fontSize: 22, fontFamily: "var(--mono)", color: "var(--text2)", marginBottom: cur.explain && !feedback.correct ? 6 : 14 }}>{cur.prompt} = <strong style={{ color: "var(--green)" }}>{fmtNum(cur.answer)}</strong></div>
          {cur.explain && !feedback.correct && <div style={{ fontSize: 18, color: "var(--text2)", marginBottom: 14 }}>{cur.explain}</div>}
          <button className="btn btn-primary" style={{ width: "100%", fontSize: 20 }} onClick={next} ref={nextRef}>Next Problem</button>
        </div>
      ) : (
        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
          <input ref={inputRef} value={input} onChange={e => setInput(e.target.value.replace(/[^0-9.,]/g, ""))}
            onKeyDown={e => e.key === "Enter" && submit()} inputMode="decimal" placeholder="Enter answer" autoFocus
            style={{ textAlign: "center", fontSize: 24, fontFamily: "var(--mono)", fontWeight: 800, padding: "10px", width: 180 }} />
          <button className="btn btn-primary" style={{ fontSize: 20, padding: "10px 20px" }}
            onMouseDown={e => { e.preventDefault(); submit(); }} disabled={!input.trim()}>OK</button>
        </div>
      )}
    </div>
  );
}
