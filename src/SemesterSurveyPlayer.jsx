import { useState, useEffect, useRef } from "react";
import useActivityTracking from "./core/useActivityTracking";
import { saveProgress, getProgress } from "./core/firebase";

export const TOPIC_ID = "semester-survey-fall2026-v1";
const TITLE = "End-of-Semester Survey";

// Kept in this order on purpose: each part of the class (warmup, classwork, extra credit),
// then the website as a whole, then an open last question.
// export-survey.mjs reads the answers by these ids, so do not change an id once students start.
export const SURVEY_SECTIONS = [
  { title: "Warmups", questions: [
    { id: "warmup_like",   text: "What did you find most helpful or enjoyable about the warmup activities?" },
    { id: "warmup_change", text: "If you could change one thing about the warmups, what would it be and why?" },
  ]},
  { title: "Classwork", questions: [
    { id: "classwork_like",   text: "What did you like most about the classwork activities?" },
    { id: "classwork_change", text: "If you could change one thing about the classwork, what would it be and why?" },
  ]},
  { title: "Extra credit", questions: [
    { id: "ec_like",   text: "What did you like most about the extra credit assignments?" },
    { id: "ec_change", text: "What would make the extra credit assignments better?" },
  ]},
  { title: "The GCA website", questions: [
    { id: "site_like",   text: "What did you like most about using the GCA website?" },
    { id: "site_change", text: "What would make the GCA website easier or better to use?" },
  ]},
  { title: "Last thoughts", questions: [
    { id: "other", text: "Is there anything else you'd like to tell me about the class or the GCA website?" },
  ]},
];
const ALL_QUESTIONS = SURVEY_SECTIONS.flatMap(s => s.questions);
const MAX_LEN = 2000;

const emptyAnswers = () => Object.fromEntries(ALL_QUESTIONS.map(q => [q.id, ""]));

export default function SemesterSurveyPlayer({ user, topic, onHome }) {
  useActivityTracking(user, TOPIC_ID, TITLE);
  const topicId = topic?.id || TOPIC_ID;

  const [answers, setAnswers] = useState(emptyAnswers);
  const [loading, setLoading] = useState(true);
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedNote, setSavedNote] = useState("");
  const [missing, setMissing] = useState([]);
  const draftTimer = useRef(null);
  const latest = useRef(answers);
  latest.current = answers;

  useEffect(() => {
    const load = async () => {
      const prog = await getProgress(user.id, topicId);
      if (prog?.data?.completed) { setDone(true); setLoading(false); return; }
      if (prog?.data?.answers) setAnswers({ ...emptyAnswers(), ...prog.data.answers });
      setLoading(false);
    };
    load();
    return () => clearTimeout(draftTimer.current);
  }, []);

  const answeredCount = a => ALL_QUESTIONS.filter(q => (a[q.id] || "").trim()).length;

  // Drafts are saved a moment after the student stops typing, so nothing is lost
  // if they leave and come back before submitting.
  const saveDraft = async () => {
    clearTimeout(draftTimer.current);
    const a = latest.current;
    try {
      await saveProgress(user.id, topicId, {
        started: true, completed: false,
        percentComplete: Math.min(99, Math.round((answeredCount(a) / ALL_QUESTIONS.length) * 100)),
        data: { answers: a, completed: false },
      });
      setSavedNote("Draft saved");
    } catch { setSavedNote(""); }
  };

  const change = (id, value) => {
    setAnswers(prev => ({ ...prev, [id]: value.slice(0, MAX_LEN) }));
    setMissing(m => m.filter(x => x !== id));
    setSavedNote("");
    clearTimeout(draftTimer.current);
    draftTimer.current = setTimeout(saveDraft, 1500);
  };

  const submit = async () => {
    const empty = ALL_QUESTIONS.filter(q => !(answers[q.id] || "").trim()).map(q => q.id);
    if (empty.length) {
      setMissing(empty);
      document.getElementById("q-" + empty[0])?.focus();
      return;
    }
    clearTimeout(draftTimer.current);
    setSaving(true);
    try {
      const clean = Object.fromEntries(ALL_QUESTIONS.map(q => [q.id, answers[q.id].trim()]));
      await saveProgress(user.id, topicId, {
        started: true, completed: true, percentComplete: 100,
        data: { answers: clean, completed: true },
      });
      setDone(true);
    } catch {
      setSavedNote("Could not submit. Check your connection and try again.");
    }
    setSaving(false);
  };

  if (loading) return <div style={{ display: "flex", justifyContent: "center", padding: 60 }}><div className="spinner" /></div>;

  if (done) return (
    <div style={{ maxWidth: 520, margin: "0 auto", textAlign: "center", padding: "clamp(16px,3vw,32px)" }}>
      <div className="card">
        <div style={{ fontSize: 44, fontWeight: 900, color: "var(--green)", marginBottom: 12 }}>Thank you!</div>
        <p style={{ fontSize: 20, color: "var(--text2)", marginBottom: 24 }}>
          Your survey is submitted. Your answers will help make this class better for future students.
        </p>
        <button className="btn btn-primary btn-lg" style={{ width: "100%" }} onClick={onHome}>Back to Home</button>
      </div>
    </div>
  );

  let n = 0;
  const count = answeredCount(answers);
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", padding: "clamp(16px,3vw,32px)" }} className="dot-bg">
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 24 }}>{TITLE}</div>
            <div style={{ fontSize: 18, color: "var(--text3)" }}>{count} of {ALL_QUESTIONS.length} answered</div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={async () => { await saveDraft(); onHome(); }}>Back to Home</button>
        </div>

        <div className="card" style={{ marginBottom: 16 }}>
          <p style={{ fontSize: 19, color: "var(--text2)", margin: 0, lineHeight: 1.5 }}>
            Please answer honestly. There are no right or wrong answers, and what you write does not affect your grade.
            When your teacher reads the responses, they are grouped together with no names attached.
            Your answers save as you type, so you can come back and finish later.
          </p>
        </div>

        {SURVEY_SECTIONS.map(sec => (
          <div key={sec.title} className="card" style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 12 }}>{sec.title}</div>
            {sec.questions.map(q => {
              n += 1;
              const isMissing = missing.includes(q.id);
              return (
                <div key={q.id} style={{ marginBottom: 18 }}>
                  <label htmlFor={"q-" + q.id} style={{ display: "block", fontSize: 19, fontWeight: 700, marginBottom: 8, lineHeight: 1.4 }}>
                    {n}. {q.text}
                  </label>
                  <textarea id={"q-" + q.id} value={answers[q.id]} rows={4}
                    onChange={e => change(q.id, e.target.value)} onBlur={saveDraft}
                    style={{ width: "100%", boxSizing: "border-box", fontSize: 18, lineHeight: 1.5, padding: "10px 12px",
                      borderRadius: "var(--radius-sm)", resize: "vertical", fontFamily: "inherit",
                      border: "2px solid " + (isMissing ? "var(--red)" : "var(--border)"),
                      background: "var(--surface)", color: "var(--text)" }} />
                  {isMissing && <div style={{ fontSize: 16, color: "var(--red)", marginTop: 4 }}>Please answer this question.</div>}
                </div>
              );
            })}
          </div>
        ))}

        {missing.length > 0 && (
          <div style={{ fontSize: 18, color: "var(--red)", textAlign: "center", marginBottom: 10 }}>
            {missing.length === 1 ? "One question still needs an answer." : `${missing.length} questions still need answers.`}
          </div>
        )}
        <button className="btn btn-primary btn-lg" style={{ width: "100%", fontSize: 20 }} onClick={submit} disabled={saving}>
          {saving ? "Submitting..." : "Submit Survey"}
        </button>
        <div style={{ textAlign: "center", fontSize: 16, color: "var(--text3)", marginTop: 8, minHeight: 20 }}>{savedNote}</div>
      </div>
    </div>
  );
}
