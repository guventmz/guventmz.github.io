const css = `
.fig { display: block; width: 100%; height: auto; overflow: visible; color: var(--ink); }
.fig .ln { fill: none; stroke: currentColor; stroke-opacity: 0.2; stroke-width: 1; }
.fig .route { fill: none; stroke: none; }
.fig text { fill: currentColor; font-size: 13px; paint-order: stroke; stroke: var(--ground); stroke-width: 8px; stroke-linejoin: round; }
.fig .b { font-weight: 600; }
.fig .m { font-size: 11px; fill-opacity: 0.55; }
.fig .mid { text-anchor: middle; }
.fig .end { text-anchor: end; }
.fig .acc { fill: var(--accent); }
.fig text.acc { fill: var(--accent); }
.fig .accs { fill: none; stroke: var(--accent); stroke-width: 2; }
.fig .ink { fill: currentColor; fill-opacity: 0.7; }
.fig .dim { fill: currentColor; fill-opacity: 0.25; }
@media (prefers-reduced-motion: reduce) { .fig .mv { display: none; } }
`;

const svg = (viewBox, label, body) =>
  `<svg class="fig" viewBox="${viewBox}" role="img" aria-label="${label}">${body}</svg>`;

const t = (x, y, text, cls = "") => `<text x="${x}" y="${y}" class="${cls}">${text}</text>`;

const traveller = (id, dur, begin = "0s") => `
  <circle class="acc mv" r="4" opacity="0">
    <animateMotion dur="${dur}" begin="${begin}" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.5;1" calcMode="linear"><mpath href="#${id}"/></animateMotion>
    <animate attributeName="opacity" dur="${dur}" begin="${begin}" repeatCount="indefinite" values="1;1;0;0" keyTimes="0;0.5;0.52;1"/>
  </circle>`;

const kin = () => {
  const loop =
    "M60 120 H330 C392 120 420 62 474 62 V176 C420 176 392 120 330 120 V222 C220 262 70 250 60 132";
  return svg(
    "0 0 640 270",
    "Kin's loop: you speak, the phone transcribes on device, the model calls tools up to four rounds, then Kin answers in an on-device voice.",
    `
    <path class="ln" d="M60 120 H330"/>
    <path class="ln" d="M330 120 C392 120 420 62 474 62"/>
    <path class="ln" d="M474 176 C420 176 392 120 330 120"/>
    <path class="ln" d="M474 52 V186"/>
    <path class="ln" d="M330 120 V222"/>
    <path class="ln" d="M330 222 C220 262 70 250 60 132"/>
    <path id="kin-loop" class="route" d="${loop}"/>
    ${traveller("kin-loop", "9s")}
    ${t(60, 124, "You", "b mid")}
    ${t(190, 116, "Transcript", "b mid")}
    ${t(190, 134, "on device", "m mid")}
    ${t(330, 116, "Model", "b mid")}
    ${t(330, 134, "any backend", "m mid")}
    ${t(446, 124, "up to 4 rounds", "m mid")}
    ${t(490, 66, "remember · forget")}
    ${t(490, 94, "commit · follow up")}
    ${t(490, 122, "reminders · events")}
    ${t(490, 150, "alarms")}
    ${t(490, 178, "web search")}
    ${t(330, 226, "Voice", "b mid")}
    ${t(330, 244, "on device, interruptible", "m mid")}
    ${t(150, 258, "speaks first at check-ins", "m mid")}
  `,
  );
};

const desk = () => {
  const left = "M180 38 C180 72 90 64 90 98 L90 222 C90 258 180 246 180 280 L180 402";
  const right = "M180 38 C180 72 270 64 270 98 L270 222 C270 258 180 246 180 280 L180 402";
  return svg(
    "0 0 360 440",
    "A recurring report uses a vetted SQL template with no model; a new question goes to a text-to-SQL agent. Both pass the same permission check.",
    `
    <path class="ln" d="${left}"/><path class="ln" d="${right}"/>
    <path id="dd-l" class="route" d="${left}"/><path id="dd-r" class="route" d="${right}"/>
    ${traveller("dd-l", "7s")}${traveller("dd-r", "7s", "3.5s")}
    ${t(180, 26, "A business user", "b mid")}
    ${t(90, 122, "Recurring report", "m mid")}
    ${t(90, 168, "Vetted SQL template", "b mid")}
    ${t(90, 187, "exact, no model", "m mid")}
    ${t(270, 122, "New question", "m mid")}
    ${t(270, 168, "Text-to-SQL agent", "b mid")}
    ${t(270, 187, "LangGraph, one domain", "m mid")}
    ${t(180, 300, "Permission check", "b mid")}
    ${t(180, 319, "per domain, audited", "m mid")}
    ${t(180, 364, "Warehouse", "b mid")}
    ${t(180, 426, "View · save · schedule · export", "mid")}
  `,
  );
};

const popout = () => {
  const n = 30;
  const x0 = 24;
  const step = 18.4;
  const score = (i) =>
    0.32 +
    0.14 * Math.sin(i * 0.55) +
    0.42 * Math.exp(-((i - 19) ** 2) / 9) -
    (i >= 6 && i <= 8 ? 0.22 : 0);
  const y = (i) => 112 - score(i) * 100;
  const cx = (i) => x0 + i * step + 7;
  const pts = Array.from({ length: n }, (_, i) => `${cx(i).toFixed(1)} ${y(i).toFixed(1)}`);
  const curve = `M${pts.join(" L")}`;
  const kept = `M${pts.slice(16, 23).join(" L")}`;
  const cells = Array.from({ length: n }, (_, i) => {
    const o = (0.12 + 0.3 * Math.abs(Math.sin(i * 1.3)) + (i >= 16 && i <= 22 ? 0.25 : 0)).toFixed(2);
    return `<rect x="${(x0 + i * step).toFixed(1)}" y="122" width="14" height="30" rx="1.5" fill="currentColor" fill-opacity="${o}"/>`;
  }).join("");
  const beats = Array.from({ length: n / 2 + 1 }, (_, k) => {
    const x = (x0 + k * 2 * step - 2).toFixed(1);
    return `<rect x="${x}" y="166" width="1" height="${k % 4 === 0 ? 10 : 6}" class="dim"/>`;
  }).join("");
  const wx = x0 + 16 * step - 2;
  const ww = 7 * step;
  return svg(
    "0 0 600 220",
    "Schematic of how Popout picks a moment: each frame is scored, shaky frames score low, and the best window is kept with its cuts on the beat.",
    `
    <rect x="${wx}" y="18" width="${ww}" height="164" fill="var(--accent)" fill-opacity="0.1"/>
    <path d="${curve}" fill="none" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="${kept}" class="accs" stroke-linejoin="round"/>
    ${cells}
    ${beats}
    ${t(24, 14, "score per frame", "m")}
    ${t(cx(7), y(7) - 12, "shake", "m mid")}
    ${t(wx + ww / 2, 12, "kept", "acc mid b")}
    ${t(24, 204, "beats, every half second", "m")}
    ${t(576, 204, "schematic", "m end")}
  `,
  );
};

const sms = () =>
  svg(
    "0 0 300 96",
    "The model went from 706 megabytes to 3 megabytes.",
    `
    <rect x="0" y="16" width="300" height="10" class="ink"/>
    ${t(0, 46, "706 MB, fine-tuned BERT", "m")}
    <rect x="0" y="60" width="1.5" height="10" class="acc"/>
    ${t(0, 90, "3 MB, on the phone", "m")}
  `,
  );

const radar = () => {
  const ticks = Array.from(
    { length: 19 },
    (_, i) => `<rect x="${i * 6}" y="20" width="2" height="26" class="${i < 10 ? "ink" : "dim"}"/>`,
  ).join("");
  return svg(
    "0 0 300 96",
    "Nineteen questions from a cheap model, code decides, an LLM only for doubtful cases.",
    `
    ${ticks}
    <path class="ln" d="M124 33 H170" style="stroke-opacity:.4"/>
    <circle cx="178" cy="33" r="4" class="ink"/>
    <path class="ln" d="M178 39 V64 H226" style="stroke-opacity:.4;stroke-dasharray:2 3"/>
    <circle cx="234" cy="64" r="4" class="acc"/>
    ${t(0, 70, "19 questions", "m")}
    ${t(178, 16, "code decides", "m mid")}
    ${t(246, 68, "LLM, if unsure", "m")}
  `,
  );
};

const kompass = () => {
  const rows = [0, 1, 2, 3, 4]
    .map(
      (i) => `
    <rect x="0" y="${12 + i * 11}" width="${60 - i * 7}" height="3" class="ink"/>
    <rect x="84" y="${12 + i * 11}" width="${54 - i * 5}" height="3" class="dim"/>
    <rect x="204" y="${12 + i * 11}" width="${80 - i * 9}" height="3" class="${i === 0 ? "acc" : "ink"}"/>`,
    )
    .join("");
  return svg(
    "0 0 300 96",
    "Dense and keyword rankings fused into one.",
    `${rows}<path class="ln" d="M152 34 H190" style="stroke-opacity:.4"/>
    ${t(0, 90, "dense", "m")}${t(84, 90, "keyword", "m")}${t(204, 90, "fused", "m")}`,
  );
};

const figures = { kin, desk, popout, sms, radar, kompass };

const style = document.createElement("style");
style.textContent = css;
document.head.append(style);

for (const el of document.querySelectorAll("[data-fig]")) {
  el.innerHTML = figures[el.dataset.fig]();
}
