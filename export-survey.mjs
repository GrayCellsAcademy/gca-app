// Exports the end-of-semester survey answers to one text file, with no student names.
//
// Usage (from the gca-app folder):
//   node export-survey.mjs                  -> every class the survey is assigned to
//   node export-survey.mjs "FNMT 019-123"   -> one class only
//   node export-survey.mjs "FNMT 019-123" "FNMT 019-127" "FNMT 019-128"   -> these classes together
//
// You'll be asked for your teacher email and password. Nothing is changed: this script only reads.
// The file is saved in your Downloads folder (outside the project, so it never gets pushed to GitHub).
//
// Answers are grouped by question and shuffled within each question, so they can't be matched
// to a student or to each other.

import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, collection, getDocs, getDoc, doc } from "firebase/firestore";
import readline from "node:readline";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TOPIC_ID = "semester-survey-fall2026-v1";

// Same questions and ids as SemesterSurveyPlayer.jsx
const QUESTIONS = [
  ["Warmups", "warmup_like", "What did you find most helpful or enjoyable about the warmup activities?"],
  ["Warmups", "warmup_change", "If you could change one thing about the warmups, what would it be and why?"],
  ["Classwork", "classwork_like", "What did you like most about the classwork activities?"],
  ["Classwork", "classwork_change", "If you could change one thing about the classwork, what would it be and why?"],
  ["Extra credit", "ec_like", "What did you like most about the extra credit assignments?"],
  ["Extra credit", "ec_change", "What would make the extra credit assignments better?"],
  ["The GCA website", "site_like", "What did you like most about using the GCA website?"],
  ["The GCA website", "site_change", "What would make the GCA website easier or better to use?"],
  ["Last thoughts", "other", "Is there anything else you'd like to tell me about the class or the GCA website?"],
];

const firebaseConfig = {
  apiKey: "AIzaSyACPBcRY31E7a5Sgjeb8SsGdRh9N8rcluw",
  authDomain: "gca-platform-92166.firebaseapp.com",
  projectId: "gca-platform-92166",
  storageBucket: "gca-platform-92166.firebasestorage.app",
  messagingSenderId: "322203934996",
  appId: "1:322203934996:web:2b70fca79ec52cd9222201",
};

const classNames = process.argv.slice(2).map(s => s.trim()).filter(Boolean);
const wanted = new Set(classNames.map(s => s.toLowerCase()));

function ask(question, hidden = false) {
  return new Promise(resolve => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    if (hidden) {
      rl._writeToOutput = s => { if (s.includes(question)) rl.output.write(s); else rl.output.write("*"); };
    }
    rl.question(question, ans => { rl.close(); if (hidden) process.stdout.write("\n"); resolve(ans.trim()); });
  });
}

// Due dates may be a number (ms), a date string "2026-12-15", or a date-time string.
// A date with no time counts as due at 11:59 PM that day.
function dueToMs(due) {
  if (due == null || due === "") return null;
  if (typeof due === "number") return due;
  if (typeof due === "object" && typeof due.toMillis === "function") return due.toMillis();
  const s = String(due);
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return new Date(+m[1], +m[2] - 1, +m[3], 23, 59, 59).getTime();
  const t = Date.parse(s);
  return isNaN(t) ? null : t;
}
const fmt = ms => new Date(ms).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const email = await ask("Teacher email: ");
const password = await ask("Password: ", true);
await signInWithEmailAndPassword(auth, email, password);

// Classes that have the survey assigned
const classSnap = await getDocs(collection(db, "classes"));
let classes = classSnap.docs.map(d => d.data())
  .filter(c => !c.archived)
  .map(c => {
    const a = (c.assignedTopics || []).map(x => (typeof x === "string" ? { topicId: x } : x)).find(x => x.topicId === TOPIC_ID);
    return a ? { ...c, dueMs: dueToMs(a.dueDate) } : null;
  })
  .filter(Boolean);
if (classNames.length) {
  classes = classes.filter(c => wanted.has((c.name || "").trim().toLowerCase()));
  const found = new Set(classes.map(c => (c.name || "").trim().toLowerCase()));
  const notFound = classNames.filter(n => !found.has(n.toLowerCase()));
  if (notFound.length) {
    console.log("These don't have the survey assigned (or no class has that name):");
    notFound.forEach(n => console.log("  " + n));
    if (classes.length === 0) process.exit(1);
    const go = await ask("Export the other classes anyway? (y/n): ");
    if (!/^y/i.test(go)) process.exit(0);
  }
}
if (classes.length === 0) { console.log("No class has the survey assigned yet."); process.exit(1); }

// Warn if a deadline hasn't passed
const now = Date.now();
const open = classes.filter(c => c.dueMs == null || c.dueMs > now);
if (open.length) {
  console.log("\nThe survey is still open in:");
  open.forEach(c => console.log(`  ${c.name}: ${c.dueMs == null ? "no due date set" : "due " + fmt(c.dueMs)}`));
  const go = await ask("Export anyway? (y/n): ");
  if (!/^y/i.test(go)) process.exit(0);
}

// Collect answers. Student names and ids are never written out.
const byQuestion = Object.fromEntries(QUESTIONS.map(q => [q[1], []]));
const summary = [];
let totalStudents = 0, totalDone = 0;
const seen = new Set();
for (const c of classes) {
  let done = 0, students = 0;
  for (const uid of c.studentIds || []) {
    if (seen.has(uid)) continue; // a student in two classes is counted once
    seen.add(uid);
    students++;
    const p = await getDoc(doc(db, "progress", `${uid}_${TOPIC_ID}`));
    const data = p.exists() ? p.data() : null;
    if (!data?.completed || !data?.data?.answers) continue;
    done++;
    for (const [, id] of QUESTIONS) {
      const ans = String(data.data.answers[id] || "").trim();
      if (ans) byQuestion[id].push(ans);
    }
  }
  totalStudents += students; totalDone += done;
  summary.push(`${c.name}: ${done} of ${students} students submitted`);
}

// Write the file
const lines = [];
lines.push("END-OF-SEMESTER SURVEY RESPONSES (no names; answers shuffled within each question)");
lines.push(`Exported ${fmt(now)}`);
lines.push(...summary);
lines.push(`Total: ${totalDone} of ${totalStudents} students`);
lines.push("");
let n = 0, section = "";
for (const [sec, id, text] of QUESTIONS) {
  n++;
  if (sec !== section) { section = sec; lines.push("=".repeat(60), sec.toUpperCase(), "=".repeat(60), ""); }
  lines.push(`Q${n}. ${text}`, `(${byQuestion[id].length} answers)`, "");
  shuffle(byQuestion[id]).forEach(a => lines.push("- " + a.replace(/\s*\n\s*/g, " / ")));
  lines.push("");
}
const stamp = new Date(now).toISOString().slice(0, 10);
const label = classNames.length === 1 ? " " + classNames[0].replace(/[^\w -]/g, "") : "";
let outDir = path.join(os.homedir(), "Downloads");
if (!fs.existsSync(outDir)) outDir = os.homedir();
const outFile = path.join(outDir, `GCA Survey Results${label} ${stamp}.txt`);
fs.writeFileSync(outFile, lines.join("\r\n"), "utf8");

console.log("\n" + summary.join("\n"));
console.log(`\nSaved: ${outFile}`);
console.log("Attach that file in your chat with Claude to get the summary.");
process.exit(0);
