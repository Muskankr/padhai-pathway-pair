import type { Lesson } from "./lesson";
export function escapeHtml(text: string) {
  return text.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c,
  );
}
export function exportHtml(lesson: Lesson) {
  const packData = JSON.stringify(lesson).replace(/</g, "\\u003c");
  const e = escapeHtml;
  const bilingual = lesson.language === "Bilingual";
  const english = lesson.language !== "Hindi";
  const hindi = lesson.language !== "English";
  return `<!doctype html><html lang="${english ? "en" : "hi"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(lesson.title)} — PadhaiPath</title><style>body{font-family:system-ui,sans-serif;max-width:850px;margin:40px auto;padding:0 24px;color:#192d36;line-height:1.8;background:#fbfcf9}h1,h2{line-height:1.3}section{margin:32px 0}p{white-space:pre-line}article,details{padding:16px 0;border-bottom:1px solid #dbe4de}summary{cursor:pointer}small{color:#496259}button{padding:8px 15px}label{display:block}input{margin-right:8px}</style></head><body><script id="padhai-pack" type="application/json">${packData}</script><header><small>PADHAIPATH · OFFLINE LEARNING PACK · ${e(lesson.language)} · ${lesson.source === "sample" ? "Prepared sample lesson" : "AI-adapted lesson"}</small><h1>${e(lesson.title)}</h1></header><section><h2>Original lesson</h2><p>${e(lesson.original)}</p></section>${english ? `<section><h2>Simple English</h2><p>${e(lesson.english)}</p></section>` : ""}${hindi ? `<section lang="hi"><h2>हिंदी में समझें</h2><p>${e(lesson.hindi)}</p></section>` : ""}<section><h2>Key concepts</h2>${lesson.concepts.map((c) => `<article><h3>${e(c.title)}</h3><p>${e(english ? c.description : c.hindi)}</p>${bilingual ? `<p lang="hi">${e(c.hindi)}</p>` : ""}</article>`).join("")}</section><section><h2>Vocabulary</h2>${lesson.vocabulary.map((v) => `<article><strong>${e(v.word)}</strong><p>${e(v.meaning)}</p>${hindi ? `<p lang="hi">${e(v.hindi)}</p>` : ""}</article>`).join("")}</section><section><h2>Real-life examples</h2>${lesson.examples.map((x) => `<article><h3>${e(x.title)}</h3><p>${e(english ? x.description : x.hindi)}</p>${bilingual ? `<p lang="hi">${e(x.hindi)}</p>` : ""}</article>`).join("")}</section><section><h2>Knowledge check</h2>${lesson.quiz.map((q, i) => `<article><h3>${i + 1}. ${e(q.question)}</h3>${hindi ? `<p lang="hi">${e(q.hindi)}</p>` : ""}<fieldset><legend>Choose an answer</legend>${q.options.map((o, j) => `<label><input type="radio" name="q${i}" value="${j}">${e(o)}</label>`).join("")}</fieldset><details><summary>Check answer & explanation</summary><p><strong>${e(q.options[q.correct] ?? "")}</strong> — ${e(q.explanation)}</p></details></article>`).join("")}</section><footer>Everything in this file works without internet. AI adaptation requires internet. Audio availability depends on installed browser voices. Review AI-generated material with a teacher.</footer></body></html>`;
}
export function downloadFile(content: string, filename: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function downloadLesson(lesson: Lesson) {
  downloadFile(
    exportHtml(lesson),
    `${lesson.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.html`,
    "text/html",
  );
}
export function downloadQuiz(lesson: Lesson) {
  downloadFile(
    JSON.stringify({ title: lesson.title, language: lesson.language, quiz: lesson.quiz }, null, 2),
    "padhaipath-quiz.json",
    "application/json",
  );
}
