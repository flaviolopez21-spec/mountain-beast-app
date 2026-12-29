const VO2_BADGES = [
  "Started the Engine", "Showed Up Again", "First Build Week", "Smart Deload",
  "Engine Builder", "Hill Strong", "Longer Intervals Unlocked", "Absorbed the Work",
  "4-Minute Engine", "Full VO₂ Session", "Peak Week", "Purpose Engine Rebuilt"
];
const S = (type, title, minutes, effort, warmup = [], main = [], cooldown = [], victory = "") => ({
  type, title, minutes, effort, warmup, main, cooldown, victory
});
const WEEK = (phase, theme, target, victory, sessions) => ({
  phase, theme, target, victory,
  days: sessions.map(([type, title, minutes, effort, warmup = [], main = [], cooldown = []]) =>
    S(type, title, minutes, effort, warmup, main, cooldown)
  )
});
const VO2_WEEKS = [
  WEEK(1, "Start clean", "150–170 min", "Complete the week without feeling destroyed.", [
    ["Zone 2 Walk","Zone 2 walk",30,"4/10",[],["Comfortable outdoor walk; full-sentence pace"],["2–5 min easy"]],
    ["Strength A","Strength A",30,"5/10",["5 min easy"],["Leg press or goblet squat 3×5","DB bench or push-ups 3×5","Seated cable row 3×8","RDL or hamstring curl 3×8","Plank 3×20–40 sec"],["Optional 10 min easy walk"]],
    ["VO₂ Intervals","VO₂ intro intervals",30,"8/10",["10 min easy"],["5 rounds: 1 min hard + 2 min easy"],["5–10 min easy"]],
    ["Recovery Walk","Recovery walk",25,"2–3/10",[],["20–30 min very easy"],["Light mobility"]],
    ["Tempo/Incline","Incline or hill walk",25,"5–6/10",["5 min easy"],["15 min controlled incline/hills"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or easy hike",55,"4/10",[],["50–60 min easy; no pack or tiny day pack"],["Feet and joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(1, "Repeat and settle in", "170–190 min", "Same workouts feel slightly less intimidating.", [
    ["Zone 2 Walk","Zone 2 walk",35,"4–5/10",[],["35 min full-sentence pace"],["Easy finish"]],
    ["Strength A","Strength A",30,"5/10",["5 min easy"],["Strength A; leave 2–3 reps in reserve"],["Easy walk optional"]],
    ["VO₂ Intervals","VO₂ intervals",33,"8/10",["10 min easy"],["6 rounds: 1 min hard + 2 min easy"],["5–10 min easy"]],
    ["Recovery Walk","Recovery walk",27,"2–3/10",[],["25–30 min very easy"],["Light mobility"]],
    ["Tempo/Incline","Incline or hill walk",30,"5–6/10",["5 min easy"],["20 min controlled incline/hills"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or easy hike",65,"4/10",[],["60–70 min easy"],["Feet and joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(1, "First real build week", "190–215 min", "Breathing gets hard, but you stay in control.", [
    ["Zone 2 Walk","Zone 2 walk",40,"4–5/10",[],["40 min controlled"],["Easy finish"]],
    ["Strength A","Strength A",35,"5/10",["5 min easy"],["Strength A; clean reps only"],["Mobility"]],
    ["VO₂ Intervals","VO₂ intervals",35,"8/10",["10 min easy"],["5 rounds: 90 sec hard + 2 min easy"],["5–10 min easy"]],
    ["Recovery Walk","Recovery walk",30,"2–3/10",[],["25–35 min easy"],["Light mobility"]],
    ["Tempo/Incline","Tempo incline walk",30,"6–7/10",["10 min easy"],["15 min steady strong"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or easy hike",72,"4/10",[],["70–75 min easy"],["Feet and joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(1, "Deload and absorb", "145–170 min", "Finish the week fresher than you started.", [
    ["Zone 2 Walk","Zone 2 walk",32,"4/10",[],["30–35 min easy"],["Easy finish"]],
    ["Mobility","Light strength or mobility",25,"3–4/10",["5 min easy"],["Reduce normal strength volume by 40–50%"],["Mobility"]],
    ["VO₂ Intervals","Easy VO₂ practice",27,"7–8/10",["10 min easy"],["4 rounds: 1 min hard + 2 min easy"],["5–10 min easy"]],
    ["Recovery Walk","Recovery walk",25,"2–3/10",[],["20–30 min easy"],["Light mobility"]],
    ["Tempo/Incline","Easy hills or incline",25,"4–5/10",["5 min easy"],["15 min easy hills"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk",60,"4/10",[],["55–65 min easy"],["Finish fresh"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(2, "Step into real intervals", "210–235 min", "Complete 2-minute intervals without sprinting.", [
    ["Zone 2 Walk","Zone 2 walk",42,"4–5/10",[],["40–45 min controlled"],["Easy finish"]],
    ["Strength A","Strength A",35,"5/10",["5 min easy"],["Strength A; 2–3 reps in reserve"],["Mobility"]],
    ["VO₂ Intervals","VO₂ intervals",38,"8–9/10",["10–12 min easy"],["4 rounds: 2 min hard + 3 min easy"],["8–10 min easy"]],
    ["Recovery Walk","Recovery walk",30,"2–3/10",[],["25–35 min easy"],["Light mobility"]],
    ["Tempo/Incline","Tempo incline walk",30,"6–7/10",["10 min easy"],["15 min strong steady"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or hike",80,"4/10",[],["75–85 min easy; optional 5–10 lb pack"],["Joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(2, "More time under control", "230–255 min", "Feel stronger on hills.", [
    ["Zone 2 Walk","Zone 2 walk",45,"4–5/10",[],["45 min controlled"],["Easy finish"]],
    ["Strength B","Strength A or B",35,"5/10",["5 min easy"],["Choose Strength A or B; clean reps"],["Mobility"]],
    ["VO₂ Intervals","VO₂ intervals",43,"8–9/10",["10–12 min easy"],["5 rounds: 2 min hard + 3 min easy"],["8–10 min easy"]],
    ["Recovery Walk","Recovery walk",30,"2–3/10",[],["30 min easy"],["Light mobility"]],
    ["Hill Repeats","Hill repeats",35,"6–8/10",["10 min easy"],["6 rounds: 1 min uphill strong + 2 min easy"],["5–10 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or hike",87,"4/10",[],["85–90 min easy; optional 5–10 lb pack"],["Joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(2, "First big confidence week", "245–270 min", "Prove you can handle longer hard work.", [
    ["Zone 2 Walk","Zone 2 walk",47,"4–5/10",[],["45–50 min controlled"],["Easy finish"]],
    ["Strength B","Strength A or B",35,"5/10",["5 min easy"],["Choose Strength A or B"],["Mobility"]],
    ["VO₂ Intervals","VO₂ intervals",44,"8–9/10",["12 min easy"],["4 rounds: 3 min hard + 3 min easy"],["8–10 min easy"]],
    ["Recovery Walk","Recovery walk",32,"2–3/10",[],["30–35 min easy"],["Light mobility"]],
    ["Tempo/Incline","Tempo incline walk",35,"6–7/10",["10 min easy"],["20 min steady strong"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or hike",95,"4/10",[],["90–100 min easy; 5–10 lb only if joints feel good"],["Joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(2, "Deload and lock it in", "185–215 min", "Feel hungry for the next phase, not beaten down.", [
    ["Zone 2 Walk","Zone 2 walk",37,"4/10",[],["35–40 min easy"],["Easy finish"]],
    ["Mobility","Light strength or mobility",25,"3–4/10",["5 min easy"],["Reduce volume by 40–50%"],["Mobility"]],
    ["VO₂ Intervals","Controlled intervals",38,"8/10",["10 min easy"],["4 rounds: 2 min hard + 3 min easy"],["8–10 min easy"]],
    ["Recovery Walk","Recovery walk",27,"2–3/10",[],["25–30 min easy"],["Light mobility"]],
    ["Tempo/Incline","Easy incline walk",27,"4–5/10",["5 min easy"],["15–20 min easy incline"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk",75,"4/10",[],["70–80 min easy"],["Finish fresh"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(3, "Enter the 4-minute phase", "255–285 min", "Finish 4-minute intervals with discipline, not panic.", [
    ["Zone 2 Walk","Zone 2 walk",50,"4–5/10",[],["50 min controlled"],["Easy finish"]],
    ["Strength A","Strength A",35,"5/10",["5 min easy"],["Strength A; no grinding"],["Mobility"]],
    ["VO₂ Intervals","4-minute VO₂ intervals",42,"8–9/10",["12 min easy"],["3 rounds: 4 min hard + 3 min easy"],["8–10 min easy"]],
    ["Recovery Walk","Recovery walk",32,"2–3/10",[],["30–35 min easy"],["Light mobility"]],
    ["Tempo/Incline","Tempo incline walk",35,"6–7/10",["10 min easy"],["20 min steady strong"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or hike",105,"4/10",[],["100–110 min easy; 10–15 lb only if joints feel good"],["Joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(3, "Full VO₂ max work", "280–310 min", "Complete the hardest clean week of the block.", [
    ["Zone 2 Walk","Zone 2 walk",52,"4–5/10",[],["50–55 min controlled"],["Easy finish"]],
    ["Strength B","Strength A or B",35,"5/10",["5 min easy"],["Choose Strength A or B"],["Mobility"]],
    ["VO₂ Intervals","Full VO₂ session",50,"8–9/10",["12–15 min easy"],["4 rounds: 4 min hard + 3 min easy"],["8–10 min easy"]],
    ["Recovery Walk","Recovery walk",35,"2–3/10",[],["30–40 min easy"],["Light mobility"]],
    ["Tempo/Incline","Hill or incline tempo",37,"6–7/10",["10 min easy"],["20–25 min strong controlled"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or hike",115,"4/10",[],["110–120 min easy; 10–15 lb only if ready"],["Joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(3, "Strongest week", "290–320 min", "Complete the strongest week without extra ego work.", [
    ["Zone 2 Walk","Zone 2 walk",57,"4–5/10",[],["55–60 min controlled"],["Easy finish"]],
    ["Strength A","Light Strength A",32,"4–5/10",["5 min easy"],["Strength A lighter than normal"],["Mobility"]],
    ["VO₂ Intervals","Peak VO₂ intervals",52,"8–9/10",["12–15 min easy"],["4 rounds: 4 min hard + 3 min easy"],["10 min easy"]],
    ["Recovery Walk","Recovery walk",32,"2–3/10",[],["30–35 min easy"],["Light mobility"]],
    ["Tempo/Incline","Tempo incline walk",40,"6–7/10",["10 min easy"],["25 min steady strong"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or hike",120,"4/10",[],["120 min easy and controlled"],["Joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(3, "Test and celebrate", "180–230 min", "Beat Week 1 in pace, HR, distance, confidence, or VO₂ max.", [
    ["Zone 2 Walk","Zone 2 walk",40,"4/10",[],["35–45 min easy"],["Easy finish"]],
    ["Mobility","Light strength or mobility",25,"3–4/10",["5 min easy"],["Light support work only"],["Mobility"]],
    ["VO₂ Intervals","Final VO₂ session",43,"8–9/10",["12 min easy"],["3 rounds: 4 min hard + 3 min easy"],["10 min easy"]],
    ["Recovery Walk","Recovery walk",27,"2–3/10",[],["25–30 min easy"],["Light mobility"]],
    ["Recovery Walk","Easy walk",25,"2–3/10",[],["20–30 min easy"],["Finish fresh"]],
    ["Benchmark","Benchmark day",30,"7–9/10",["10–12 min progressive"],["Choose: 30-min same-route walk; 12-min run/walk; or 90-min confidence hike"],["10 min easy; record distance, HR, effort, confidence"]],
    ["Rest","Full rest",0,"Rest",[],["Celebrate and recover"],[]]
  ])
];
const STRENGTH_A = ["Leg press or goblet squat — 3×5","DB bench press or push-ups — 3×5","Seated cable row — 3×8","RDL or hamstring curl — 3×8","Plank — 3×20–40 sec"];
const STRENGTH_B = ["Trap bar deadlift, RDL, or hinge machine — 3×5","Split squat or step-up — 2×8/leg","Lat pulldown — 3×8","DB shoulder press — 3×5","Dead bug — 3×8/side"];

/* ── Cardio + Hiking Focus program ─────────────────────────────────────── */
// Mobility circuits — bodyweight + bands + light dumbbells, no gym needed
const MOB_A1 = ["Banded clamshell — 3×12/side","Glute bridge — 3×15","Step-up (stair or chair) — 3×10/leg","Push-up — 3×8","Dead bug — 3×6/side","Calf raise — 3×15"];
const MOB_A2 = ["Banded lateral walk — 3×12/side","Single-leg glute bridge — 3×10/side","Step-up with knee drive — 3×12/leg","Incline push-up — 3×10","Bird dog — 3×8/side","Single-leg calf raise — 3×12"];
const MOB_A3 = ["Banded monster walk — 3×15/side","Bulgarian split squat (bodyweight) — 3×8/leg","Tempo step-up — 3×10/leg","Push-up — 3×12","Plank rotation — 3×8/side","Single-leg calf raise — 3×15"];
// Active flexibility — hiking-joint prep, no equipment
const MOB_B1 = ["Hip flexor stretch — 60 sec/side","Pigeon pose — 60 sec/side","Cat-cow — 2×10","Walking lunge — 2×10/leg","Child's pose to downward dog — 2×8"];
const MOB_B2 = ["Deep squat hold — 60 sec","90/90 hip rotation — 2×10/side","Lateral lunge — 3×10/leg","Banded hip circles — 3×12/side","Thoracic rotation — 2×10/side"];
const MOB_B3 = ["Single-leg balance hold — 60 sec/side","Deep lunge with reach — 3×8/side","Banded squat walk — 3×15","Hip airplane — 3×8/side","Thoracic windmill — 3×6/side"];

const CARDIO_BADGES = [
  "Laced Up","Two Weeks Steady","First Hike Finished","Smarter Not Harder",
  "Engine Building","Hills Unlocked","Confidence Week","Halfway There",
  "Strong Finish","Endurance Mode","Peak Week","Rainier Ready"
];
const CARDIO_WEEKS = [
  // ── Phase 1 · Foundation ──────────────────────────────────────────────
  WEEK(1,"Start easy and clean","140–165 min","Finish every session feeling like you could do a little more.", [
    ["Zone 2 Walk","Zone 2 walk",30,"4/10",[],["Comfortable outdoor walk; full-sentence pace"],["2–5 min easy"]],
    ["Mobility","Hiking mobility A",27,"3–4/10",["5 min easy walk"],MOB_A1,["Light stretch"]],
    ["VO₂ Intervals","VO₂ intro intervals",30,"8/10",["10 min easy"],["5 rounds: 1 min hard + 2 min easy"],["5–10 min easy"]],
    ["Recovery Walk","Recovery walk",25,"2–3/10",[],["20–30 min very easy"],["Light stretch"]],
    ["Tempo/Incline","Incline or hill walk",25,"5–6/10",["5 min easy"],["15 min controlled incline or hills"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or easy hike",55,"4/10",[],["50–60 min easy; no pack"],["Feet and joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(1,"Repeat and settle in","155–180 min","Same sessions feel a little easier.", [
    ["Zone 2 Walk","Zone 2 walk",35,"4–5/10",[],["35 min full-sentence pace"],["Easy finish"]],
    ["Mobility","Hiking mobility A",27,"3–4/10",["5 min easy walk"],MOB_A1,["Light stretch"]],
    ["VO₂ Intervals","VO₂ intervals",33,"8/10",["10 min easy"],["6 rounds: 1 min hard + 2 min easy"],["5–10 min easy"]],
    ["Recovery Walk","Recovery walk",27,"2–3/10",[],["25–30 min very easy"],["Light stretch"]],
    ["Tempo/Incline","Incline or hill walk",30,"5–6/10",["5 min easy"],["20 min controlled incline"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or easy hike",65,"4/10",[],["60–70 min easy"],["Feet and joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(1,"First real build","175–200 min","Breathing gets hard, but you stay in control.", [
    ["Zone 2 Walk","Zone 2 walk",40,"4–5/10",[],["40 min controlled"],["Easy finish"]],
    ["Mobility","Hiking mobility A — add reps",30,"3–4/10",["5 min easy walk"],MOB_A1,["Mobility"]],
    ["VO₂ Intervals","VO₂ intervals",35,"8/10",["10 min easy"],["5 rounds: 90 sec hard + 2 min easy"],["5–10 min easy"]],
    ["Recovery Walk","Recovery walk",30,"2–3/10",[],["25–35 min easy"],["Light stretch"]],
    ["Tempo/Incline","Tempo incline walk",30,"6–7/10",["10 min easy"],["15 min steady strong"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or easy hike",72,"4/10",[],["70–75 min easy"],["Feet and joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(1,"Deload and absorb","130–155 min","Finish fresher than you started.", [
    ["Zone 2 Walk","Zone 2 walk",30,"4/10",[],["30 min easy"],["Easy finish"]],
    ["Mobility","Active flexibility",22,"2–3/10",["5 min easy walk"],MOB_B1,["Light stretch"]],
    ["VO₂ Intervals","Easy VO₂ practice",27,"7–8/10",["10 min easy"],["4 rounds: 1 min hard + 2 min easy"],["5–10 min easy"]],
    ["Recovery Walk","Recovery walk",22,"2–3/10",[],["20–25 min easy"],["Light stretch"]],
    ["Tempo/Incline","Easy hills",22,"4–5/10",["5 min easy"],["12 min easy hills"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk",55,"4/10",[],["50–60 min easy"],["Finish fresh"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  // ── Phase 2 · Build ───────────────────────────────────────────────────
  WEEK(2,"Step into real intervals","190–215 min","Finish 2-minute intervals without sprinting.", [
    ["Zone 2 Walk","Zone 2 walk",42,"4–5/10",[],["40–45 min controlled"],["Easy finish"]],
    ["Mobility","Hiking mobility B",30,"3–4/10",["5 min easy walk"],MOB_A2,["Light stretch"]],
    ["VO₂ Intervals","VO₂ intervals",38,"8–9/10",["10–12 min easy"],["4 rounds: 2 min hard + 3 min easy"],["8–10 min easy"]],
    ["Recovery Walk","Recovery walk",30,"2–3/10",[],["25–35 min easy"],["Light stretch"]],
    ["Tempo/Incline","Tempo incline walk",30,"6–7/10",["10 min easy"],["15 min strong steady"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or hike",80,"4/10",[],["75–85 min easy; optional light pack"],["Joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(2,"More time under control","215–240 min","Feel stronger on hills.", [
    ["Zone 2 Walk","Zone 2 walk",45,"4–5/10",[],["45 min controlled"],["Easy finish"]],
    ["Mobility","Hiking mobility B — add reps",30,"3–4/10",["5 min easy walk"],MOB_A2,["Light stretch"]],
    ["VO₂ Intervals","VO₂ intervals",43,"8–9/10",["10–12 min easy"],["5 rounds: 2 min hard + 3 min easy"],["8–10 min easy"]],
    ["Recovery Walk","Recovery walk",30,"2–3/10",[],["30 min easy"],["Light stretch"]],
    ["Hill Repeats","Hill repeats",35,"6–8/10",["10 min easy"],["6 rounds: 1 min uphill strong + 2 min easy"],["5–10 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or hike",87,"4/10",[],["85–90 min easy; optional light pack"],["Joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(2,"Confidence week","230–255 min","Prove you can handle longer work.", [
    ["Zone 2 Walk","Zone 2 walk",47,"4–5/10",[],["45–50 min controlled"],["Easy finish"]],
    ["Mobility","Active flexibility B",28,"2–3/10",["5 min easy walk"],MOB_B2,["Light stretch"]],
    ["VO₂ Intervals","VO₂ intervals",44,"8–9/10",["12 min easy"],["4 rounds: 3 min hard + 3 min easy"],["8–10 min easy"]],
    ["Recovery Walk","Recovery walk",32,"2–3/10",[],["30–35 min easy"],["Light stretch"]],
    ["Tempo/Incline","Tempo incline walk",35,"6–7/10",["10 min easy"],["20 min steady strong"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or hike",95,"4/10",[],["90–100 min easy; light pack if joints feel good"],["Joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(2,"Deload and lock it in","165–195 min","Feel hungry for the next phase.", [
    ["Zone 2 Walk","Zone 2 walk",37,"4/10",[],["35–40 min easy"],["Easy finish"]],
    ["Mobility","Active flexibility B",22,"2–3/10",["5 min easy walk"],MOB_B2,["Light stretch"]],
    ["VO₂ Intervals","Controlled intervals",38,"8/10",["10 min easy"],["4 rounds: 2 min hard + 3 min easy"],["8–10 min easy"]],
    ["Recovery Walk","Recovery walk",25,"2–3/10",[],["25 min easy"],["Light stretch"]],
    ["Tempo/Incline","Easy incline walk",25,"4–5/10",["5 min easy"],["15 min easy incline"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk",72,"4/10",[],["70–75 min easy"],["Finish fresh"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  // ── Phase 3 · Peak ────────────────────────────────────────────────────
  WEEK(3,"Enter the 4-minute phase","240–270 min","Finish 4-minute intervals with control, not panic.", [
    ["Zone 2 Walk","Zone 2 walk",50,"4–5/10",[],["50 min controlled"],["Easy finish"]],
    ["Mobility","Hiking mobility C",30,"3–4/10",["5 min easy walk"],MOB_A3,["Light stretch"]],
    ["VO₂ Intervals","4-minute VO₂ intervals",42,"8–9/10",["12 min easy"],["3 rounds: 4 min hard + 3 min easy"],["8–10 min easy"]],
    ["Recovery Walk","Recovery walk",32,"2–3/10",[],["30–35 min easy"],["Light stretch"]],
    ["Tempo/Incline","Tempo incline walk",35,"6–7/10",["10 min easy"],["20 min steady strong"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or hike",105,"4/10",[],["100–110 min easy; 10 lb pack if ready"],["Joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(3,"Full endurance mode","265–295 min","Complete the hardest clean week of the block.", [
    ["Zone 2 Walk","Zone 2 walk",52,"4–5/10",[],["50–55 min controlled"],["Easy finish"]],
    ["Mobility","Hiking mobility C — full circuit",32,"3–4/10",["5 min easy walk"],MOB_A3,["Light stretch"]],
    ["VO₂ Intervals","Full VO₂ session",50,"8–9/10",["12–15 min easy"],["4 rounds: 4 min hard + 3 min easy"],["8–10 min easy"]],
    ["Recovery Walk","Recovery walk",35,"2–3/10",[],["30–40 min easy"],["Light stretch"]],
    ["Tempo/Incline","Hill or incline tempo",37,"6–7/10",["10 min easy"],["20–25 min strong controlled"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or hike",115,"4/10",[],["110–120 min easy; 10–15 lb pack if ready"],["Joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(3,"Strongest week","275–310 min","Your best output without ego.", [
    ["Zone 2 Walk","Zone 2 walk",57,"4–5/10",[],["55–60 min controlled"],["Easy finish"]],
    ["Mobility","Active flexibility C",28,"2–3/10",["5 min easy walk"],MOB_B3,["Light stretch"]],
    ["VO₂ Intervals","Peak VO₂ intervals",52,"8–9/10",["12–15 min easy"],["4 rounds: 4 min hard + 3 min easy"],["10 min easy"]],
    ["Recovery Walk","Recovery walk",32,"2–3/10",[],["30–35 min easy"],["Light stretch"]],
    ["Tempo/Incline","Tempo incline walk",40,"6–7/10",["10 min easy"],["25 min steady strong"],["5 min easy"]],
    ["Long Walk/Hike/Ruck","Long walk or hike",120,"4/10",[],["120 min easy and controlled; 10–15 lb pack"],["Joint check"]],
    ["Rest","Rest",0,"Rest",[],["Full rest"],[]]
  ]),
  WEEK(3,"Test and celebrate","165–210 min","Beat Week 1 in pace, endurance, or confidence.", [
    ["Zone 2 Walk","Zone 2 walk",40,"4/10",[],["35–45 min easy"],["Easy finish"]],
    ["Mobility","Full mobility flow",25,"2–3/10",["5 min easy walk"],MOB_B3,["Light stretch"]],
    ["VO₂ Intervals","Final VO₂ session",43,"8–9/10",["12 min easy"],["3 rounds: 4 min hard + 3 min easy"],["10 min easy"]],
    ["Recovery Walk","Recovery walk",27,"2–3/10",[],["25–30 min easy"],["Light stretch"]],
    ["Recovery Walk","Easy walk",25,"2–3/10",[],["20–30 min easy"],["Finish fresh"]],
    ["Benchmark","Benchmark day",30,"7–9/10",["10–12 min progressive"],["Choose: 30-min same-route walk; or 90-min confidence hike with pack"],["10 min easy; record distance, HR, effort, confidence"]],
    ["Rest","Full rest",0,"Rest",[],["Celebrate. You built a real engine."],[]]
  ])
];

const PROGRAMS = {
  "vo2-rebuild": {
    id: "vo2-rebuild",
    name: "12-Week VO₂ Max Rebuild",
    shortName: "VO₂ Max Rebuild",
    weeks: VO2_WEEKS,
    badges: VO2_BADGES
  },
  "cardio-hiking": {
    id: "cardio-hiking",
    name: "12-Week Cardio + Hiking Focus",
    shortName: "Cardio + Hiking",
    weeks: CARDIO_WEEKS,
    badges: CARDIO_BADGES
  }
};
// Program definitions are included in the app bundle for offline use.
// Each timed block supplies the written prescription and the timer from the same values.
const catalog = {
  "vo2-rebuild": ["VO₂ Intervals", "Build aerobic capacity with walking, controlled intervals and a weekly long outing.", ["Base","Intervals","Peak"],"Walking route or treadmill, weights","Keep one easy walk, one interval day and one strength day."],
  "cardio-hiking": ["Long Walk/Hike/Ruck","Prepare for longer days on trail with hills, mobility and progressive hikes.",["Footing","Climbing","Distance"],"Hills or incline, bands, walking shoes","Prioritize one easy walk, one mobility day and one hike."],
  "5k-builder": ["Run / Walk","Build toward a comfortable 5K with three run/walk sessions each week.",["Run & walk","Longer runs","5K route"],"Walking shoes and a flat route","Keep two easy run/walk days separated by at least one day off running."],
  "strength-base": ["Strength A","Practice full-body lifting twice a week and build toward a controlled 5×5 on your main lifts.",["Technique","Build sets","Consolidate"],"Gym or dumbbells and a bench","Keep A and B on separate days with at least one rest day between. Use fewer sets if needed."],
  "ruck-builder": ["Long Walk/Hike/Ruck","Start unloaded and build toward an hour on foot with an optional light pack.",["Unloaded","Light pack","Time on feet"],"Flat route, comfortable pack and shoes","Keep the unloaded walk and one short pack outing. Skip added weight when tired."],
  "health-longevity": ["Recovery Walk","Combine regular walks with strength, balance and mobility for everyday movement.",["Habit","Capacity","Routine"],"Walking route, sturdy support and light weights","Take two short walks and do a light strength session. Spread them across the week."],
  "conditioning": ["Conditioning intervals","Practice repeatable efforts on a bike, rower or brisk walk, with easy recoveries.",["Rhythm","Work bouts","Repeatability"],"Bike, rower or level walking route","Keep one easy session, one interval session and a strength day."],
  "maintenance": ["Mobility","Keep a repeatable mix of strength and cardio with three free days each week.",["Settle in","Keep steady","Repeat"],"Walking route and basic weights","If time is tight, keep one walk and one full-body session. Resume normally next week."]
};
const hikeType="Long Walk/Hike/Ruck";
const runType="Run / Walk";
const conditioningType="Conditioning intervals";
const easyDay=()=>S("Rest","Rest day",0,"Rest",[],["Take the day off. Resume with the next planned session."]);
function baseWalk(minutes,title="Steady walk",easy=false){
  return S(easy?"Recovery Walk":"Zone 2 Walk",title,minutes,easy?"2–3/10":"4/10",["5 min easy walking"],
    [easy?"Walk at a relaxed pace. Take breaks whenever you want.":"Keep a pace that lets you speak in full sentences."],["5 min easy walking"]);
}
function movementDay(){
  return {...S("Mobility","Balance and mobility",15,"2/10",["3 min of easy marching"],
    ["3 min of gentle ankle circles and calf raises with support.",
     "3 min of supported heel-to-toe standing. Change the leading foot often.",
     "3 min of slow shoulder rolls and comfortable standing rotations. Rest as needed."],
    ["3 min relaxed walking"]), steps:[
    {label:"Ankles and calves",seconds:180},{label:"Supported balance",seconds:180},{label:"Shoulders and back",seconds:180}
  ]};
}
function liftDay(letter,sets,focus=false){
  const list=letter==="A"?STRENGTH_A:STRENGTH_B;
  const movements=list.map((line,i)=>{
    const primary=letter==="A"?i<2:i===0||i===3;
    const count=primary?sets:Math.min(sets,2);
    const reps=i===4&&letter==="A"?"20 sec":primary&&focus?"5":(letter==="B"&&i===1)?"6 per leg":(letter==="B"&&i===4)?"6 per side":"8";
    return line.split(" — ")[0]+" — "+count+"×"+reps;
  });
  return {...S("Strength "+letter,letter==="A"?"Squat and press":"Hinge and press",15+sets*7,focus?"5–7/10":"4–5/10",
     ["5 min easy movement and unloaded practice reps"],[...movements,"Use a comfortable load with 2–3 good reps left. Rest 1–3 minutes between sets and take longer if needed. Finish with good form even if the timer ends."],
     ["3 min of easy walking"]),sets,focus,letter,movements};
}
function packDay(minutes,lb){
  const target=lb?`Optional pack up to ${lb} lb total. Use only a weight you have tolerated comfortably. An empty pack is fine.`:"Walk without a pack. Check shoe fit and foot comfort.";
  return {...S(hikeType,lb?"Light ruck":"Unloaded trail walk",minutes,"3–4/10",["5 min slow walking"],
    [target,"Use level ground at walking pace. Keep the pack snug. If you add load, hold distance and pace steady. Stop for pain, numbness or hot spots."],["5 min easy walking and a foot check"]),packLimit:lb};
}
function timedReps(type,title,n,work,rest){
  const running=type===runType, warm=running?5:10, cool=5;
  const action=running?"Easy jog":"Steady push", recovery=running?"Walk":"Easy movement";
  const steps=Array.from({length:n},(_,i)=>[
    {label:action,seconds:work,round:i+1,work:true},
    {label:recovery,seconds:rest,round:i+1}
  ]).flat();
  const minutes=warm+cool+n*(work+rest)/60;
  return {...S(type,title,minutes,running?"4–5/10":"5–6/10",
    [warm+" min easy "+(running?"walking":"movement on your chosen machine or route")],
    [`${n} rounds of ${timerText(work)} ${action.toLowerCase()} and ${timerText(rest)} ${recovery.toLowerCase()} (min:sec).`,
      running?"Run at a pace you can talk through. Walk any part of the run if needed.":"Choose a bike, rower or brisk walk. Keep the same mode for each round and slow down until breathing settles."],
    [cool+" min easy "+(running?"walking":"movement")]),steps,n,work,rest};
}
function lighten(plan){
  let reduced;
  if(plan.n)reduced=timedReps(plan.type,plan.title,Math.max(1,Math.floor(plan.n*.65)),plan.work,plan.rest);
  else if(plan.sets)reduced=liftDay(plan.letter,Math.max(1,Math.floor(plan.sets*.6)),plan.focus);
  else if(plan.type===hikeType)reduced=packDay(Math.max(12,Math.round(plan.minutes*.65)),0);
  else if(plan.type==="Mobility")reduced={...movementDay(),minutes:12,steps:movementDay().steps.slice(0,2),main:movementDay().main.slice(0,2)};
  else reduced=baseWalk(Math.max(12,Math.round(plan.minutes*.65)),"Easy walk",true);
  if(plan.sets===1)reduced=baseWalk(12,"Easy walk",true);
  return {week:plan.week,day:plan.day,weekData:plan.weekData,structured:true,...reduced,originalMinutes:plan.minutes,adaptation:reduced.sets?"Use a lighter load and fewer sets.":"Keep it easy today. Stop early if needed.",effort:reduced.sets?"3–4/10":"2–3/10"};
}
function addProgram(id,shortName,labels,makeDays,tips){
  const badges=labels.split("|");
  const weeks=badges.map((label,i)=>{
    const phase=1+Math.floor(i/4);
    const days=makeDays(i);
    const minutes=days.reduce((t,day)=>t+day.minutes,0);
    const victory=tips[i%4];
    const theme=catalog[id][2][phase-1];
    return {phase,theme,target:minutes+" min total",victory,days:days.map(day=>({...day,structured:true}))};
  });
  PROGRAMS[id]={id,shortName,name:"12-Week "+shortName,weeks,badges};
}
addProgram("5k-builder","5K Builder",
 "First strides|Find a rhythm|Two-minute stretches|Easy reset|Stay relaxed|Even pacing|More running|Step back|Longer stretches|Steady legs|Dress rehearsal|5K week",
 i=>{
   const [n,work,rest]=[[6,60,120],[7,60,120],[6,120,120],[5,120,120],[5,180,120],[4,240,120],[4,300,120],[3,300,120],[3,420,120],[3,480,120],[2,720,120],[2,480,120]][i];
   const run=(title,count)=>timedReps(runType,title,count,work,rest);
   const finish=S("Benchmark","5K run / walk",55,"4–5/10",["5 min brisk walk"],
     ["If ready, use a measured 5 km (3.11 mi) route. Alternate easy jogging and walking as needed. Start measuring the route after your warm-up.",
      "The 45-minute main timer is a guide. Finish at your own pace or stop earlier. Log actual distance and time even if you stop short."],["5 min easy walk"]);
   return [run("Easy run / walk",n),movementDay(),run("Short run / walk",Math.max(2,n-1)),easyDay(),easyDay(),i===11?finish:run("Weekend run / walk",n),easyDay()];
 },["Keep the jog conversational. Walking the whole session is fine.","Aim to finish the last repeat as smoothly as the first.","Leave at least one day between runs.","Check how you recovered before trying a longer run."]);
addProgram("strength-base","Strength Base",
 "First set|Technique first|Solid footing|Light week|Third set|Repeatable reps|Four sets|Reset|Stable load|Five by five|Clean reps|Form check",
 i=>{
   const sets=[2,2,3,2,3,3,4,2,4,5,5,3][i];
   return [liftDay("A",sets,true),baseWalk(20,"Easy walk",true),easyDay(),liftDay("B",sets,true),easyDay(),baseWalk(25,"Weekend walk"),easyDay()];
 },["Record each movement, the load and how many reps you could still do.","Keep the same load until every rep is controlled.","If adding a set, keep the load steady. Skip any set that would require grinding.","Repeat familiar movements with fewer sets. Compare form at the same weight."]);
addProgram("ruck-builder","Ruck Builder",
 "Foot check|Flat trail|Time on feet|Unloaded reset|Pack fit|Repeat the route|Longer trail|Easy miles|Pack check|Steady carry|Trail hour|Route review",
 i=>{
   const [minutes,lb]=[[25,0],[30,0],[35,0],[30,0],[30,5],[35,5],[40,5],[35,5],[35,7.5],[45,7.5],[50,7.5],[60,7.5]][i];
   return [baseWalk(25,"Unloaded walk"),liftDay("B",i%4===3?1:2),easyDay(),baseWalk(20,"Easy walk",true),easyDay(),packDay(minutes,lb),easyDay()];
 },["Check footwear and strap fit. Add weight only if the last route felt easy.","Keep the same load while you extend walking time.","Finish without changing your stride. Take the pack off if needed.","Write down your load, terrain, distance and foot comfort."]);
addProgram("health-longevity","Health + Longevity",
 "Daily rhythm|Easy steps|Steady habit|Recharge|More movement|Full range|Comfortable pace|Breathing room|Regular walks|Stronger routine|Outside time|Keep moving",
 i=>{
  const m=[20,22,25,20,28,30,32,25,35,38,40,40][i],sets=i<2||i===3||i===7?1:2;
  const balanced=liftDay("B",sets);
  balanced.main.push("During breaks, practice a supported heel-to-toe stance near a counter. Change sides after 10 seconds.");
  return [baseWalk(m),liftDay("A",sets),baseWalk(m,"Midweek walk"),balanced,baseWalk(m,"Neighborhood loop"),baseWalk(m,"Weekend walk"),easyDay()];
 },["Find a pace that leaves room for conversation.","Use support for balance work and finish each strength set comfortably.","Build walking time gradually. Split a longer walk into shorter outings if needed.","Review energy, sleep and consistency before choosing the next step."]);
addProgram("conditioning","Conditioning",
 "First repeats|Even cadence|Easy recovery|Reset|Controlled pushes|Same pace|Longer effort|Lower volume|Sustainable effort|Full recovery|Strong rhythm|Repeat test",
 i=>{
   const [n,work,rest]=[[4,60,120],[5,60,120],[6,60,120],[4,60,120],[6,90,90],[7,90,90],[8,90,90],[5,90,90],[6,120,120],[7,120,120],[8,120,120],[4,60,120]][i];
   return [timedReps(conditioningType,i===11?"Repeat week one":"Aerobic repeats",n,work,rest),easyDay(),liftDay("A",2),baseWalk(25,"Easy walk",true),easyDay(),timedReps(conditioningType,"Cadence practice",Math.max(3,n-1),work,rest),easyDay()];
 },["Keep the same machine or route so you can compare efforts.","Choose an effort you can repeat at the same pace.","Use the full recovery. End early if breathing does not settle.","Compare how the same pace feels with fewer rounds."]);
addProgram("maintenance","Maintenance Mode",
 "Anchor days|Steady week|Hold the line|Easy reset|Back in rhythm|Same effort|Reliable routine|Light week|Keep the habit|Stay steady|Solid week|Ready to repeat",
 i=>{
   const light=i%4===3;
   return [baseWalk(light?25:35),liftDay("A",light?1:2),easyDay(),baseWalk(light?25:35,"Steady loop"),easyDay(),liftDay("B",light?1:2),easyDay()];
 },["Pick repeatable walking routes and comfortable working weights.","Keep the same load and compare effort.","Protect your free days. No catch-up sessions are needed.","Use a lighter week before returning to your usual routine."]);
for(const p of Object.values(PROGRAMS)){
  const [iconType,summary,phases,equipment,minimum]=catalog[p.id];
  Object.assign(p,{iconType,summary,phases,equipment,minimum});
}



const STORAGE_KEY = "mountain-beast-v1";
const DEFAULT_START = dateKey(today());
const APP_VERSION = "2.1.0";
const APP_UPDATED = "December 28, 2026";
const SESSION_TYPES = [
  "Zone 2 Walk", "VO₂ Intervals", "Tempo/Incline", "Hill Repeats",
  "Long Walk/Hike/Ruck", "Strength A", "Strength B", "Recovery Walk",
  "Mobility", "Benchmark", runType, conditioningType, "Rest"
];

const ICON_REGISTRY = {
  walk: '<path d="M7 34c7 0 10-4 13-12l4-10 5 10c2 5 7 8 16 10l-2 8H17c-6 0-9-2-10-6Z"/><path d="M17 32h27M24 14l-7-4"/>',
  interval: '<circle cx="26" cy="27" r="17"/><path d="M26 27V16M20 5h12M26 5v5M40 13l4-4M12 42l-5 5M40 42l5 5"/>',
  hill: '<path d="M5 41 22 20l8 9 8-16 11 28Z"/><path d="m17 29 5-9 6 7M9 41h38"/>',
  strength: '<path d="M14 20v16M8 23v10M38 20v16M44 23v10M14 28h24"/><path d="M5 26v4M47 26v4"/>',
  hike: '<path d="m5 42 16-23 7 9 8-15 13 29Z"/><path d="M15 42c2-8 9-9 10-17"/><rect x="33" y="22" width="9" height="13" rx="2"/>',
  recovery: '<path d="M42 9C22 10 10 21 10 38c12 3 25-1 32-12 4-6 4-12 0-17Z"/><path d="M11 39c9-9 18-15 29-22M28 27v10"/>',
  benchmark: '<path d="M14 46V7M16 9h25l-6 8 6 8H16M7 46h20"/>',
  dumbbell: '<path d="M15 21v10M10 23v6M37 21v10M42 23v6M15 26h22"/><path d="M7 25v2M45 25v2"/>',
  machine: '<rect x="9" y="8" width="34" height="36" rx="7"/><path d="M17 17h18M17 35h18M21 17v18M31 17v18"/><circle cx="37" cy="13" r="2"/>',
  hinge: '<path d="M10 13h32M14 13v27M38 13v27M10 40h32"/><path d="m19 29 7-10 7 10M26 19v17"/>',
  squat: '<path d="M10 37h32M14 31h24l4 6H10Z"/><path d="M18 31V19h16v12M22 19v-6h8v6"/>',
  step: '<path d="M8 41h36V29H31V19H19V9H8Z"/><path d="m28 37 8-8M36 29h-6M36 29v6"/>',
  singleLeg: '<path d="M8 39h36M15 31h13l5-9 7 9"/><circle cx="15" cy="31" r="3"/><circle cx="40" cy="31" r="3"/>',
  push: '<path d="M8 37h36M13 26h26v7H13z"/><path d="M19 26v-8M33 26v-8M15 18h8M29 18h8"/>',
  pull: '<path d="M8 12h36M14 12v28M38 12v28"/><path d="M20 22h12M26 22v14M21 31l5 5 5-5"/>',
  core: '<path d="M26 7 40 14v11c0 10-6 17-14 21-8-4-14-11-14-21V14Z"/><path d="M20 20h12M20 27h12M23 34h6"/>',
  mobility: '<circle cx="26" cy="26" r="17"/><path d="M26 14v24M14 26h24M18 18l16 16M34 18 18 34"/>'
};

function getIcon(key, className = "exercise-icon") {
  const paths = ICON_REGISTRY[key] || ICON_REGISTRY.strength;
  return `<svg class="${className}" viewBox="0 0 52 52" aria-hidden="true" focusable="false">${paths}</svg>`;
}
function sessionIcon(type, className = "") {
  const key = type===runType ? "walk" : type===conditioningType ? "interval" : type === "Zone 2 Walk" ? "walk"
    : type === "VO₂ Intervals" ? "interval"
      : ["Tempo/Incline", "Hill Repeats"].includes(type) ? "hill"
        : ["Strength A", "Strength B"].includes(type) ? "strength"
          : type === "Long Walk/Hike/Ruck" ? "hike"
            : ["Recovery Walk", "Mobility", "Rest"].includes(type) ? "recovery"
              : "benchmark";
  return getIcon(key, `session-icon ${className}`.trim());
}

const EXERCISES = [
  { name: "Goblet Squat", aliases: ["goblet squat"], iconKey: "squat", category: "Lower · Squat", cue: "Keep the weight close and control the bottom.", equipment: "Dumbbell or kettlebell", setup: "Hold the weight close to your chest with feet about shoulder-width.", steps: ["Brace before you descend.", "Sit between your hips while knees track over toes.", "Drive through the whole foot and stand tall."], mistakes: "Heels lifting, knees collapsing inward, or the weight drifting away.", substitutions: "Leg press, bodyweight box squat" },
  { name: "Leg Press", aliases: ["leg press"], iconKey: "machine", category: "Lower · Machine", cue: "Use controlled depth and whole-foot pressure.", equipment: "Leg press machine", setup: "Place feet flat on the platform, about hip to shoulder-width.", steps: ["Lower under control.", "Stop before your hips tuck or low back rounds.", "Press through the whole foot."], mistakes: "Locking knees hard, letting hips lift, or going too deep.", substitutions: "Goblet squat, box squat" },
  { name: "Romanian Deadlift", aliases: ["romanian deadlift", "rdl"], iconKey: "hinge", category: "Lower · Hinge", cue: "Push the hips back and keep the weight close.", equipment: "Dumbbells, barbell, or Smith machine", setup: "Stand tall with soft knees and the weight close to your thighs.", steps: ["Brace and send the hips backward.", "Lower until the hamstrings feel loaded while the spine stays long.", "Drive the hips forward to stand."], mistakes: "Squatting the movement, rounding the back, or reaching weights away.", substitutions: "Hamstring curl, cable pull-through" },
  { name: "Hamstring Curl", aliases: ["hamstring curl"], iconKey: "machine", category: "Lower · Machine", cue: "Move smoothly without lifting the hips.", equipment: "Hamstring curl machine", setup: "Line the machine pivot near your knee joint and secure yourself.", steps: ["Curl smoothly.", "Pause briefly at the squeeze.", "Lower with control."], mistakes: "Using momentum, lifting the hips, or rushing the lowering phase.", substitutions: "Romanian deadlift, stability-ball curl" },
  { name: "Step-up", aliases: ["step-up", "step up"], iconKey: "step", category: "Lower · Single-leg", cue: "Use the front leg, not a bounce from the back foot.", equipment: "Box, bench, or step", setup: "Place your whole foot on a stable step.", steps: ["Drive through the working leg.", "Stand tall at the top.", "Step down with control."], mistakes: "Pushing off the back foot, letting the knee collapse, or using a box that is too high.", substitutions: "Split squat, leg press" },
  { name: "Split Squat", aliases: ["split squat"], iconKey: "singleLeg", category: "Lower · Single-leg", cue: "Control the descent and stay balanced.", equipment: "Bodyweight or dumbbells", setup: "Use a stable staggered stance.", steps: ["Lower straight down.", "Keep the front foot planted.", "Drive through the front leg."], mistakes: "Front heel lifting, wobbling, or turning it into a jumping lunge.", substitutions: "Step-up, leg press" },
  { name: "Push-up", aliases: ["push-up", "push up", "push-ups", "push ups"], iconKey: "push", category: "Upper · Push", cue: "Keep ribs down and move as one piece.", equipment: "Bodyweight", setup: "Place hands under the shoulders with the body in a straight line.", steps: ["Brace the body like a plank.", "Lower the chest toward the floor.", "Press away while staying rigid."], mistakes: "Hips sagging, elbows flaring hard, or using half reps.", substitutions: "Incline push-up, dumbbell bench press" },
  { name: "Dumbbell Bench Press", aliases: ["dumbbell bench press", "db bench press", "db bench"], iconKey: "dumbbell", category: "Upper · Push", cue: "Control the bottom and keep the shoulders packed.", equipment: "Dumbbells and bench", setup: "Lie on the bench with feet planted and dumbbells controlled.", steps: ["Lower the dumbbells under control.", "Keep the wrists stacked.", "Press up without crashing the weights together."], mistakes: "Bouncing reps, flaring elbows, or losing wrist position.", substitutions: "Push-up, machine chest press" },
  { name: "Cable Row", aliases: ["cable row", "seated cable row"], iconKey: "pull", category: "Upper · Pull", cue: "Pull with the back, not just the arms.", equipment: "Cable row machine", setup: "Sit tall with a neutral spine and arms extended.", steps: ["Pull the elbows back.", "Squeeze the shoulder blades lightly.", "Return under control."], mistakes: "Leaning back too much, shrugging, or jerking the weight.", substitutions: "Dumbbell row, machine row" },
  { name: "Lat Pulldown", aliases: ["lat pulldown"], iconKey: "pull", category: "Upper · Pull", cue: "Drive the elbows down.", equipment: "Lat pulldown machine", setup: "Sit tall, grip the bar, and secure the thighs.", steps: ["Pull the bar toward the upper chest.", "Keep the ribs controlled.", "Return slowly."], mistakes: "Pulling behind the neck, swinging the body, or shrugging.", substitutions: "Assisted pull-up, cable row" },
  { name: "Dumbbell Shoulder Press", aliases: ["dumbbell shoulder press", "db shoulder press"], iconKey: "dumbbell", category: "Upper · Press", cue: "Press up without arching hard.", equipment: "Dumbbells", setup: "Sit or stand tall with dumbbells at shoulder height.", steps: ["Brace with the ribs down.", "Press overhead.", "Lower under control."], mistakes: "Overarching the back, flaring the ribs, or bouncing reps.", substitutions: "Machine shoulder press, landmine press" },
  { name: "Plank", aliases: ["plank"], iconKey: "core", category: "Core · Brace", cue: "Hold a straight line from shoulders to ankles.", equipment: "Bodyweight", setup: "Place elbows under the shoulders with the body straight.", steps: ["Brace the abs.", "Squeeze the glutes lightly.", "Breathe behind the brace."], mistakes: "Hips sagging, hips too high, or holding the breath.", substitutions: "Incline plank, dead bug" },
  { name: "Dead Bug", aliases: ["dead bug"], iconKey: "core", category: "Core · Brace", cue: "Move slowly while the ribs stay down.", equipment: "Bodyweight", setup: "Lie on your back with arms up and knees bent.", steps: ["Press the low back gently toward the floor.", "Extend the opposite arm and leg.", "Return slowly and switch."], mistakes: "The back arching, rushing, or losing control.", substitutions: "Plank, heel taps" }
];

const SESSION_CUES = {
  [runType]:"Keep the jog conversational. Walk if you need a longer recovery.",
  [conditioningType]:"Make the last repeat as smooth as the first. Slow down between efforts.",
  "Zone 2 Walk":           "Full-sentence pace. Nose breathing. If you're working hard, slow down.",
  "Strength A":            "Leave 2–3 reps in reserve. Today builds the base — quality beats weight.",
  "Strength B":            "Control the bottom of each movement. No bouncing, no rushing.",
  "VO₂ Intervals":        "Hard phase is genuinely hard. Easy phase genuinely recovers you.",
  "Tempo/Incline":         "Steady effort on the incline. Strong breathing — not desperate.",
  "Hill Repeats":          "Drive the arms on the way up. Control the descent on every rep.",
  "Long Walk/Hike/Ruck":  "Start easy. A strong finish should feel possible from the first mile.",
  "Recovery Walk":         "Truly easy. If you're breathing hard, you're going too fast.",
  "Mobility":              "Never force a range. Work at the comfortable edge and breathe.",
  "Benchmark":             "Honest effort. This is data — not a competition with anyone.",
  "Rest":                  "Rest is training. Today's job is recovery. Do it well.",
  "Hiking Mobility":       "Move through the full range. These exercises protect your knees and hips on the trail.",
  "Active Flexibility":    "Never force a range. Work at the comfortable edge and breathe.",
};

function exerciseMedia(exercise) {
  return `<span class="exercise-media">${getIcon(exercise.iconKey, "exercise-icon")}</span>`;
}
function exerciseMatches(text) {
  const normalized = text.toLowerCase();
  return EXERCISES.filter(exercise => exercise.aliases.some(alias => normalized.includes(alias)));
}
function exerciseHelperMarkup(exercise, compact = false) {
  return `<details class="exercise-helper${compact ? " compact" : ""}">
    <summary>${exerciseMedia(exercise)}<span><strong>${exercise.name}</strong><small>${exercise.cue}</small></span><i>How to</i></summary>
    <div class="exercise-guide">
      <header class="exercise-guide-header">
        <div class="exercise-guide-chips">
          <span class="exercise-chip category">${exercise.category}</span>
          <span class="exercise-chip equipment">${exercise.equipment}</span>
        </div>
        <h3>${exercise.name}</h3>
      </header>
      <div class="exercise-cue-block"><span>Key cue</span><strong>${exercise.cue}</strong></div>
      <div class="exercise-guide-section"><h4>Setup</h4><p>${exercise.setup}</p><h4>How to do it</h4><ol>${exercise.steps.map(step => `<li>${step}</li>`).join("")}</ol></div>
      <div class="exercise-guide-section"><h4>Common mistakes</h4><p>${exercise.mistakes}</p><h4>Alternatives</h4><p>${exercise.substitutions}</p></div>
    </div>
  </details>`;
}

const BADGE_META = [
  ["spark", "The first session is logged. The engine has turned over."],
  ["boot", "You returned and proved the first day was not a fluke."],
  ["trail", "Your first full build week is taking shape."],
  ["moon", "You absorbed the work instead of chasing exhaustion."],
  ["piston", "The aerobic engine is ready for a larger workload."],
  ["hill", "Inclines are becoming terrain, not a threat."],
  ["stopwatch", "Longer controlled intervals are now part of the toolkit."],
  ["shield", "You protected recovery and kept the block intact."],
  ["four", "Four-minute efforts unlocked with discipline."],
  ["lungs", "A complete VO₂ session, controlled from start to finish."],
  ["peak", "The strongest week of the block is within reach."],
  ["flag", "Twelve weeks of deliberate work rebuilt your training engine."]
];

const DEFAULT_PROFILE = {
  heightIn: null, weight: null, goalWeight: null, goalComposition: "", gymAccess: "Planet Fitness",
  hikingGoal: "Health + Mountain", injuries: "", startDate: DEFAULT_START,
  days: [1, 2, 3, 4, 5, 6]
};

function initialState() {
  return {
    setup: null,
    selectedProgram: "vo2-rebuild",
    programStarts: { "vo2-rebuild": DEFAULT_START },
    sessions: [],
    readiness: {},
    weeklyCheckins: [],
    checkins: [],
    workouts: {},
    exerciseHistory: {},
    rucks: [],
    habits: {},
    weeklyNotes: {},
    adaptive: { adjustments: {}, decisions: {} },
    healthImport: null,
    meta: {
      lastSavedAt: null, lastBackupAt: null, lastBackupSessionCount: 0, lastTab: "today", lastOpenedDate: null, todayNotes: {},
      badgeUnlocksShown: {}, badgeUnlockedAt: {}, timer: null
    }
  };
}

function migrate(raw) {
  const base = initialState();
  const next = raw && typeof raw === "object" ? raw : base;
  if(raw && (Array.isArray(raw)||!Array.isArray(raw.sessions)))throw Error("Unreadable data");
  next.setup ??= null;
  if (next.setup?.hikingGoal === "General beast mode") next.setup.hikingGoal = "Health + Mountain";
  next.selectedProgram ??= "vo2-rebuild";
  next.programStarts ??= { "vo2-rebuild": next.setup?.startDate || DEFAULT_START };
  next.sessions ??= [];
  next.readiness ??= {};
  next.weeklyCheckins ??= [];
  next.checkins = Array.isArray(next.checkins) ? next.checkins : base.checkins;
  next.workouts ??= {};
  next.exerciseHistory ??= {};
  next.rucks ??= [];
  next.habits ??= {};
  next.weeklyNotes ??= {};
  next.adaptive ??= {};
  next.adaptive.adjustments ??= {};
  next.adaptive.decisions ??= {};
  next.healthImport ??= null;
  next.meta ??= {};
  next.meta.lastSavedAt ??= null;
  next.meta.lastBackupAt ??= null;
  next.meta.lastBackupSessionCount ??= 0;
  next.meta.lastTab ??= "today";
  next.meta.lastOpenedDate ??= null;
  next.meta.todayNotes ??= {};
  for(const key of ["todayNotes","todaySwap"]){
    const map=next.meta[key]||{};
    for(const [day,value] of Object.entries(map)){
      if(!/^\d{4}-\d\d-\d\d$/.test(day))continue;
      const id=(next.sessions.find(l=>l.date===day&&l.source==="planned")?.programId||next.selectedProgram)+"|"+day;
      map[id]??=value;
      delete map[day];
    }
  }
  next.meta.badgeUnlocksShown ??= {};
  next.meta.badgeUnlockedAt ??= {};
  next.meta.timer ??= null;
  return dedupeSessions(next);
}

let writeBlocked = false;
let state = loadState();
function loadState() {
  try { return migrate(JSON.parse(localStorage.getItem(STORAGE_KEY))); }
  catch { writeBlocked = true; return initialState(); }
}
function saveState() {
  try {
    if (writeBlocked) throw Error("Unreadable local data");
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    document.querySelector("#storageWarning").hidden=true;
    return true;
  } catch {
    document.querySelector("#storageWarning").hidden=false;
    return false;
  }
}
function savedLocally(message = "Saved locally ✓") {
  const previous = state.meta.lastSavedAt;
  state.meta.lastSavedAt = new Date().toISOString();
  if (!saveState()) { state.meta.lastSavedAt = previous; return; }
  renderSavedState();
  toast(message);
}
function formatSavedTime(value) {
  if (!value) return "Not saved yet";
  return `Last saved: ${new Date(value).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`;
}
function profile() { return { ...DEFAULT_PROFILE, ...(state.setup || {}) }; }
function activeProgram() { return PROGRAMS[state.selectedProgram] || PROGRAMS["vo2-rebuild"]; }
function trainingForText() {
  const goal = profile().hikingGoal || "Health + Mountain";
  if (/rainier|backpack|snow|mountain/i.test(goal)) return "Mountain · Health · Forever";
  if (/5k/i.test(goal)) return "5K · Health · Forever";
  if (/strength/i.test(goal)) return "Strength · Health · Life";
  if (/condition/i.test(goal)) return "Conditioning · Health · Life";
  if (/longevity/i.test(goal)) return "Health · Longevity · Forever";
  return "Health · Mountain · Forever";
}
function dateKey(date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}
function atNoon(value) { return new Date(`${value}T12:00:00`); }
function syncDateControl(input) {
  if (!input) return;
  const display = input.closest(".date-control")?.querySelector(".date-display");
  if (!display) return;
  display.textContent = input.value
    ? atNoon(input.value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : "Choose date";
}
function syncDateControls(root = document) {
  root.querySelectorAll(".date-control input[type='date']").forEach(syncDateControl);
}
function today() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
}
function startDate() { return atNoon(state.programStarts[state.selectedProgram] || profile().startDate || DEFAULT_START); }
function endDate() { const date = startDate(); date.setDate(date.getDate() + 83); return date; }
function activeDate() { return today(); }
function outsideBlock(d=today()) { return d < startDate() || d > endDate(); }
function dayIndex(date = activeDate()) { return Math.max(0, Math.min(83, Math.round((date - startDate()) / 86400000))); }
function currentWeek(date = activeDate()) { return Math.floor(dayIndex(date) / 7) + 1; }
function currentDay(date = activeDate()) { return dayIndex(date) % 7; }
function adaptiveProgramBucket(key) {
  state.adaptive[key][state.selectedProgram] ??= {};
  return state.adaptive[key][state.selectedProgram];
}
function adjustmentForWeek(week) {
  return adaptiveProgramBucket("adjustments")[week] || null;
}
function applyPlanAdjustment(plan, week, day) {
  const adjustment = adjustmentForWeek(week);
  if (!adjustment || adjustment.day !== day || adjustment.type !== plan.type) return plan;
  if (adjustment.variable==="lighter")return {...lighten(plan),adaptiveNote:adjustment.label,baselineMinutes:plan.minutes,alreadyLighter:true};
  const next = { ...plan, adaptiveNote: adjustment.label, baselineMinutes: plan.minutes };
  if (adjustment.variable === "duration") next.minutes = Math.max(10, plan.minutes + adjustment.amount);
  if (adjustment.variable === "rounds") {
    next.main = plan.main.map(item =>
      item.replace(/(\d+) rounds/i, (_, rounds) => `${Math.max(2, Number(rounds) + adjustment.amount)} rounds`)
    );
  }
  if (adjustment.variable === "weight") {
    next.main = [...plan.main, `Progression note: ${adjustment.amount < 0 ? "reduce working weight about 10%" : `add up to ${adjustment.amount} lb to one clean movement only`}`];
  }
  if(next.type==="VO₂ Intervals")next.minutes=Math.ceil(guidedPhases(next).phases.reduce((sum,p)=>sum+p.seconds,0)/60);
  return next;
}
function planFor(date = activeDate()) {
  const week = currentWeek(date);
  const dayIndexInWeek = currentDay(date);
  const baseline = activeProgram().weeks[week - 1].days[dayIndexInWeek];
  return {
    ...applyPlanAdjustment(baseline, week, dayIndexInWeek),
    week, day: dayIndexInWeek + 1, weekData: activeProgram().weeks[week - 1]
  };
}
function latest(list) { return [...list].sort((a, b) => String(a.date).localeCompare(String(b.date))).at(-1); }
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}
function csvValue(value) {
  const text = String(value ?? "");
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}
function slugify(value) {
  return String(value || "")
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");
}
function programStartFor(appState, programId) {
  return atNoon(appState.programStarts?.[programId] || appState.setup?.startDate || DEFAULT_START);
}
function plannedInfoForState(appState, dateValue, programId = appState.selectedProgram || "vo2-rebuild") {
  const program = PROGRAMS[programId] || PROGRAMS["vo2-rebuild"];
  const date = atNoon(typeof dateValue === "string" ? dateValue : dateKey(dateValue));
  const start = programStartFor(appState, programId);
  const index = Math.max(0, Math.min(83, Math.round((date - start) / 86400000)));
  const weekNumber = Math.floor(index / 7) + 1;
  const dayNumber = index % 7 + 1;
  const plan = program.weeks[weekNumber - 1]?.days[dayNumber - 1] || program.weeks[0].days[0];
  return { program, plan, weekNumber, dayNumber };
}
function plannedSessionId(date, programId, weekNumber, dayNumber, sessionType) {
  return `${date}__${programId}__week-${weekNumber}__day-${dayNumber}__${slugify(sessionType)}`;
}
function plannedSessionIdFor(date, programId = state.selectedProgram) {
  const info = plannedInfoForState(state, date, programId);
  return plannedSessionId(date, programId, info.weekNumber, info.dayNumber, info.plan.type);
}
function manualSessionId(date, sessionType) {
  return `${date}__manual__${Date.now()}_${Math.random().toString(36).slice(2)}__${slugify(sessionType)}`;
}
function sessionTypeOf(session) {
  return session?.sessionType || session?.plannedType || session?.type || "";
}
function plannedSessionFor(date = dateKey(activeDate()), programId = state.selectedProgram) {
  const id = plannedSessionIdFor(date, programId);
  return state.sessions.find(session => session.id === id || (session.date === date && session.programId === programId && session.source === "planned")) || null;
}
function bestValue(...values) {
  return values.find(value => value !== undefined && value !== null && value !== "") ?? "";
}
function bestNumber(...values) {
  const value = values.find(item => item !== undefined && item !== null && item !== "" && !Number.isNaN(Number(item)));
  return value === undefined ? 0 : Number(value) || 0;
}
function mergedNotes(a = "", b = "") {
  const first = String(a || "").trim();
  const second = String(b || "").trim();
  if (!first) return second;
  if (!second || first === second) return first;
  if (first.includes(second)) return first;
  if (second.includes(first)) return second;
  return first.length >= second.length ? `${first}\n\n${second}` : `${second}\n\n${first}`;
}
function strongerStatus(a, b) {
  const rank = { planned: 0, skipped: 1, reduced: 2, completed: 3 };
  return (rank[b] ?? 0) >= (rank[a] ?? 0) ? b : a;
}
function normalizeSessionRecord(record, appState = state) {
  const next = { ...record };
  const date = next.date || dateKey(activeDate());
  const programId = next.programId || appState.selectedProgram || "vo2-rebuild";
  const info = plannedInfoForState(appState, date, programId);
  const existingType = sessionTypeOf(next);
  // The training date and program identify a planned slot. Preserve its historic prescription.
  const archived = (date < dateKey(programStartFor(appState, programId)) || date > shiftDay(dateKey(programStartFor(appState, programId)),83)) && next.source==="planned" && next.id;
  const appearsPlanned = next.source === "planned" || (
    next.source !== "manual" &&
    existingType === info.plan.type
  );
  const source = appearsPlanned ? "planned" : "manual";
  // For planned sessions: ID always uses the original planned type (so the slot is occupied),
  // but sessionType can be overridden (e.g. swapped to Zone 2 Walk instead of Strength A)
  const plannedBaseType = archived ? (next.plannedType || existingType) : info.plan.type;
  const sessionType = source === "planned"
    ? (next.sessionType || next.type || plannedBaseType)
    : (existingType || next.type || "Manual session");
  const id = archived || (source === "planned"
    ? plannedSessionId(date, programId, info.weekNumber, info.dayNumber, plannedBaseType)
    : (next.id || manualSessionId(date, sessionType)));
  const minutes = bestNumber(next.duration, next.minutes);
  const averageHR = bestNumber(next.averageHR, next.avgHr);
  const now = new Date().toISOString();
  return {
    ...next,
    id,
    date,
    programId,
    weekNumber: archived ? next.weekNumber : source === "planned" ? info.weekNumber : bestNumber(next.weekNumber),
    dayNumber: archived ? next.dayNumber : source === "planned" ? info.dayNumber : bestNumber(next.dayNumber),
    source,
    status: next.status || (source === "planned" ? "completed" : "completed"),
    sessionType,
    type: next.type || sessionType,
    plannedType: source === "planned" ? plannedBaseType : next.plannedType,
    readinessColor: next.readinessColor || next.readiness || "",
    duration: minutes,
    minutes,
    distance: bestNumber(next.distance),
    averageHR,
    avgHr: averageHR,
    maxHR: bestNumber(next.maxHR, next.maxHr),
    maxHr: bestNumber(next.maxHr, next.maxHR),
    effort: bestNumber(next.effort),
    pain: bestNumber(next.pain),
    breathing: next.breathing || "Normal",
    notes: String(next.notes || "").trim(),
    createdAt: next.createdAt || now,
    updatedAt: next.updatedAt || next.createdAt || now
  };
}
function mergeSessionRecords(a, b, appState = state) {
  const first = normalizeSessionRecord(a, appState);
  const second = normalizeSessionRecord(b, appState);
  const merged = { ...first, ...second };
  ["duration", "minutes", "distance", "averageHR", "avgHr", "maxHR", "maxHr", "effort", "pain", "energy", "confidence", "rounds", "hardSeconds", "recoverySeconds", "packWeight", "elevation"].forEach(key => {
    merged[key] = Number(second[key]) || Number(first[key]) || 0;
  });
  merged.status = strongerStatus(first.status, second.status);
  merged.readinessColor = bestValue(second.readinessColor, first.readinessColor);
  merged.breathing = bestValue(second.breathing, first.breathing, "Normal");
  merged.notes = mergedNotes(first.notes, second.notes);
  merged.createdAt = [first.createdAt, second.createdAt].filter(Boolean).sort()[0] || new Date().toISOString();
  merged.updatedAt = [first.updatedAt, second.updatedAt, new Date().toISOString()].filter(Boolean).sort().at(-1);
  return normalizeSessionRecord(merged, appState);
}
function dedupeSessions(appState) {
  const seen = new Map();
  const output = [];
  for (const item of Array.isArray(appState.sessions) ? appState.sessions : []) {
    const normalized = normalizeSessionRecord(item, appState);
    const key = normalized.source === "planned" ? normalized.id : normalized.id || manualSessionId(normalized.date, normalized.sessionType);
    if (normalized.source === "planned" && seen.has(key)) {
      output[seen.get(key)] = mergeSessionRecords(output[seen.get(key)], normalized, appState);
    } else {
      seen.set(key, output.length);
      output.push(normalized);
    }
  }
  appState.sessions = output.sort((a, b) => String(a.date).localeCompare(String(b.date)) || String(a.createdAt).localeCompare(String(b.createdAt)));
  return appState;
}
function upsertSession(record) {
  const normalized = normalizeSessionRecord(record);
  const existingIndex = state.sessions.findIndex(session => session.id === normalized.id);
  if (existingIndex >= 0) {
    // A deliberate edit replaces supplied fields, even when cleared. Merge only legacy duplicates.
    const old = state.sessions[existingIndex];
    state.sessions[existingIndex] = { ...old, ...normalized, createdAt:old.createdAt, updatedAt:new Date().toISOString() };
    return state.sessions[existingIndex];
  }
  state.sessions.push({ ...normalized, createdAt: normalized.createdAt || new Date().toISOString(), updatedAt: new Date().toISOString() });
  return state.sessions.at(-1);
}

function adjustedPlan(plan, color) {
  if (plan.type==="Rest" || (color !== "yellow" && color !== "red")) return plan;
  if (color === "red") {
    return {
      week:plan.week, day:plan.day, weekData:plan.weekData, structured:plan.structured, originalMinutes: plan.minutes, title: "Rest day", type: "Rest", minutes: 0, effort: "Rest",
      warmup: [], main: ["Take today off. Recheck how you feel before your next session."],
      cooldown: [], adaptation: "Red day. Training is paused."
    };
  }
  if(plan.structured)return plan.alreadyLighter?plan:lighten(plan);
  const factor = .65;
  const lighter = {
    ...plan,
    originalMinutes: plan.minutes,
    minutes: Math.max(10, Math.round(plan.minutes * factor)),
    main: plan.main.map(item => reducePrescription(item)),
    adaptation: "Keep the same effort target. Do less work and finish with energy left."
  };
  if(lighter.type==="VO₂ Intervals") lighter.minutes=Math.ceil(guidedPhases(lighter).phases.reduce((sum,p)=>sum+p.seconds,0)/60);
  return lighter;
}
function reducePrescription(text) {
  return text
    .replace(/(\d+) rounds/i, (_, n) => `${Math.max(2, Math.ceil(Number(n) * .65))} rounds`)
    .replace(/(\d+)[–-](\d+) min/i, (_, a, b) => `${Math.round(Number(a) * .65)}–${Math.round(Number(b) * .65)} min`)
    .replace(/^(\d+) min/i, (_, n) => `${Math.max(10, Math.round(Number(n) * .65))} min`);
}
function currentReadiness() { return state.readiness[dateKey(activeDate())] || { color: null, note: "" }; }

function list(items) {
  if (!items?.length) return "";
  return `<div class="exercise-list">${items.map(item => {
    const helpers = exerciseMatches(item);
    return `<div class="prescription-item"><strong>${item}</strong>${helpers.length
      ? `<div class="inline-exercise-helpers">${helpers.map(exercise => exerciseHelperMarkup(exercise, true)).join("")}</div>`
      : ""}</div>`;
  }).join("")}</div>`;
}
function workoutDetails(plan) {
  return [
    ["Warm-up", plan.warmup],
    ["Main set", plan.main],
    ["Cool-down", plan.cooldown]
  ].filter(([, items]) => items?.length).map(([title, items]) =>
    `<section class="workout-section"><h3>${title}</h3>${list(items)}</section>`).join("") +
    `<div class="session-callouts"><div><span>Effort target</span><strong>${plan.effort}</strong></div><div><span>Planned time</span><strong>${plan.minutes} min</strong></div></div>
    <div class="victory"><span>Victory condition</span><strong>${plan.type==="Rest"?"Take the day off.":plan.victory || plan.weekData.victory}</strong></div>`;
}

function sessionsForWeek(week) {
  const first = new Date(startDate()); first.setDate(first.getDate() + (week - 1) * 7);
  const last = new Date(first); last.setDate(last.getDate() + 6);
  return state.sessions.filter(session => {
    const date = atNoon(session.date);
    return session.programId === state.selectedProgram && date >= first && date <= last;
  });
}
function plannedCardioMinutes(week) {
  return activeProgram().weeks[week - 1].days
    .map((day, index) => applyPlanAdjustment(day, week, index))
    .filter(day => !["Strength A", "Strength B", "Mobility", "Rest"].includes(day.type))
    .reduce((sum, day) => sum + day.minutes, 0);
}
function weeklyStats(week = currentWeek()) {
  const logs = completedSessions(sessionsForWeek(week));
  const cardio = logs.filter(log => !["Strength A", "Strength B", "Mobility", "Rest"].includes(log.type))
    .reduce((sum, log) => sum + Number(log.minutes || 0), 0);
  const uniqueDates = new Set(logs.filter(log => log.type !== "Rest").map(log => log.date)).size;
  const plannedSessions = activeProgram().weeks[week - 1].days.filter(day => day.type !== "Rest").length;
  const chassisTypes = ["Strength A", "Strength B", "Mobility"];
  const chassis = logs.filter(log => chassisTypes.includes(log.type)).length;
  const plannedChassis = activeProgram().weeks[week - 1].days.filter(day => chassisTypes.includes(day.type)).length;
  return { logs, cardio, uniqueDates, plannedSessions, chassis, plannedChassis, completion: Math.min(100, Math.round(uniqueDates / plannedSessions * 100)) };
}
function completedSessions(logs) {
  return logs.filter(log => ["completed","reduced"].includes(log.status) && log.type !== "Rest" && Number(log.minutes)>0);
}
function sessionsBetween(from, to) {
  return state.sessions.filter(session => {
    if (session.programId !== state.selectedProgram) return false;
    const date = atNoon(session.date);
    return date >= from && date <= to;
  });
}
function recentSessions(days, end = activeDate()) {
  const from = new Date(end);
  from.setDate(from.getDate() - days + 1);
  return sessionsBetween(from, end);
}
function textHasSafetyFlag(log) {
  const text = `${log.notes || ""} ${log.painNotes || ""} ${log.recoveryNotes || ""}`.toLowerCase();
  return /(knee|shin|ankle|back pain|sharp pain|wheez|asthma|chest tight|breath)/.test(text);
}
function hasBreathingFlag(log) {
  return (log.breathing && log.breathing !== "Normal") || textHasSafetyFlag(log);
}
function trainingLoad(logs) {
  return completedSessions(logs).reduce((total, log) => {
    const minutes = Number(log.minutes || 0);
    const hardBonus = ["VO₂ Intervals", "Tempo/Incline", "Hill Repeats", "Benchmark"].includes(log.type) ? 20 : 0;
    const strengthBonus = ["Strength A", "Strength B"].includes(log.type) ? 15 : 0;
    return total + minutes + hardBonus + strengthBonus;
  }, 0);
}
function strengthSignal(logs) {
  const strength = completedSessions(logs).filter(log => ["Strength A", "Strength B"].includes(log.type));
  if (!strength.length) return "none";
  const failed = strength.filter(log => /missed reps|failed|could not finish/i.test(log.notes || ""));
  if (failed.length >= 2) return "deload";
  const latestStrength = latest(strength);
  const rpes = Object.entries(latestStrength)
    .filter(([key, value]) => /^rpe\d+$/.test(key) && Number(value))
    .map(([, value]) => Number(value));
  const maxRpe = rpes.length ? Math.max(...rpes) : Number(latestStrength.effort || 0);
  const readiness = state.readiness[latestStrength.date]?.color;
  if (maxRpe && maxRpe <= 7 && Number(latestStrength.pain || 0) <= 2 && readiness === "green") return "increase";
  if (maxRpe >= 8 || failed.length) return "hold";
  return "none";
}
function weightTrend() {
  const cutoff = new Date(activeDate());
  cutoff.setDate(cutoff.getDate() - 13);
  const entries = trendPoints("weight").map(x=>({date:x.d,weight:x.v}))
    .filter(item => Number(item.weight) && atNoon(item.date) >= cutoff)
    .sort((a, b) => a.date.localeCompare(b.date));
  if (entries.length < 3) return "Not enough weight data yet.";
  const midpoint = new Date(activeDate());
  midpoint.setDate(midpoint.getDate() - 6);
  const older = entries.filter(item => atNoon(item.date) < midpoint);
  const newer = entries.filter(item => atNoon(item.date) >= midpoint);
  if (!older.length || !newer.length) return "Not enough weight data yet.";
  const average = list => list.reduce((sum, item) => sum + Number(item.weight), 0) / list.length;
  const change = average(newer) - average(older);
  if (change <= -.4) return "Trend weight is moving down slowly.";
  if (Math.abs(change) < 1) return "Trend weight is stable.";
  return "Trend weight moved up slightly; keep watching the weekly average.";
}
function targetDayForType(week, type) {
  const days = activeProgram().weeks[week - 1]?.days || [];
  const exact = days.findIndex(day => day.type === type);
  if (exact >= 0) return exact;
  return days.findIndex(day => type.startsWith("Strength") && day.type.startsWith("Strength"));
}
function buildWeeklyReview(sourceWeek = currentWeek()) {
  const stats = weeklyStats(sourceWeek);
  const completed = completedSessions(stats.logs);
  const last14 = completedSessions(recentSessions(14));
  const recent7 = completedSessions(recentSessions(7));
  const priorEnd = new Date(activeDate()); priorEnd.setDate(priorEnd.getDate() - 7);
  const prior7 = completedSessions(recentSessions(7, priorEnd));
  const loadRising = trainingLoad(prior7) > 0 && trainingLoad(recent7) > trainingLoad(prior7) * 1.25;
  const skipped = sessionsForWeek(sourceWeek).filter(log => log.status === "skipped").length;
  const enough = stats.logs.length >= 3;
  const painFlags = last14.filter(log => Number(log.pain || 0) >= 3 || textHasSafetyFlag(log));
  const breathingFlags = last14.filter(hasBreathingFlag);
  const vo2Struggles = completed.filter(log =>
    log.type === "VO₂ Intervals" &&
    (Number(log.effort || 0) >= 9 || /No|Stopped/i.test(log.controlledFinish || ""))
  );
  const cleanZone2 = completed.filter(log =>
    log.type === "Zone 2 Walk" && Number(log.pain || 0) <= 2 &&
    Number(log.effort || 0) <= 5 && !hasBreathingFlag(log)
  );
  const cleanLong = last14.filter(log =>
    log.type === "Long Walk/Hike/Ruck" && Number(log.pain || 0) <= 2 && !hasBreathingFlag(log)
  );
  const strength = strengthSignal(last14);
  const targetWeek = sourceWeek + 1;
  const phaseReview = sourceWeek % 4 === 0;
  if(activeProgram().weeks[0].days[0].structured)return programReview(sourceWeek,stats,painFlags.length||breathingFlags.length,loadRising);
  const bodyTrend = weightTrend();
  let meaning = stats.completion >= 80 ? "Consistency is building without needing a dramatic jump."
    : stats.completion >= 50 ? "The week is moving forward. Repeating quality work matters more than forcing progression."
      : "The best progression right now is making the next week easier to complete.";
  if (painFlags.length || breathingFlags.length) meaning = "Recovery signals outrank progression. Holding steady protects the block.";
  if (phaseReview) meaning += " This is a four-week phase review, so the longer trend matters more than one session.";

  let suggestion = null;
  let suggestionText = "Keep the next week exactly as written.";
  if (currentReadiness().color === "red" || outsideBlock()) {
    suggestionText = "Progression paused. Review the current block before adding training.";
  } else if (!enough) {
    suggestionText = "Keep logging. A suggestion appears after at least three entries for the week.";
  } else if (targetWeek > 12) {
    suggestionText = "Finish the block as written and use the final benchmark before choosing the next mission.";
  } else if (painFlags.length || breathingFlags.length) {
    suggestionText = "Hold progression next week. Keep the baseline plan and use Yellow or Red when symptoms call for it.";
  } else if (strength === "deload") {
    const type = activeProgram().weeks[targetWeek - 1].days.find(day => day.type.startsWith("Strength"))?.type;
    const day = type ? targetDayForType(targetWeek, type) : -1;
    if (day >= 0) {
      suggestion = { targetWeek, day, type, variable: "weight", amount: -10, label: "Strength: 10% working-weight deload", reason: "Two recent strength notes indicated failed work." };
      suggestionText = "Deload working weight about 10% for the next strength session. Keep the planned sets and reps.";
    }
  } else if (vo2Struggles.length) {
    const day = targetDayForType(targetWeek, "VO₂ Intervals");
    if (day >= 0) {
      suggestion = { targetWeek, day, type: "VO₂ Intervals", variable: "rounds", amount: -1, label: "VO₂ intervals: one fewer round", reason: "Recent intervals finished at the limit." };
      suggestionText = "Reduce the next VO₂ session by one round, then rebuild from a controlled finish.";
    }
  } else if (strength === "hold") {
    suggestionText = "Repeat the same strength weight next time. Keep the rest of the baseline week as written.";
  } else if (loadRising) {
    suggestionText = "Hold the baseline plan next week. Recent training load rose enough that absorbing the work is the progression.";
  } else if (stats.completion < 50 || skipped >= 2) {
    const day = targetDayForType(targetWeek, "Zone 2 Walk");
    if (day >= 0) {
      suggestion = { targetWeek, day, type: "Zone 2 Walk", variable: "duration", amount: -5, label: "Monday Zone 2 -5 min", reason: "A smaller first step should make the week easier to complete." };
      suggestionText = "Trim five minutes from Monday Zone 2 and keep every other session unchanged.";
    }
  } else if (strength === "increase") {
    const type = activeProgram().weeks[targetWeek - 1].days.find(day => day.type.startsWith("Strength"))?.type;
    const day = type ? targetDayForType(targetWeek, type) : -1;
    if (day >= 0) {
      suggestion = { targetWeek, day, type, variable: "weight", amount: 5, label: "Strength: one movement +5 lb", reason: "The last Green strength session was clean at RPE 7 or lower." };
      suggestionText = "Add up to five pounds to one clean strength movement only. Keep everything else unchanged.";
    }
  } else if (cleanZone2.length) {
    const day = targetDayForType(targetWeek, "Zone 2 Walk");
    if (day >= 0) {
      suggestion = { targetWeek, day, type: "Zone 2 Walk", variable: "duration", amount: 5, label: "Monday Zone 2 +5 min", reason: "Recent Zone 2 work was completed cleanly with low pain." };
      suggestionText = "Add five minutes to Monday Zone 2 and keep intervals unchanged.";
    }
  } else if (sourceWeek % 2 === 0 && cleanLong.length) {
    const day = targetDayForType(targetWeek, "Long Walk/Hike/Ruck");
    if (day >= 0) {
      suggestion = { targetWeek, day, type: "Long Walk/Hike/Ruck", variable: "duration", amount: 5, label: "Long walk/hike +5 min", reason: "The 14-day long-session trend is clean." };
      suggestionText = "Add five minutes to the long session. Keep pack weight, incline, and pace unchanged.";
    }
  }

  const reviewId = `${state.selectedProgram}-week-${sourceWeek}`;
  return {
    id: reviewId,
    sourceWeek,
    targetWeek,
    enough,
    phaseReview,
    what: `${completed.length} of ${stats.plannedSessions} sessions completed${skipped ? `, ${skipped} protected/skipped` : ""}. ${bodyTrend}`,
    meaning,
    suggestion,
    suggestionText,
    details: `Reviewed completion, the last 7–14 days of training load, readiness, pain, breathing notes, controlled finishes, and trend weight. Only one variable can change at a time.`
  };
}
function nextBestMove() {
  const readiness = currentReadiness();
  const recent = recentSessions(7);
  const previousEnd = new Date(activeDate()); previousEnd.setDate(previousEnd.getDate() - 7);
  const previous = recentSessions(7, previousEnd);
  const safety = completedSessions(recent).some(log => Number(log.pain || 0) >= 3 || hasBreathingFlag(log));
  const skipped = recent.filter(log => log.status === "skipped").length;
  const loadRising = trainingLoad(previous) > 0 && trainingLoad(recent) > trainingLoad(previous) * 1.25;
  const raw = effectivePlan();
  if (readiness.color === "red") return { tone: "red", message: "Recover today. Take a rest day.", why: "Red readiness removes progression and hard work." };
  if (readiness.color === "yellow") return { tone: "yellow", message: "Use the Yellow version. Keep the same easy effort and do less.", why: "Today’s readiness check is the only daily adjustment." };
  if (safety) return { tone: "yellow", message: "Hold progression. Pain or breathing notes appeared recently.", why: "The written workout stays intact; use Yellow or Red if those signals are present today." };
  if (raw.structured) {
    const p=activeProgram(), w=p.weeks[currentWeek()-1];
    if (skipped>=2)return {tone:"neutral",message:p.minimum,why:"Resume with manageable sessions. Leave missed workouts in the past."};
    if (loadRising)return {tone:"yellow",message:"Keep the effort easy and consider the shorter option.",why:"Your recent training load increased by more than 25%."};
    return {tone:"neutral",message:w.victory,why:p.summary};
  }
  if (skipped >= 2) return { tone: "neutral", message: "Protect the streak: aim for the 20-minute minimum version.", why: "Recent missed sessions suggest that a smaller win may be more useful than extra load." };
  if (loadRising) return { tone: "neutral", message: "Do the plan today, but add nothing extra.", why: "Your recent training load rose more than usual, so the engine needs time to absorb it." };
  if (raw.type.startsWith("Strength") && strengthSignal(recent) === "increase") {
    return { tone: "green", message: "Strength is ready for one small increase, not a full-session jump.", why: "The last Green strength session was clean, low-pain, and RPE 7 or lower." };
  }
  if (!readiness.color) return { tone: "neutral", message: "Check readiness, then follow the written plan.", why: "Daily changes only come from Green, Yellow, or Red readiness." };
  return { tone: "green", message: "Do the plan today. Green day, normal load.", why: "Recent logs do not show a reason to reduce or progress today." };
}
function badgeEarned(week) {
  const stats = weeklyStats(week);
  return stats.completion >= 50 || (week === 1 && stats.logs.length > 0);
}
function earnedBadgeWeeks() {
  return new Set(activeProgram().badges.map((_, index) => index + 1).filter(badgeEarned));
}
function programMetaBucket(key) {
  state.meta[key][state.selectedProgram] ??= {};
  return state.meta[key][state.selectedProgram];
}
function weeklyNotesBucket() {
  state.weeklyNotes[state.selectedProgram] ??= {};
  return state.weeklyNotes[state.selectedProgram];
}
function badgeRequirement(week) {
  return week === 1 ? "Log your first training session." : "Complete at least 50% of the planned sessions for this week.";
}
function badgeProgress(week) {
  const stats = weeklyStats(week);
  const required = week === 1 ? 1 : Math.ceil(stats.plannedSessions * .5);
  const completed = week === 1 ? Math.min(1, stats.logs.length) : Math.min(required, stats.uniqueDates);
  return { completed, required, percent: Math.min(100, Math.round(completed / Math.max(1, required) * 100)) };
}
function badgeUnlockDate(week) {
  return programMetaBucket("badgeUnlockedAt")[week] || null;
}
function syncBadgeUnlockDates() {
  const bucket = programMetaBucket("badgeUnlockedAt");
  let changed = false;
  earnedBadgeWeeks().forEach(week => {
    if (bucket[week]) return;
    const logs = completedSessions(sessionsForWeek(week)).filter(log => log.type !== "Rest").sort((a, b) => a.date.localeCompare(b.date));
    bucket[week] = logs.at(-1)?.date || dateKey(today());
    changed = true;
  });
  if (changed) saveState();
}
function badgeIcon(kind) {
  const common = `viewBox="0 0 64 64" role="img" aria-hidden="true"`;
  const icons = {
    spark: `<svg ${common}><path d="M34 7 18 34h13l-3 23 18-31H33z"/><path class="detail" d="M12 48h13M41 15h10"/></svg>`,
    boot: `<svg ${common}><path d="M19 10h18v24l12 7c5 3 4 12-3 13H20c-7 0-10-8-5-13l7-7z"/><path class="detail" d="M21 44h26M23 18h13"/></svg>`,
    trail: `<svg ${common}><path d="m7 50 17-25 9 12 8-17 16 30z"/><path class="detail" d="M31 53c-8-8 9-11 1-19"/></svg>`,
    moon: `<svg ${common}><path d="M45 46A22 22 0 0 1 29 8a23 23 0 1 0 16 38z"/><path class="detail" d="m46 14 2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></svg>`,
    piston: `<svg ${common}><path d="M18 10h28v15H18zM24 25h16v15H24zM29 40h6v14H21v-7h8z"/><path class="detail" d="M14 15h36"/></svg>`,
    hill: `<svg ${common}><path d="M5 51 31 15l28 36z"/><path class="detail" d="m22 28 9 8 8-10M14 51l12-13"/></svg>`,
    stopwatch: `<svg ${common}><circle cx="32" cy="35" r="20"/><path class="detail" d="M32 35V21M25 7h14M32 7v8M48 18l5-5"/></svg>`,
    shield: `<svg ${common}><path d="M32 6 53 14v16c0 14-9 23-21 29C20 53 11 44 11 30V14z"/><path class="detail" d="m22 32 7 7 14-16"/></svg>`,
    four: `<svg ${common}><path d="m8 48 19-33 8 14 8-14 13 33z"/><text x="32" y="47" text-anchor="middle">4</text></svg>`,
    lungs: `<svg ${common}><path d="M29 28c-6-13-13-12-17 1L8 46c-2 9 11 9 21 2zM35 28c6-13 13-12 17 1l4 17c2 9-11 9-21 2z"/><path class="detail" d="M32 8v39M32 22l-8-7M32 22l8-7"/></svg>`,
    peak: `<svg ${common}><path d="m5 52 19-28 8 10 10-20 17 38z"/><path class="detail" d="m35 28 7-14 7 15M12 52h40"/></svg>`,
    flag: `<svg ${common}><path d="M17 56V9"/><path d="M19 11h30l-7 10 7 10H19z"/><path class="detail" d="M9 56h23M23 45l9-15 11 18"/></svg>`
  };
  return icons[kind] || icons.peak;
}
function badgeMarkup(week, earned, featured = false) {
  const name = activeProgram().badges[week - 1];
  const [kind, description] = badgeInfo(week);
  const progress = badgeProgress(week);
  const current = week === currentWeek() && !earned;
  return `<button type="button" class="badge ${earned ? "earned" : current ? "in-progress" : "locked"} ${featured ? "featured" : ""}" data-badge-week="${week}" ${featured ? 'tabindex="-1"' : ""} aria-label="Week ${week}: ${name}. ${earned ? "Unlocked" : current ? "In progress" : "Locked"}">
    <div class="badge-patch">${badgeIcon(kind)}<span class="badge-week">W${week}</span>${earned ? '<i class="badge-check">✓</i>' : '<i class="badge-lock" aria-label="Locked"></i>'}</div>
    <div class="badge-copy"><small>${earned ? "Unlocked" : current ? `${progress.percent}% in progress` : `Unlock in Week ${week}`}</small><strong>${name}</strong><p>${description}</p></div>
  </button>`;
}
function setRingProgress(selector, degrees) {
  const ring = document.querySelector(selector);
  if (!ring.style.getPropertyValue("--ring-progress")) ring.style.setProperty("--ring-progress", "0deg");
  requestAnimationFrame(() => ring.style.setProperty("--ring-progress", `${degrees}deg`));
}
function pulseRing(selector) {
  const ring = document.querySelector(selector);
  if (!ring) return;
  ring.classList.remove("celebrate");
  requestAnimationFrame(() => ring.classList.add("celebrate"));
  setTimeout(() => ring.classList.remove("celebrate"), 700);
}

function readinessScore() {
  const week = currentWeek();
  const stats = weeklyStats(week);
  const target = plannedCardioMinutes(week);
  const hardDone = stats.logs.some(log => ["VO₂ Intervals", "Tempo/Incline", "Hill Repeats", "Benchmark"].includes(log.type));
  const longDone = stats.logs.some(log => log.type === "Long Walk/Hike/Ruck");
  const strengthDone = stats.logs.some(log => ["Strength A", "Strength B"].includes(log.type));
  const checkin = latest(state.weeklyCheckins.filter(x=>x.programId===state.selectedProgram && !outsideBlock(atNoon(x.date))));
  const pains = stats.logs.map(log => Number(log.pain || 0));
  const avgPain = pains.length ? pains.reduce((a, b) => a + b, 0) / pains.length : null;
  const components = {
    completion: { label: "Weekly completion", max: 30, points: Math.round(stats.completion * .3) },
    cardio: { label: "Cardio minutes", max: 25, points: Math.min(25, Math.round(stats.cardio / Math.max(1, target) * 25)) },
    mountain: { label: "Long walk / hike", max: 15, points: longDone ? 15 : 0 },
    quality: { label: "Intervals + strength", max: 15, points: (hardDone ? 9 : 0) + (strengthDone ? 6 : 0) },
    tracking: { label: "Weekly tracking", max: 10, points: checkin && currentWeek(atNoon(checkin.date)) === week ? 10 : 0 },
    safety: { label: "Pain management", max: 5, points: avgPain == null ? 0 : Math.max(0, Math.round(5 - avgPain * .7)) }
  };
  const focus=focusStats(week);
  if(focus){
    delete components.mountain;
    delete components.quality;
    components.focus={label:focus.label+" days",max:30,points:Math.round(30*Math.min(1,focus.count/focus.goal))};
  }
  const total = Object.values(components).reduce((sum, item) => sum + item.points, 0);
  const title = total >= 90 ? "Goal Ready" : total >= 75 ? "Performance Ready" : total >= 60 ? "Engine Building" : total >= 45 ? "Capacity Growing" : total >= 25 ? "Consistency Building" : "Foundation Builder";
  const programLogs = completedSessions(state.sessions.filter(session => session.programId === state.selectedProgram && !outsideBlock(atNoon(session.date))));
  return { total, title, components, stats, hasBaseline: programLogs.length >= 3 };
}

function renderToday() {
  const date = activeDate();
  const plannedRaw = planFor(date);
  const swapType = activeTodaySwap();
  const raw = effectivePlan();
  const readiness = currentReadiness();
  const plan = adjustedPlan(raw, readiness.color);
  const matching = plannedSessionFor(dateKey(date));
  const completed = matching?.status === "completed";
  const reduced = matching?.status === "reduced";
  document.querySelector("#dateLabel").textContent = date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  document.querySelector("#phaseLabel").textContent = `Week ${plannedRaw.week} of 12 · ${plannedRaw.weekData.theme}`;
  document.querySelector("#headerWeekLabel").textContent = `Week ${plannedRaw.week} of 12`;
  document.querySelector("#activeProgramLabel").textContent = `Current Goal: ${activeProgram().name}`;
  document.querySelector("#trainingForLabel").textContent = `Training For: ${trainingForText()}`;
  const readinessName = readiness.color ? readiness.color[0].toUpperCase() + readiness.color.slice(1) : "Unchecked";
  const headerToday = document.querySelector("#headerTodayLabel");
  if (headerToday) headerToday.textContent = `Today: ${plan.type} · ${readinessName} · ${plan.minutes ? `${plan.minutes} min` : plan.main[0]}`;
  renderWeekStrip();
  renderSummit(plan, matching);
  const swapBadge = swapType
    ? ` <span class="swap-active-badge">↺ Swapped<button id="resetSwapBtn" aria-label="Reset to planned session">×</button></span>`
    : "";
  document.querySelector("#todayPurpose").innerHTML = `${sessionIcon(raw.type, "inline")}<span>Week ${plannedRaw.week}, Day ${plannedRaw.day} · ${raw.type}</span>${swapBadge}`;
  document.querySelector("#todayWorkout").textContent = plan.title;
  document.querySelector("#todayStatus").textContent = matching?.status === "skipped" ? "Protected day" : reduced ? "Minimum done" : completed ? "Completed today" : plan.minutes ? plan.minutes + " min" : "Rest";
  document.querySelector("#todayStatus").classList.toggle("done", completed || reduced);
  const nextMove = nextBestMove();
  document.querySelector("#adaptationBanner").textContent = plan.type === "Rest" ? plan.main[0] :
    (plan.adaptation ? (plan.originalMinutes + " → " + plan.minutes + " min · " + plan.adaptation) : nextMove.message);
  document.querySelector("#adaptationBanner").className = `adaptation-banner ${readiness.color || "neutral"}`;
  document.querySelector("#workoutContent").innerHTML =
    (raw.adaptiveNote ? `<div class="plan-adjustment-note">Adjusted from weekly review: ${raw.adaptiveNote}.</div>` : "") +
    workoutDetails(plan);
  document.querySelector("#workoutNotes").value = matching?.notes || state.meta.todayNotes[swapKey(dateKey(date))] || "";
  document.querySelector("#readinessNote").value = readiness.note || "";
  document.querySelectorAll("[data-readiness]").forEach(button => {
    const selected = button.dataset.readiness === readiness.color;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  const status = document.querySelector("#readinessStatus");
  status.textContent = readiness.color ? `${readiness.color[0].toUpperCase()}${readiness.color.slice(1)} day` : "Not checked";
  status.className = `status-pill ${readiness.color || ""}`;
  const score = readinessScore();
  const scoreInline = document.querySelector("#readinessScoreInline");
  if (scoreInline) scoreInline.hidden = true;
  document.querySelector("#readinessScore").textContent = score.hasBaseline ? score.total : "…";
  document.querySelector("#readinessScale").style.display = score.hasBaseline ? "" : "none";
  setRingProgress("#readinessRing", score.hasBaseline ? score.total * 3.6 : 0);
  document.querySelector("#beastTitle").textContent = score.hasBaseline ? score.title : "Building baseline...";
  document.querySelector("#readinessMessage").textContent = score.hasBaseline
    ? `${score.stats.cardio} cardio min · ${score.stats.completion}% complete this week`
    : `${completedSessions(state.sessions.filter(session => session.programId === state.selectedProgram && !outsideBlock(atNoon(session.date)))).length}/3 sessions logged`;
  document.querySelector("#completeTodayButton").textContent = completed ? "Logged today ✓" : plan.type==="Rest" ? "Log rest" : "Complete session";
  document.querySelector("#completeTodayButton").disabled = completed;
  document.querySelector("#completeTodayButton").classList.toggle("completed", completed);
  document.querySelector("#todayCompletionStatus").textContent = matching?.status === "skipped"
    ? "Protected the streak. Tomorrow is still alive."
    : reduced ? "Minimum version logged. Streak protected."
    : completed ? "Session complete. Nice work." : "";
  renderCompletionRecap(matching, raw, plan, readiness);
  const intervalBtn = document.querySelector("#intervalTimerButton");
  intervalBtn.hidden = plan.type !== "VO₂ Intervals" && !plan.n;
  if (intervalBtn.hidden && intervalBtn.classList.contains("active")) {
    intervalBtn.classList.remove("active");
    document.querySelector(".timer-kind-btn[data-timer-kind='main']")?.classList.add("active");
  }
  document.querySelector("#miniWorkoutText").textContent = `Today: ${plan.title} · ${plan.minutes} min · ${readiness.color ? readiness.color[0].toUpperCase() + readiness.color.slice(1) : "Unchecked"}`;
  document.querySelector("#miniWorkout").hidden = false;
  renderSavedState();
}

function renderCompletionRecap(session, raw, plan, readiness) {
  const recap = document.querySelector("#completionRecap");
  if (!recap) return;
  if (!session || session.status !== "completed") {
    recap.hidden = true;
    return;
  }
  const stats = weeklyStats(raw.week);
  const readinessName = readiness.color ? readiness.color[0].toUpperCase() + readiness.color.slice(1) : "Unchecked";
  const adjustment = plan.originalMinutes
    ? `${readinessName} day: ${plan.minutes} from ${plan.originalMinutes} min`
    : `${readinessName} day: full plan`;
  const progress = badgeProgress(raw.week);
  const content = document.querySelector("#completionRecapContent");
  if (!content) return;
  content.innerHTML = [
    ["Session",session.sessionType||session.type],
    ["Training time", `${session.minutes || 0} min`],
    ["Adjustment", adjustment],
    ["Readiness", readinessName],
    ["Notes", session.notes ? "Saved locally ✓" : "No notes added"],
    ["Engine", `+${["Strength A","Strength B","Mobility","Rest"].includes(session.sessionType || session.type) ? 0 : session.minutes || 0} min`],
    ["Week progress", `${stats.uniqueDates} / ${stats.plannedSessions} sessions`],
    ["Badge progress", `${progress.completed} / ${progress.required}`]
  ].map(([label, value]) => `<div><span>${label}</span><strong>${escapeHtml(value)}</strong></div>`).join("");
  recap.hidden = false;
}

function phaseName(phase) { return phase === 1 ? "Build the Base" : phase === 2 ? "Build the Engine" : "Peak the Block"; }

function renderWeekStrip() {
  const strip = document.querySelector("#weekStrip");
  if (!strip) return;
  const now = today();
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const dayLetters = ["M", "T", "W", "T", "F", "S", "S"];
  strip.innerHTML = dayLetters.map((letter, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const key = dateKey(d);
    const isToday = key === dateKey(now);
    const isFuture = key > dateKey(now);
    const session = plannedSessionFor(key);
    let planned = null;
    try { planned = planFor(d); } catch (_) {}
    let dotClass = "dot-empty";
    if (session?.status === "completed" || session?.status === "reduced") {
      dotClass = "dot-done";
    } else if (session?.status === "skipped") {
      dotClass = "dot-skip";
    } else if (planned?.type === "Rest") {
      dotClass = "dot-rest";
    } else if (isToday) {
      dotClass = "dot-today";
    } else if (!isFuture) {
      dotClass = "dot-missed";
    }
    const label = d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
    const statusText = session?.status ? `: ${session.status}` : "";
    return `<button class="week-day${isToday ? " today" : ""}${isFuture ? " future" : ""}" data-date="${key}" aria-label="${label}${statusText}">
      <span class="day-letter">${letter}</span>
      <span class="day-num">${d.getDate()}</span>
      <span class="day-dot ${dotClass}"></span>
    </button>`;
  }).join("");
}
function renderPlan(phase = 1) {
  document.querySelector("#planList").innerHTML = activeProgram().weeks.map((week, index) => ({ week, number: index + 1 }))
    .filter(item => item.week.phase === phase)
    .map(({ week, number }) => {
      const start = new Date(startDate()); start.setDate(start.getDate() + (number - 1) * 7);
      const adjustment = adjustmentForWeek(number);
      const days = week.days.map((baselineDay, i) => {
        const day = applyPlanAdjustment(baselineDay, number, i);
        const date = new Date(start); date.setDate(date.getDate() + i);
        return `<details class="plan-day"><summary><time>${date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</time><span class="plan-session">${sessionIcon(day.type)}<strong>${day.title}</strong></span><span>›</span></summary>
          <div class="day-workout">${day.adaptiveNote ? `<div class="plan-adjustment-note">Adjusted from weekly review: ${day.adaptiveNote}.</div>` : ""}${workoutDetails({ ...day, weekData: week })}</div></details>`;
      }).join("");
      return `<details class="plan-week ${number === currentWeek() ? "current" : ""}" ${number === currentWeek() ? "open" : ""}>
        <summary><div><strong>Week ${number}: ${week.theme}</strong><span>${week.target} · ${activeProgram().badges[number - 1]}</span></div></summary>
        <div class="week-overview">${adjustment ? `<div class="plan-adjustment-note">Adjusted from weekly review: ${adjustment.label}.</div>` : ""}<div class="victory"><span>Weekly victory</span><strong>${week.victory}</strong></div></div>
        <div class="week-days">${days}</div></details>`;
    }).join("");
}

function dynamicFields(type) {
  if (type === "Zone 2 Walk") return `
    ${sessionLogHeader(type)}
    <div class="form-grid"><label class="field"><span>Duration (minutes)</span><input type="number" name="minutes" min="1" max="600" required /></label>
    <label class="field"><span>Distance (miles)</span><input type="number" name="distance" min="0" step="0.01" /></label>
    <label class="field"><span>Average HR</span><input type="number" name="avgHr" min="40" max="220" /></label>
    <label class="field"><span>Talk-test rating</span><select name="talkTest"><option>Full sentences</option><option>Short sentences</option><option>Short phrases only</option><option>Too hard for Zone 2</option></select></label>
    <label class="field"><span>Route / incline</span><input name="route" placeholder="Outdoor loop, 5% treadmill..." /></label>
    <label class="field"><span>Effort (1–10)</span><input type="number" name="effort" min="1" max="10" required /></label></div>`;
  if(type===runType||type===conditioningType)return dynamicFields("VO₂ Intervals")
     .replace(sessionLogHeader("VO₂ Intervals"),sessionLogHeader(type))
     .replace("Hard interval length",type===runType?"Jog length":"Work interval length")
     .replace("Recovery length",type===runType?"Walk length":"Recovery length")
     .replace('<div class="form-grid">',`<div class="form-grid"><label class="field"><span>Distance (miles)</span><input type="number" name="distance" min="0" step="0.01"></label><label class="field"><span>${type===runType?"Route":"Machine or activity"}</span><input name="route"></label>`);
  if (type === "VO₂ Intervals") return `
    ${sessionLogHeader(type)}
    <div class="form-grid"><label class="field"><span>Total duration (minutes)</span><input type="number" name="minutes" min="1" max="300" required /></label>
    <label class="field"><span>Rounds completed</span><input type="number" name="rounds" min="0" max="20" /></label>
    <label class="field"><span>Hard interval length (sec)</span><input type="number" name="hardSeconds" min="0" /></label>
    <label class="field"><span>Recovery length (sec)</span><input type="number" name="recoverySeconds" min="0" /></label>
    <label class="field"><span>Average HR</span><input type="number" name="avgHr" min="40" max="220" /></label>
    <label class="field"><span>Max HR</span><input type="number" name="maxHr" min="40" max="230" /></label>
    <label class="field"><span>Controlled finish?</span><select name="controlledFinish"><option>Yes — could repeat one</option><option>Yes — correctly spent</option><option>No — went too hard</option><option>Stopped early</option></select></label>
    <label class="field"><span>Effort (1–10)</span><input type="number" name="effort" min="1" max="10" required /></label></div>`;
  if (type === "Long Walk/Hike/Ruck") return `
    ${sessionLogHeader(type)}
    <div class="form-grid"><label class="field"><span>Duration (minutes)</span><input type="number" name="minutes" min="1" max="1440" required /></label>
    <label class="field"><span>Miles</span><input type="number" name="distance" min="0" step="0.1" /></label>
    <label class="field"><span>Pack weight (lb)</span><input type="number" name="packWeight" min="0" step="0.5" /></label>
    <label class="field"><span>Elevation gain (ft)</span><input type="number" name="elevation" min="0" step="10" /></label>
    <label class="field"><span>Terrain</span><select name="terrain"><option>Pavement</option><option>Rolling trail</option><option>Steep trail</option><option>Stairs</option><option>Snow</option></select></label>
    <label class="field"><span>Average HR</span><input type="number" name="avgHr" min="40" max="220" /></label>
    <label class="field"><span>Effort (1–10)</span><input type="number" name="effort" min="1" max="10" required /></label>
    <label class="field"><span>Pain notes</span><input name="painNotes" placeholder="Feet, knee, back, hot spots..." /></label></div>`;
  if (["Strength A", "Strength B"].includes(type)) {
    const movements = type === "Strength A" ? STRENGTH_A : STRENGTH_B;
    return `${sessionLogHeader(type)}<div class="form-grid"><label class="field"><span>Duration (minutes)</span><input type="number" name="minutes" min="1" max="300" required /></label>
      <label class="field"><span>Session effort (1–10)</span><input type="number" name="effort" min="1" max="10" required /></label></div>
      <div class="strength-log">${movements.map((movement, index) => `<div class="strength-block"><div class="strength-line"><strong>${movement.split("—")[0].trim()}</strong>
        <label class="field"><span>Sets</span><input type="number" name="sets${index}" min="0" /></label>
        <label class="field"><span>${type==="Strength A" && index===4?"Seconds":"Reps"}</span><input type="number" name="reps${index}" min="0" /></label>
        <label class="field"><span>Weight</span><input type="number" name="weight${index}" min="0" step="0.5" /></label>
        <label class="field"><span>RPE</span><input type="number" name="rpe${index}" min="1" max="10" /></label></div>
        <div class="strength-helper-slot">${exerciseMatches(movement).map(exercise => exerciseHelperMarkup(exercise, true)).join("")}</div></div>`).join("")}</div>`;
  }
  if (["Recovery Walk", "Mobility"].includes(type)) return `
    ${sessionLogHeader(type)}
    <div class="form-grid"><label class="field"><span>Duration (minutes)</span><input type="number" name="minutes" min="1" max="300" required /></label>
    <label class="field"><span>Body area</span><input name="bodyArea" placeholder="Hips, calves, full body..." /></label>
    <label class="field"><span>Effort (1–10)</span><input type="number" name="effort" min="1" max="10" required /></label>
    <label class="field"><span>Recovery notes</span><input name="recoveryNotes" placeholder="What felt better or tight?" /></label></div>`;
  if (["Tempo/Incline", "Hill Repeats", "Benchmark"].includes(type)) return `
    ${sessionLogHeader(type)}
    <div class="form-grid"><label class="field"><span>Duration (minutes)</span><input type="number" name="minutes" min="1" max="600" required /></label>
    <label class="field"><span>Distance (miles)</span><input type="number" name="distance" min="0" step="0.01" /></label>
    <label class="field"><span>Elevation gain (ft)</span><input type="number" name="elevation" min="0" step="10" /></label>
    <label class="field"><span>Average HR</span><input type="number" name="avgHr" min="40" max="220" /></label>
    <label class="field"><span>Max HR</span><input type="number" name="maxHr" min="40" max="230" /></label>
    <label class="field"><span>Route / incline</span><input name="route" /></label>
    <label class="field"><span>Effort (1–10)</span><input type="number" name="effort" min="1" max="10" required /></label></div>`;
  return `${sessionLogHeader(type)}<div class="form-grid"><label class="field"><span>Duration (minutes)</span><input type="number" name="minutes" min="0" max="1440" value="0" required /></label>
    <label class="field"><span>Effort (1–10)</span><input type="number" name="effort" min="1" max="10" value="1" required /></label></div>`;
}
function sessionLogHeader(type) {
  return `<div class="session-log-header">${sessionIcon(type)}<div><span>Logging</span><strong>${type}</strong></div></div>`;
}
function setFormValue(form, name, value) {
  const field = form.elements[name];
  if (!field || value === undefined || value === null) return;
  field.value = field.type==="number" && Number(value)===0 && Number(field.min)>0 ? "" : value;
}
function setLogModeCopy(mode, session = null) {
  const status = document.querySelector("#sessionEditStatus");
  const submit = document.querySelector("#sessionSubmitButton");
  if (!status || !submit) return;
  if (mode === "manual") {
    status.textContent = "Manual extra session";
    submit.textContent = session?.id ? "Update session" : "Save session locally";
  } else {
    status.textContent = session.date === dateKey(today()) ? "Today’s session" : "Planned session";
    submit.textContent = state.sessions.some(x=>x.id===session.id) ? "Update session" : "Save session";
  }
}
function fillSessionForm(session, mode = "planned") {
  const form = document.querySelector("#sessionForm");
  if (!form) return;
  form.reset();
  form.dataset.mode = mode;
  form.dataset.dirty = "";
  form.elements.date.max = dateKey(today());
  form.elements.editingId.value = session?.id || "";
  form.elements.source.value = mode;
  setFormValue(form, "date", session.date);
  setFormValue(form, "type", session.type || session.sessionType);
  syncDateControl(form.elements.date);
  document.querySelector("#dynamicLogFields").innerHTML = dynamicFields(form.elements.type.value);
  [
    "minutes", "duration", "distance", "avgHr", "averageHR", "maxHr", "maxHR", "effort", "energy", "confidence",
    "breathing", "pain", "rounds", "hardSeconds", "recoverySeconds", "packWeight", "elevation", "terrain",
    "route", "talkTest", "controlledFinish", "painNotes", "bodyArea", "recoveryNotes", "notes"
  ].forEach(name => setFormValue(form, name, session[name]));
  if (session.averageHR && form.elements.avgHr) form.elements.avgHr.value = session.averageHR;
  if (session.maxHR && form.elements.maxHr) form.elements.maxHr.value = session.maxHR;
  for(const input of form.querySelectorAll('.strength-log input')) setFormValue(form,input.name,session[input.name]);
  setLogModeCopy(mode, session);
  updateContext(form);
}
function plannedSessionDraft(date = dateKey(activeDate())) {
  const rawInfo = plannedInfoForState(state, date, state.selectedProgram);
  const planned = plannedSessionFor(date) || {};
  const readiness = state.readiness[date] || {};
  const dateObj = atNoon(date);
  const raw = effectivePlan(dateObj);
  const plan = adjustedPlan(raw, readiness.color);
  return normalizeSessionRecord({
    ...planned,
    id: planned.id || plannedSessionId(date, state.selectedProgram, rawInfo.weekNumber, rawInfo.dayNumber, rawInfo.plan.type),
    date,
    programId: state.selectedProgram,
    weekNumber: rawInfo.weekNumber,
    dayNumber: rawInfo.dayNumber,
    source: "planned",
    status: planned.status || "planned",
    ...(plan.n && !planned.id ? {rounds:plan.n,hardSeconds:plan.work,recoverySeconds:plan.rest} : {}),
    type: planned.sessionType || planned.type || plan.type,
    sessionType: planned.sessionType || planned.type || plan.type,
    plannedType: rawInfo.plan.type,
    minutes: planned.minutes || plan.minutes,
    duration: planned.duration || planned.minutes || plan.minutes,
    effort: planned.effort || Number(String(plan.effort).match(/\d+/)?.[0] || 5),
    readinessColor: planned.readinessColor || readiness.color || "",
    notes: planned.notes || state.meta.todayNotes[swapKey(date)] || ""
  });
}
function loadPlannedLogForm(force = false) {
  const form = document.querySelector("#sessionForm");
  if (!form || (!force && form.dataset.mode === "manual")) return;
  fillSessionForm(plannedSessionDraft(), "planned");
  if(outsideBlock() && !plannedSessionFor()) startManualSession();
}
function startManualSession() {
  const form = document.querySelector("#sessionForm");
  if (!form) return;
  const date = form.elements.date.value || dateKey(activeDate());
  const type = form.elements.type.value || planFor().type;
  form.reset();
  form.elements.date.value = date;
  form.elements.type.value = type;
  syncDateControl(form.elements.date);
  fillSessionForm({
    id: "",
    date,
    type,
    sessionType: type,
    source: "manual",
    status: "completed",
    minutes: "",
    effort: "",
    breathing: "Normal",
    pain: 0,
    notes: ""
  }, "manual");
}
function collectSessionForm(form) {
  const data = Object.fromEntries(new FormData(form));
  ["minutes","duration","effort","avgHr","averageHR","maxHr","maxHR","energy","confidence","pain","distance","elevation","pace","rounds","hardSeconds","recoverySeconds","packWeight","feetPain","jointPain"]
    .forEach(key => { if (key in data) data[key] = Number(data[key]) || 0; });
  Object.keys(data).filter(key => /^(sets|reps|weight|rpe)\d+$/.test(key))
    .forEach(key => data[key] = Number(data[key]) || 0);
  data.programId = state.selectedProgram;
  data.source = data.source === "manual" ? "manual" : "planned";
  data.status = "completed";
  data.sessionType = data.type;
  data.duration = bestNumber(data.duration, data.minutes);
  data.minutes = bestNumber(data.minutes, data.duration);
  data.averageHR = bestNumber(data.averageHR, data.avgHr);
  data.avgHr = data.averageHR;
  data.maxHR = bestNumber(data.maxHR, data.maxHr);
  data.maxHr = data.maxHR;
  data.readinessColor = state.readiness[data.date]?.color || "";
  if (data.source === "planned") {
    const info = plannedInfoForState(state, data.date, state.selectedProgram);
    const userType = data.type;  // preserve what the user actually selected
    data.id = plannedSessionFor(data.date)?.id || plannedSessionId(data.date, state.selectedProgram, info.weekNumber, info.dayNumber, info.plan.type);
    const historical=outsideBlock(atNoon(data.date)) && plannedSessionFor(data.date);
    data.weekNumber = historical?.weekNumber || info.weekNumber;
    data.dayNumber = historical?.dayNumber || info.dayNumber;
    data.type = userType;              // keep user's selection
    data.sessionType = userType;       // keep user's selection
    data.plannedType = historical?.plannedType || info.plan.type; // record what was originally scheduled
  } else {
    data.id = data.editingId || manualSessionId(data.date, data.type);
  }
  delete data.editingId;
  return data;
}
function upsertRuckForSession(session) {
  state.rucks=state.rucks.filter(r=>r.sessionId!==session.id);
  if (session.status==="skipped")return;
  if (session.type !== "Long Walk/Hike/Ruck" && session.sessionType !== "Long Walk/Hike/Ruck") return;
  const item = {
    sessionId: session.id,
    date: session.date,
    miles: session.distance,
    packWeight: session.packWeight,
    elevation: session.elevation,
    minutes: session.minutes,
    terrain: session.terrain,
    pain: session.pain,
    notes: session.painNotes || session.notes
  };
  const index = state.rucks.findIndex(ruck => ruck.sessionId === session.id);
  if (index >= 0) state.rucks[index] = item;
  else state.rucks.push(item);
}
function renderLog() {
  const form = document.querySelector("#sessionForm");
  if (!form.dataset.mode || (!form.dataset.dirty && form.dataset.mode!=="manual" && form.elements.date.value===dateKey(today()))) loadPlannedLogForm(true);
  if (!form.elements.date.value) form.elements.date.value = dateKey(activeDate());
  syncDateControl(form.elements.date);
  if (!document.querySelector("#dynamicLogFields").innerHTML) document.querySelector("#dynamicLogFields").innerHTML = dynamicFields(form.elements.type.value);
  const ctxBar = document.querySelector("#logContextBar");
  if (ctxBar) {
    const sessionType = form.elements.type?.value || planFor().type;
    const weekNum = currentWeek();
    const isManual = form.dataset.mode === "manual";
    ctxBar.hidden = false;
    ctxBar.innerHTML = `${sessionIcon(sessionType, "")}<div><span>Week ${weekNum} · ${isManual ? "Extra session" : "Planned session"}</span><strong>${sessionType}</strong></div>`;
  }
  updateContext(form);
  const unique = new Map();
  state.sessions
    .filter(session => session.programId === state.selectedProgram)
    .forEach(session => unique.set(session.id, session));
  const logs = [...unique.values()].sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
  const filtered=logs.filter(matchesSearch);
  document.querySelector("#sessionHistory").innerHTML = `<article class="card"><p class="eyebrow">Session history</p><h2>${logs.length} logged session${logs.length === 1 ? "" : "s"}</h2>${!filtered.length&&logs.length?"<p>No matching sessions.</p>":""}${filtered.map(log => `
    <div class="history-card"><span class="history-icon">${sessionIcon(sessionTypeOf(log))}</span><time>${atNoon(log.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</time>
    <div><strong>${escapeHtml(sessionTypeOf(log))}</strong><span>${log.status==="skipped" ? "Skipped · " : log.source === "manual" ? "Extra · " : ""}${log.minutes || log.duration || 0} min · effort ${log.effort || 0}/10${log.avgHr || log.averageHR ? ` · ${log.avgHr || log.averageHR} bpm` : ""}</span></div><strong>${log.pain || 0}/10</strong>
    <div class="history-actions"><button type="button" data-action="edit-session" data-session-id="${escapeHtml(log.id)}">Edit</button><button type="button" data-action="delete-session" data-session-id="${escapeHtml(log.id)}">Delete</button></div></div>`).join("")}</article>`;
}
function editSessionFromHistory(id) {
  const session = state.sessions.find(item => item.id === id);
  if (!session) return;
  fillSessionForm(session, session.source === "manual" ? "manual" : "planned");
  document.querySelector("#sessionForm")?.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
}
function deleteSessionFromHistory(id) {
  const session = state.sessions.find(item => item.id === id);
  if (!session) return;
  const label = `${sessionTypeOf(session)} on ${atNoon(session.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}`;
  if (!confirm(`Delete ${label}? This only removes it from this device.`)) return;
  state.sessions = state.sessions.filter(item => item.id !== id);
  state.rucks = state.rucks.filter(item => item.sessionId !== id);
  if (session.source === "planned" && state.meta.todayNotes?.[swapKey(session.date)] === session.notes) delete state.meta.todayNotes[swapKey(session.date)];
  const form = document.querySelector("#sessionForm");
  if(session.source==="planned" && state.meta.todaySwap)delete state.meta.todaySwap[swapKey(session.date)];
  if (form?.elements.editingId.value === id) loadPlannedLogForm(true);
  savedLocally("Session deleted ✓");
  renderLog();
  renderProgress();
  renderToday();
}

function latestVo2(){return trendPoints("vo2").at(-1)?.v || 0}
function latestRestingHr(){return trendPoints("restingHr").at(-1)?.v || 0}
function renderProgress() {
  syncBadgeUnlockDates();
  const score = readinessScore();
  const checkin = latest(state.weeklyCheckins.filter(x=>x.programId===state.selectedProgram)) || {};
  const body = latest(state.checkins) || {};
  const scoreCard = document.querySelector("#progressScore").closest(".readiness-detail");
  scoreCard.classList.toggle("baseline", !score.hasBaseline);
  document.querySelector("#progressScore").textContent = score.hasBaseline ? score.total : "Building baseline...";
  document.querySelector("#progressTitle").textContent = score.hasBaseline ? score.title : `${completedSessions(state.sessions.filter(session => session.programId === state.selectedProgram && !outsideBlock(atNoon(session.date)))).length}/3 sessions logged`;
  document.querySelector("#scoreBreakdown").innerHTML = score.hasBaseline
    ? Object.values(score.components).map(item => `<div class="score-component"><span>${item.label}</span><strong>${item.points}/${item.max}</strong></div>`).join("")
    : `<div class="pace-note">Weekly consistency appears after three sessions so an empty week never looks like a failing score.</div>`;
  document.querySelector("#latestMetrics").innerHTML = [
    ["VO₂ max estimate", latestVo2() ? latestVo2().toFixed(1) : "—"],
    ["Resting HR", latestRestingHr() ? `${latestRestingHr()} bpm` : "—"],
    ["Body weight", body.weight ? `${body.weight} lb` : "—"],
    ["Longest walk/hike", checkin.longestDistance ? `${checkin.longestDistance} mi` : longestDistance()],
    ["Same-route average HR", checkin.routeAvgHr ? `${checkin.routeAvgHr} bpm` : "—"],
    ["Energy / sleep", checkin.energy ? `${checkin.energy}/10 · ${checkin.sleep || "—"}/10` : "—"],
    ["Confidence", checkin.confidence ? `${checkin.confidence}/10` : "—"],
    ["Breathing", checkin.breathingNotes || "No weekly note"]
  ].map(([label, value]) => `<div class="detail-row"><span>${label}</span><strong>${escapeHtml(value)}</strong></div>`).join("");
  document.querySelector("#badgeGrid").innerHTML = activeProgram().badges
    .map((_, index) => badgeMarkup(index + 1, badgeEarned(index + 1))).join("");
  document.querySelector("#weeklyBars").innerHTML = activeProgram().weeks.map((week, index) => {
    const stats = weeklyStats(index + 1);
    const height = Math.min(100, Math.round(stats.cardio / Math.max(1, plannedCardioMinutes(index + 1)) * 100));
    return `<div class="weekly-column"><div class="weekly-bar"><i style="height:${height}%"></i></div><strong>W${index + 1}</strong><small>${stats.cardio}m · ${stats.completion}%</small></div>`;
  }).join("");
  plotTrend();
  renderFocus();
  renderSystemRings();
  renderWeek1Comparison();
  renderWeeklySummary();
  const form = document.querySelector("#weeklyCheckinForm");
  if (!form.elements.date.value) form.elements.date.value = dateKey(activeDate());
  syncDateControl(form.elements.date);
  const noteWeek = currentWeek();
  const noteInput = document.querySelector("#weeklyNoteText");
  document.querySelector("#weeklyNoteWeek").textContent = noteWeek;
  if (noteInput && document.activeElement !== noteInput) noteInput.value = weeklyNotesBucket()[noteWeek] || "";
  document.querySelector("#weeklyNoteStatus").textContent = weeklyNotesBucket()[noteWeek] ? "Weekly note saved ✓" : "";
}

function renderSystemRings() {
  if (!document.querySelector("#engineRing")) return;
  const week = currentWeek();
  const stats = weeklyStats(week);
  const cardioTarget = plannedCardioMinutes(week);
  const chassisTarget = Math.max(1, stats.plannedChassis);
  const values = [
    ["#engineRing", Math.min(100, stats.cardio / Math.max(1, cardioTarget) * 100), "#engineRingValue", stats.cardio, "#engineRingLabel", `${stats.cardio} / ${cardioTarget} cardio min`],
    ["#chassisRing", Math.min(100, stats.chassis / chassisTarget * 100), "#chassisRingValue", stats.chassis, "#chassisRingLabel", `${stats.chassis} / ${chassisTarget} durability session${chassisTarget === 1 ? "" : "s"}`],
    ["#consistencyRing", Math.min(100, stats.uniqueDates / Math.max(1, stats.plannedSessions) * 100), "#consistencyRingValue", stats.uniqueDates, "#consistencyRingLabel", `${stats.uniqueDates} / ${stats.plannedSessions} planned sessions`]
  ];
  values.forEach(([ring, percent, valueEl, value, labelEl, label]) => {
    setRingProgress(ring, percent * 3.6);
    document.querySelector(valueEl).textContent = value;
    document.querySelector(labelEl).textContent = label;
    document.querySelector(ring).setAttribute("aria-label", label);
  });
}

function renderWeeklySummary() {
  const review = buildWeeklyReview();
  const decision = adaptiveProgramBucket("decisions")[review.id];
  const applied = review.suggestion && adjustmentForWeek(review.targetWeek)?.sourceReview === review.id;
  const status = document.querySelector("#weeklyReviewStatus");
  document.querySelector("#weeklyReviewIcon").innerHTML = sessionIcon(planFor().type);
  document.querySelector("#weeklyReviewEyebrow").textContent = review.phaseReview ? "Four-week phase review" : `Week ${review.sourceWeek}`;
  status.textContent = applied ? "Applied" : decision === "kept" ? "Plan kept" : review.enough ? "Ready" : "Building review";
  status.classList.toggle("done", !!applied);
  document.querySelector("#weeklySummary").innerHTML = [
    ["What happened", review.what],
    ["What it means", review.meaning],
    ["Suggested adjustment", applied ? `${review.suggestionText} Applied to Week ${review.targetWeek}.` : review.suggestionText]
  ].map(([label, value]) => `<div><span>${label}</span><strong>${escapeHtml(value)}</strong></div>`).join("");
  document.querySelector("#weeklyReviewDetails").textContent = review.details;
  const actions = document.querySelector("#weeklyReviewActions");
  actions.hidden = !review.suggestion || !!applied;
  document.querySelector("#applyWeeklySuggestion").disabled = !review.suggestion || !!applied;
  document.querySelector("#keepWeeklyPlan").classList.toggle("selected", decision === "kept");
}
function longestDistance() {
  const max = Math.max(0, ...state.sessions.map(item => Number(item.distance || 0)), ...state.rucks.map(item => Number(item.miles || 0)));
  return max ? `${max.toFixed(1)} mi` : "—";
}

const COACH_SECTIONS = [
  ["Purpose", "Train for something that matters: the mountain, a 5K, better health, greater longevity, or everyday life. The current goal is a 12-week VO₂ Max Rebuild for a stronger aerobic engine."],
  ["Training Zones", "<strong>Zone 1:</strong> 2–3/10, very easy. <strong>Zone 2:</strong> 4–5/10, full sentences. <strong>Tempo:</strong> 6–7/10, short phrases. <strong>VO₂:</strong> 8–9/10, hard but controlled."],
  ["Heart Rate Guide", "Estimated max: 189 bpm. Recovery: 95–115. Zone 2: 115–140. Tempo: 140–160. VO₂ intervals: 160–180. These are estimates; effort and symptoms win."],
  ["Safety Rules", "Stop or back off for chest pain, dizziness, faintness, unusual shortness of breath, persistent wheezing, sharp pain, or a feeling that something is wrong. Warm up at least 10 minutes before hard intervals."],
  ["Workout Instructions", "<strong>Zone 2:</strong> controlled full-sentence pace. <strong>Intervals:</strong> hard, never a sprint. <strong>Tempo:</strong> uncomfortable but sustainable. <strong>Long day:</strong> confidence-building, not crushing."],
  ["Green / Yellow / Red", "<strong>Green:</strong> do the plan. <strong>Yellow:</strong> reduce volume 25–40%. <strong>Red:</strong> skip hard work; rest or take an easy recovery walk."],
  ["Minimum Viable Week", "One Zone 2 walk, one VO₂ session, one long walk, and one strength session. An ugly week does not end the block."],
  ["Strength Plan", `<strong>Strength A</strong><br>${STRENGTH_A.join("<br>")}<br><br><strong>Strength B</strong><br>${STRENGTH_B.join("<br>")}<br><br>Leave 2–3 reps in reserve. No grinding or maxing.`],
  ["Exercise Form Guide", `<div class="exercise-library">${EXERCISES.map(exercise => exerciseHelperMarkup(exercise)).join("")}</div>`],
  ["Tracking", "Weekly: VO₂ max, resting HR, body weight, longest walk/hike, same-route average HR, energy, sleep, breathing notes, and confidence. Judge trends every 2–4 weeks."],
  ["How adjustments work", "<strong>Daily:</strong> only Green, Yellow, or Red readiness changes today’s workout. <strong>Weekly:</strong> after enough logs, the app may suggest one small change for next week. <strong>Every two weeks:</strong> it can consider longer cardio, hike, and strength trends. <strong>Every four weeks:</strong> it reviews the phase instead of reacting to one day.<br><br><strong>Small progression</strong> means changing duration, rounds, weight, incline, or pack weight one at a time. <strong>Holding steady</strong> means the baseline plan remains correct. <strong>Deloading</strong> means temporarily reducing work when repeated struggle, pain, or breathing flags appear. <strong>Training load</strong> is a plain comparison of recent time plus hard or strength work. <strong>Trend weight</strong> uses weekly averages, never one daily weigh-in. Red readiness never triggers progression."],
  ["Mindset", "The number is feedback, not identity. Every walk is a vote for your future self. You are training because you are responsible for your body now."]
];
function renderCoach() {
  showCoach();
  const p=activeProgram();
  const guide=COACH_SECTIONS.map(([title,body])=>{
    if(title==="Purpose")body=p.summary+" "+p.weeks[currentWeek()-1].victory;
    if(title==="Minimum Viable Week")body=p.minimum;
    if(title==="Heart Rate Guide")body="Use the talk test for easy work. Slow down if you cannot speak comfortably. Use heart rate targets only if they are appropriate for you.";
    if(title==="Green / Yellow / Red")body="Green follows the plan. Yellow shortens or simplifies the session. Red pauses training for a rest day.";
    if(title==="Workout Instructions")body=p.phases.map((x,i)=>`Weeks ${4*i+1}–${4*i+4} · ${x}`).join("<br>")+"<br><br>"+p.equipment;
    if(title==="Strength Plan"&&p.weeks[0].days[0].structured)body=p.weeks[currentWeek()-1].days.filter(x=>x.sets).map(day=>"<strong>"+day.title+"</strong><br>"+day.main.join("<br>")).join("<br><br>")||"This week has no scheduled lifting sessions.";
    if(title==="How adjustments work" && p.weeks[0].days[0].structured)body=buildWeeklyReview().details;
    return [title,body];
  });
  document.querySelector("#coachContent").innerHTML = guide.map(([title, body], index) =>
    `<details class="coach-card" ${index === 0 ? "open" : ""}><summary>${title}<span>+</span></summary><div>${body}</div></details>`).join("");
}

function renderProgramSelectors() {
  const p=activeProgram();
  el("blockSummary").textContent=p.summary;
  el("blockFacts").textContent=programFacts(p);
  document.querySelectorAll("#phaseTabs button small").forEach((node,i)=>node.textContent=p.phases[i]);
  const options = [
    ...Object.values(PROGRAMS).map(p => `<option value="${p.id}">${p.name}</option>`),

  ].join("");
  ["#programSelector", "#settingsProgramSelector"].forEach(selector => {
    const select = document.querySelector(selector);
    select.innerHTML = options;
    select.value = state.selectedProgram;
  });
  document.querySelector("#activeProgramLabel").textContent = `Current Goal: ${activeProgram().name}`;
  document.querySelector("#trainingForLabel").textContent = `Training For: ${trainingForText()}`;
}

function showOnboarding() {
  const form = document.querySelector("#onboardingForm");
  const p = profile();
  ["heightIn", "goalWeight", "goalComposition", "gymAccess", "hikingGoal", "injuries"].forEach(key => form.elements[key].value = p[key] || "");
  form.elements.weight.value = latest(state.checkins)?.weight || p.weight || "";
  form.elements.startDate.value = state.programStarts[state.selectedProgram] || p.startDate;
  form.querySelectorAll('input[name="days"]').forEach(input => input.checked = p.days.includes(Number(input.value)));
  document.querySelector("#onboarding").hidden = false;
}
let updateMiniWorkout = () => {};
/* ── Liquid-glass nav indicator ─────────────────────────────────────────────
   Two pills (lead + trail) travel between tabs with different easing, so the
   selection stretches mid-flight and re-fuses on arrival. The frosted bubble
   spans their bounding box; the SVG-goo blob layer renders the mercury merge. */
let navCur = null;            // {l, w} of the bounding box currently painted
let navAnimId = null;
const navEaseOut = t => 1 - Math.pow(1 - t, 3);
const navEaseIn  = t => t * t * t;
const navEaseInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const NAV_STRETCH = 0.14;   // 0 = rigid glide, 1 = extreme jelly; iOS bars barely stretch
function writeNavFrame(nav, f) {
  nav.style.setProperty("--active-x", `${f.left}px`);
  nav.style.setProperty("--active-w", `${f.width}px`);
  nav.style.setProperty("--active-sy", f.sy);
  nav.style.setProperty("--goo-l-x", `${f.leadL}px`);
  nav.style.setProperty("--goo-l-w", `${f.leadW}px`);
  nav.style.setProperty("--goo-t-x", `${f.trailL}px`);
  nav.style.setProperty("--goo-t-w", `${f.trailW}px`);
  nav.style.setProperty("--goo-t-o", f.trailO);
  navCur = { l: f.left, w: f.width };
}
function computeNavFrame(fromL, fromW, toL, toW, t) {
  // Lead/trail progress diverge only slightly from a common ease, so the pill
  // glides with a gentle stretch instead of an extreme jelly.
  const base = navEaseInOut(t);
  const lead = base + (navEaseOut(t) - base) * NAV_STRETCH;
  const trail = base + (navEaseIn(t) - base) * NAV_STRETCH;
  const leadL = fromL + (toL - fromL) * lead, leadW = fromW + (toW - fromW) * lead;
  const trailL = fromL + (toL - fromL) * trail, trailW = fromW + (toW - fromW) * trail;
  const left = Math.min(leadL, trailL);
  const width = Math.max(leadL + leadW, trailL + trailW) - left;
  const avgW = (fromW + toW) / 2 || width;
  const stretch = avgW ? Math.max(0, (width - avgW) / avgW) : 0;
  const sy = 1 - Math.min(0.07, stretch * 0.3);            // subtle volume-preserving squish
  const trailO = Math.min(1, Math.sin(Math.PI * t));       // satellite blob only mid-travel
  return { left, width, sy, leadL, leadW, trailL, trailW, trailO };
}
function snapNav(nav, link) {
  const l = link.offsetLeft, w = link.offsetWidth;
  writeNavFrame(nav, { left: l, width: w, sy: 1, leadL: l, leadW: w, trailL: l, trailW: w, trailO: 0 });
}
function updateNavActiveIndicator(target, animate = false) {
  const nav = document.querySelector("#bottomNav");
  const selector = target ? `.bottom-nav a[data-target="${target}"]` : ".bottom-nav a.active";
  const activeLink = document.querySelector(selector);
  if (!nav || !activeLink) return;
  cancelAnimationFrame(navAnimId);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toL = activeLink.offsetLeft, toW = activeLink.offsetWidth;
  if (!animate || reduced || !navCur ||
      (Math.abs(navCur.l - toL) < 0.5 && Math.abs(navCur.w - toW) < 0.5)) {
    snapNav(nav, activeLink);
    nav.classList.remove("nav-gooing");
    return;
  }
  const fromL = navCur.l, fromW = navCur.w, start = performance.now(), dur = 380;
  nav.classList.add("nav-gooing");           // enable the SVG goo filter only while traveling
  const step = now => {
    const t = Math.min(1, (now - start) / dur);
    writeNavFrame(nav, computeNavFrame(fromL, fromW, toL, toW, t));
    if (t < 1) navAnimId = requestAnimationFrame(step);
    else { snapNav(nav, activeLink); nav.classList.remove("nav-gooing"); }
  };
  navAnimId = requestAnimationFrame(step);
}
const NAV_TABS = ["today", "plan", "log", "progress", "coach"];
function navigate(target) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Determine slide direction from current active tab
  const currentView = document.querySelector(".view.active");
  const currentIdx = currentView ? NAV_TABS.indexOf(currentView.dataset.view) : -1;
  const targetIdx = NAV_TABS.indexOf(target);
  const slideClass = (!reduced && currentIdx !== -1 && currentIdx !== targetIdx)
    ? (targetIdx > currentIdx ? "slide-right" : "slide-left")
    : null;

  // Remove stale slide classes, then toggle active
  document.querySelectorAll(".view").forEach(view => {
    view.classList.remove("slide-right", "slide-left");
    view.classList.toggle("active", view.dataset.view === target);
  });

  // Apply slide class to incoming view
  if (slideClass) {
    const incoming = document.querySelector(`[data-view="${target}"]`);
    if (incoming) {
      incoming.classList.add(slideClass);
      setTimeout(() => incoming.classList.remove(slideClass), 400);
    }
  }

  document.querySelectorAll(".bottom-nav a").forEach(link => {
    const active = link.dataset.target === target;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (target === "today") renderToday();
  if (target === "plan") renderPlan(Number(document.querySelector("#phaseTabs .active")?.dataset.phase || 1));
  if (target === "log") renderLog();
  if (target === "progress") renderProgress();
  if (target === "coach") renderCoach();
  if (location.hash !== "#"+target) history.replaceState(null,"","#"+target);
  state.meta.lastTab = target;
  state.meta.lastOpenedDate = dateKey(today());
  saveState();
  updateMiniWorkout();
  updateNavActiveIndicator(target, true);
  window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
}
function toast(message) {
  const el = document.querySelector("#toast");
  el.textContent = message; el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2200);
}
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
function showReward(badgeWeek = null) {
  const overlay = document.querySelector("#rewardOverlay");
  const art = document.querySelector("#rewardArt");
  if (badgeWeek) {
    document.querySelector("#rewardEyebrow").textContent = `Week ${badgeWeek} patch unlocked`;
    document.querySelector("#rewardTitle").textContent = activeProgram().badges[badgeWeek - 1];
    document.querySelector("#rewardMessage").textContent = badgeInfo(badgeWeek)[1];
    art.innerHTML = badgeMarkup(badgeWeek, true, true);
  } else {
    const readiness = currentReadiness().color || "green";
    const copy = readiness === "yellow"
      ? "Yellow day handled correctly. Consistency over ego."
      : readiness === "red" ? "You protected the streak and lived to train tomorrow." : "Another vote for future you.";
    document.querySelector("#rewardEyebrow").textContent = "Training logged";
    document.querySelector("#rewardTitle").textContent = "Session complete. Engine built.";
    document.querySelector("#rewardMessage").textContent = `${copy} Week ${currentWeek()} progress updated.`;
    art.innerHTML = `<div class="completion-mark"><svg viewBox="0 0 80 80" aria-hidden="true"><path d="m13 62 22-35 11 15 9-18 13 38z"/><path class="detail" d="m28 50 8 8 18-22"/></svg></div>`;
  }
  overlay.hidden = false;
  requestAnimationFrame(() => overlay.classList.add("visible"));
  document.querySelector("#rewardDone").focus();
}
function closeReward() {
  const overlay = document.querySelector("#rewardOverlay");
  overlay.classList.remove("visible");
  setTimeout(() => { overlay.hidden = true; }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 180);
}
function showNewBadge(before) {
  syncBadgeUnlockDates();
  const shown = programMetaBucket("badgeUnlocksShown");
  const newlyEarned = [...earnedBadgeWeeks()].find(week => !before.has(week) && !shown[week]);
  if (newlyEarned) {
    shown[newlyEarned] = true;
    saveState();
    showReward(newlyEarned);
  }
  return newlyEarned;
}

function showBadgeDetails(week) {
  const overlay = document.querySelector("#badgeDetailOverlay");
  if (!overlay) return;
  const earned = badgeEarned(week);
  const current = week === currentWeek() && !earned;
  const [kind, description] = badgeInfo(week);
  const progress = badgeProgress(week);
  const unlockDate = badgeUnlockDate(week);
  document.querySelector("#badgeDetailArt").innerHTML = badgeMarkup(week, earned, true);
  document.querySelector("#badgeDetailStatus").textContent = earned ? `Week ${week} · Unlocked` : current ? `Week ${week} · In progress` : `Week ${week} · Locked`;
  document.querySelector("#badgeDetailTitle").textContent = activeProgram().badges[week - 1];
  document.querySelector("#badgeDetailDescription").textContent = description;
  document.querySelector("#badgeDetailFacts").innerHTML = [
    ["Requirement", badgeRequirement(week)],
    ["Progress", `${progress.completed} / ${progress.required} sessions (${progress.percent}%)`],
    ["Unlock date", unlockDate ? atNoon(unlockDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : "Not unlocked yet"]
  ].map(([label, value]) => `<div><span>${label}</span><strong>${escapeHtml(value)}</strong></div>`).join("");
  overlay.hidden = false;
  requestAnimationFrame(() => overlay.classList.add("visible"));
  document.querySelector("#badgeDetailDone").focus();
}
function closeBadgeDetails() {
  const overlay = document.querySelector("#badgeDetailOverlay");
  if (!overlay) return;
  overlay.classList.remove("visible");
  setTimeout(() => { overlay.hidden = true; }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 180);
}

function renderSavedState() {
  const saved = document.querySelector("#lastSavedToday");
  if (saved) saved.textContent = formatSavedTime(state.meta.lastSavedAt);
  document.querySelector("#appVersion").textContent = `TrainFor v${APP_VERSION}`;
  document.querySelector("#appUpdated").textContent = `Last app update: ${APP_UPDATED}`;

  const reminder = document.querySelector("#backupReminder");
  const backupTime = state.meta.lastBackupAt ? new Date(state.meta.lastBackupAt) : null;
  const days = backupTime ? Math.floor((Date.now() - backupTime.getTime()) / 86400000) : Infinity;
  const sessionsSinceBackup = Math.max(0, state.sessions.length - Number(state.meta.lastBackupSessionCount || 0));
  reminder.classList.toggle("fresh", days < 7 && sessionsSinceBackup < 5);
  reminder.textContent = sessionsSinceBackup >= 5
    ? `You have ${sessionsSinceBackup} new session${sessionsSinceBackup === 1 ? "" : "s"} since your last backup. Export a private backup soon.`
    : days < 7
      ? `Your data lives on this device. Private backup exported ${days === 0 ? "today" : `${days} day${days === 1 ? "" : "s"} ago`}.`
      : "Your data lives on this device. You haven’t backed up in 7 days. Export a private backup.";
  renderPwaStatus();
}
function renderPwaStatus() {
  const el = document.querySelector("#pwaStatus");
  if (!el) return;
  const installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const swSupported = "serviceWorker" in navigator && location.protocol!=="file:" && !document.documentElement.hasAttribute("data-portable");
  const lastBackup = state.meta.lastBackupAt
    ? new Date(state.meta.lastBackupAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : "Never";
  const sessionsSinceBackup = Math.max(0, state.sessions.length - Number(state.meta.lastBackupSessionCount || 0));
  el.innerHTML = [
    ["PWA installed", installed ? "Yes" : "Not yet / browser tab"],
    ["Service worker", swSupported ? (navigator.serviceWorker?.controller ? "Active" : "Supported") : "Not supported here"],
    ["Version", `TrainFor v${APP_VERSION}`],
    ["Session logs", state.sessions.length],
    ["Last backup", lastBackup],
    ["New since backup", sessionsSinceBackup]
  ].map(([label, value]) => `<div class="detail-row"><span>${label}</span><strong>${escapeHtml(value)}</strong></div>`).join("");
}
function sessionsCsv() {
  const headers = [
    "id", "date", "programId", "weekNumber", "dayNumber", "source", "status", "sessionType", "rounds","hardSeconds","recoverySeconds","route",
    ...Array.from({length:5},(_,i)=>["sets"+i,"reps"+i,"weight"+i,"rpe"+i]).flat(),
    "duration", "distance", "averageHR", "maxHR", "effort", "pain", "breathing", "energy",
    "confidence", "elevation", "packWeight", "terrain", "notes", "createdAt", "updatedAt"
  ];
  const rows = state.sessions
    .filter(session => session.programId === state.selectedProgram)
    .sort((a, b) => String(a.date).localeCompare(String(b.date)))
    .map(session => headers.map(key => csvValue(key === "sessionType" ? sessionTypeOf(session) : session[key])).join(","));
  return [headers.join(","), ...rows].join("\n");
}

function upsertTodaySession(status, options = {}) {
  const date = dateKey(activeDate());
  const plannedRaw = planFor();
  const swapType = activeTodaySwap();
  const raw = effectivePlan();
  const readiness = currentReadiness();
  const plan = adjustedPlan(raw, readiness.color);
  const existing = plannedSessionFor(date);
  const minutes = status === "skipped" ? 0 : Number(options.minutes ?? plan.minutes);
  const effort = status === "skipped" ? 0 : Number(options.effort ?? String(plan.effort).match(/\d+/)?.[0] ?? 5);
  const note = document.querySelector("#workoutNotes").value.trim();
  const sessionNote = options.noteSuffix
    ? note ? (note.includes(options.noteSuffix) ? note : `${note}\n\n${options.noteSuffix}`) : options.noteSuffix
    : note;
  const session = upsertSession({
    ...(existing || {}),
    date,
    type: plan.type,
    sessionType: plan.type,
    plannedType: plannedRaw.type,
    source: "planned",
    weekNumber: plannedRaw.week,
    dayNumber: plannedRaw.day,
    minutes,
    duration: minutes,
    effort,
    notes: sessionNote,
    pain: Number(existing?.pain || 0),
    confidence: Number(existing?.confidence || 0),
    breathing: existing?.breathing || "Normal",
    programId: state.selectedProgram,
    readinessColor: readiness.color || "",
    status
  });
  state.meta.todayNotes[swapKey(date)] = session.notes;
  upsertRuckForSession(session);
  return session;
}
function saveTodayNotes(note) {
  const date = dateKey(activeDate());
  state.meta.todayNotes[swapKey(date)] = note;
  const existing = plannedSessionFor(date);
  if (existing) {
    existing.notes = String(note || "").trim();
    existing.updatedAt = new Date().toISOString();
  }
  saveState();
}

const timerState = {
  intervalId: null, remaining: 0, running: false,
  phases: [], phaseIndex: 0, totalRounds: 1, kind: null,
  deadline: null, totalSeconds: 0
};

function timerText(seconds) {
  const minutes = Math.floor(seconds / 60);
  return `${String(minutes).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}
function firstMinutes(items, fallback) {
  const match = (items || []).join(" ").match(/(\d+)(?:[–-]\d+)?\s*min/i);
  return match ? Number(match[1]) : fallback;
}
function intervalPhases(plan) {
  if(plan.n)return {phases:plan.steps,rounds:plan.n};
  const text = (plan.main || []).join(" ");
  const rounds = Number(text.match(/(\d+)\s*round/i)?.[1] || 5);
  const hardMatch = text.match(/(\d+)\s*(min|sec)[^+]*hard/i);
  const easyMatch = text.match(/\+\s*(\d+)\s*(min|sec)\s*(easy|recovery)/i);
  const toSeconds = match => match ? Number(match[1]) * (match[2].toLowerCase() === "min" ? 60 : 1) : 60;
  const hard = toSeconds(hardMatch);
  const easy = easyMatch ? toSeconds(easyMatch) : 120;
  const phases = [];
  for (let round = 1; round <= rounds; round += 1) {
    phases.push({ label: "Hard interval", seconds: hard, round });
    phases.push({ label: "Easy recovery", seconds: easy, round });
  }
  return { phases, rounds };
}
function renderTimer() {
  const phase = timerState.phases[timerState.phaseIndex];
  const next = timerState.phases[timerState.phaseIndex + 1];
  const completedSeconds = timerState.phases.slice(0, timerState.phaseIndex).reduce((sum, item) => sum + item.seconds, 0);
  const phaseElapsed = phase ? Math.max(0, phase.seconds - timerState.remaining) : 0;
  const percent = timerState.totalSeconds ? Math.min(100, Math.round((completedSeconds + phaseElapsed) / timerState.totalSeconds * 100)) : 0;
  document.querySelector("#timerPhase").textContent = phase?.label || "Timer complete";
  document.querySelector("#timerDisplay").textContent = timerText(timerState.remaining);
  document.querySelector("#timerRound").textContent = timerState.totalRounds > 1 && phase?.round
    ? `Round ${phase.round} of ${timerState.totalRounds}` : "";
  const nextLabel = document.querySelector("#timerNext");
  if (nextLabel) nextLabel.textContent = next ? `Next: ${timerText(next.seconds)} ${next.label.toLowerCase()}` : phase ? "Final phase" : "Ready to log";
  const progress = document.querySelector("#timerProgress");
  if (progress) progress.style.width = `${percent}%`;
  document.querySelector("#timerPause").textContent = timerState.running ? "Pause" : "Resume";
  document.querySelector("#timerPause").disabled = !phase;
  const panel = document.querySelector("#timerPanel");
  panel.classList.toggle("hard-phase", timerState.running && phase?.label === "Hard interval");
  panel.classList.toggle("easy-phase", timerState.running && (phase?.label === "Easy recovery" || (phase?.round && !phase.work && phase.label!=="Hard interval")));
  const finish = document.querySelector("#timerFinish");
  if (finish) finish.hidden = !!phase;
  renderFieldBrief();
  document.querySelector("#goSession").textContent=timerState.phases[timerState.phaseIndex] ? "View timer" : "Review session";
}
function renderFieldBrief() {
  const brief = document.querySelector("#fieldBrief");
  if (!brief || brief.hidden) return;
  const phase = timerState.phases[timerState.phaseIndex];
  const next = timerState.phases[timerState.phaseIndex + 1];
  const completedSec = timerState.phases.slice(0, timerState.phaseIndex).reduce((s, p) => s + p.seconds, 0);
  const phaseElapsed = phase ? Math.max(0, phase.seconds - timerState.remaining) : 0;
  const percent = timerState.totalSeconds ? Math.min(100, Math.round((completedSec + phaseElapsed) / timerState.totalSeconds * 100)) : 0;
  const qs = id => document.querySelector(id);
  const set = (id, text) => { const el = qs(id); if (el) el.textContent = text; };
  set("#fieldBriefPhaseLabel", phase?.label || "Timer complete");
  set("#fieldBriefTime", timerText(timerState.remaining));
  set("#fieldBriefRound", timerState.totalRounds > 1 && phase?.round ? `Round ${phase.round} of ${timerState.totalRounds}` : "");
  set("#fieldBriefNext", next ? `Next: ${timerText(next.seconds)} ${next.label.toLowerCase()}` : (phase ? "Final phase" : "Ready to log"));
  const bar = qs("#fieldBriefBar");
  if (bar) bar.style.width = `${percent}%`;
  const pauseBtn = qs("#fieldBriefPause");
  if (pauseBtn) pauseBtn.disabled = !phase;
  if (pauseBtn) pauseBtn.textContent = timerState.running ? "Pause" : "Resume";
  brief.classList.toggle("field-hard", timerState.running && phase?.label === "Hard interval");
  brief.classList.toggle("field-easy", timerState.running && (phase?.label === "Easy recovery" || (phase?.round && !phase.work && phase.label!=="Hard interval")));
}
function openFieldBrief() {
  const brief = document.querySelector("#fieldBrief");
  if (!brief) return;
  const raw = effectivePlan();
  const plan = adjustedPlan(raw, currentReadiness().color);
  const readiness = currentReadiness();
  document.querySelector("#fieldBriefWeek").textContent = `Week ${currentWeek()} of 12`;
  document.querySelector("#fieldBriefTitle").textContent = plan.title || raw.type;
  const cue=el("fieldBriefCue");
  const instructions=plan.structured && [hikeType,"Benchmark"].includes(plan.type);
  cue.textContent=plan.movements?.join("\n") || (instructions && plan.main[0]) || SESSION_CUES[plan.type] || "Stay focused. Move with purpose.";
  cue.previousElementSibling.textContent=plan.movements?"Working sets":"Key cue";
  const dot = document.querySelector("#fieldBriefDot");
  if (dot) { dot.className = "field-brief-readiness-dot"; if (readiness.color) dot.classList.add(readiness.color); }
  brief.hidden = false;
  brief.classList.add("visible");
  document.querySelector("#miniWorkout")?.classList.remove("visible");
  renderFieldBrief();
  document.querySelector("#goSession").textContent=timerState.phases[timerState.phaseIndex] ? "View timer" : "Review session";
}
function closeFieldBrief() {
  const brief = document.querySelector("#fieldBrief");
  if (!brief) return;
  brief.classList.remove("visible");
  setTimeout(() => { if(!brief.classList.contains("visible"))brief.hidden = true; }, 300);
}
function persistTimer() {
  state.meta.timer = timerState.phases.length ? {
    kind: timerState.kind, phases: timerState.phases, phaseIndex: timerState.phaseIndex,
    remaining: timerState.remaining, running: timerState.running, totalRounds: timerState.totalRounds,
    deadline: timerState.deadline, totalSeconds: timerState.totalSeconds,
    programId: state.selectedProgram, date: dateKey(activeDate())
  } : null;
  saveState();
}
function stopTimer(hide = true, clear = false) {
  clearInterval(timerState.intervalId);
  timerState.intervalId = null;
  timerState.running = false;
  timerState.deadline = null;
  if (clear) {
    Object.assign(timerState, { remaining: 0, phases: [], phaseIndex: 0, totalRounds: 1, kind: null, totalSeconds: 0 });
    state.meta.timer = null;
    saveState();
    const finish = document.querySelector("#timerFinish");
    if (finish) finish.hidden = true;
  } else {
    persistTimer();
  }
  if (clear) document.querySelector("#goSession").textContent="Start workout";
  if (hide) {
    document.querySelector("#timerPanel").hidden = true;
    closeFieldBrief();
  }
}
function reconcileTimer() {
  if (!timerState.running || !timerState.deadline) return;
  let remaining = Math.ceil((timerState.deadline - Date.now()) / 1000);
  while (remaining <= 0) {
    const overrun = Math.abs(remaining);
    timerState.phaseIndex += 1;
    const next = timerState.phases[timerState.phaseIndex];
    if (!next) {
      clearInterval(timerState.intervalId);
      timerState.intervalId = null;
      timerState.running = false;
      timerState.deadline = null;
      timerState.remaining = 0;
      persistTimer();
      renderTimer();
      toast("Timer complete ✓");
      return;
    }
    remaining = next.seconds - overrun;
    timerState.deadline = Date.now() + Math.max(0, remaining) * 1000;
    persistTimer();
  }
  timerState.remaining = remaining;
}
function tickTimer() {
  reconcileTimer();
  renderTimer();
}
function startTimer(kind) {
  stopTimer(false);
  const plan = adjustedPlan(effectivePlan(), currentReadiness().color);
  if (!plan.minutes || outsideBlock()) return;
  let phases;
  let totalRounds = 1;
  if (kind==="main" && plan.steps) {
    phases=plan.steps;totalRounds=plan.n||1;
  } else if (kind === "guided") {
    const guided = guidedPhases(plan);
    phases = guided.phases;
    totalRounds = guided.rounds;
  } else if (kind === "interval") {
    const parsed = intervalPhases(plan);
    phases = parsed.phases;
    totalRounds = parsed.rounds;
  } else {
    const minutes = kind === "warmup"
      ? firstMinutes(plan.warmup, 5)
      : kind === "cooldown" ? firstMinutes(plan.cooldown, 5) : plan.minutes;
    phases = [{
      label: kind === "warmup" ? "Warm-up" : kind === "cooldown" ? "Cool-down" : "Main workout",
      seconds: minutes * 60,
      round: 1
    }];
  }
  const totalSeconds = phases.reduce((sum, phase) => sum + phase.seconds, 0);
  Object.assign(timerState, {
    kind, phases, phaseIndex: 0, remaining: phases[0].seconds, running: true, totalRounds,
    deadline: Date.now() + phases[0].seconds * 1000, totalSeconds
  });
  document.querySelector("#timerPanel").hidden = false;
  const finish = document.querySelector("#timerFinish");
  if (finish) finish.hidden = true;
  persistTimer();
  renderTimer();
  timerState.intervalId = setInterval(tickTimer, 1000);
  renderToday();
  openFieldBrief();
}
function resetTimer() {
  if (timerState.kind) startTimer(timerState.kind);
}
function restoreTimer() {
  const saved = state.meta.timer;
  if (!saved || !Array.isArray(saved.phases) || outsideBlock() || currentReadiness().color==="red" || saved.programId !== state.selectedProgram || saved.date !== dateKey(activeDate())) return;
  clearInterval(timerState.intervalId);
  Object.assign(timerState, saved, { intervalId: null });
  document.querySelector("#timerPanel").hidden = false;
  if (timerState.running) {
    reconcileTimer();
    if (timerState.running) timerState.intervalId = setInterval(tickTimer, 1000);
  }
  renderTimer();
  renderToday();
}

/* ── Topbar height → CSS variable (for sticky week strip) ── */
function setTopbarHeight() {
  const topbar = document.querySelector(".topbar");
  if (topbar) document.documentElement.style.setProperty("--topbar-h", `${topbar.offsetHeight}px`);
}

/* ── Bottom nav touch slider (Apple Liquid Glass style) ──── */
function setupNavSlider() {
  const nav = document.querySelector("#bottomNav");
  if (!nav) return;
  const TABS = ["today", "plan", "log", "progress", "coach"];

  function links() { return [...nav.querySelectorAll("a[data-target]")]; }

  function nearestIndex(touchClientX) {
    let nearest = 0, nearestDist = Infinity;
    links().forEach((link, i) => {
      const r = link.getBoundingClientRect();
      const dist = Math.abs(touchClientX - (r.left + r.width / 2));
      if (dist < nearestDist) { nearestDist = dist; nearest = i; }
    });
    return nearest;
  }

  let startX = null;
  let isDragging = false;
  let dragIdx = -1;

  nav.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
    isDragging = false;
    dragIdx = nearestIndex(startX);
  }, { passive: true });

  nav.addEventListener("touchmove", e => {
    if (startX === null) return;
    const clientX = e.touches[0].clientX;
    if (!isDragging && Math.abs(clientX - startX) < 8) return;
    isDragging = true;
    nav.classList.add("nav-dragging");
    cancelAnimationFrame(navAnimId);
    // Continuously follow the finger between adjacent tabs (no tab-to-tab snapping)
    const ls = links();
    const x = clientX - nav.getBoundingClientRect().left;
    const centers = ls.map(l => l.offsetLeft + l.offsetWidth / 2);
    let i = 0;
    while (i < ls.length - 1 && x >= centers[i + 1]) i++;
    const a = ls[i], b = ls[Math.min(ls.length - 1, i + 1)];
    const span = centers[i + 1] - centers[i];
    const t = a === b || !span ? 0 : Math.max(0, Math.min(1, (x - centers[i]) / span));
    const left = a.offsetLeft + (b.offsetLeft - a.offsetLeft) * t;
    const width = a.offsetWidth + (b.offsetWidth - a.offsetWidth) * t;
    writeNavFrame(nav, { left, width, sy: 1, leadL: left, leadW: width, trailL: left, trailW: width, trailO: 0 });
    const idx = nearestIndex(clientX);
    if (idx !== dragIdx) { dragIdx = idx; ls.forEach((l, k) => l.classList.toggle("active", k === idx)); }
  }, { passive: true });

  nav.addEventListener("touchend", e => {
    nav.classList.remove("nav-dragging");
    if (!isDragging) { startX = null; return; }
    const idx = nearestIndex(e.changedTouches[0].clientX);
    navigate(TABS[idx]);
    startX = null;
    isDragging = false;
  }, { passive: true });

  nav.addEventListener("touchcancel", () => {
    nav.classList.remove("nav-dragging");
    startX = null;
    isDragging = false;
    updateNavActiveIndicator(); // restore real active tab
  });
}

/* ── Session type swap ──────────────────────────────────────────────────── */
function sessionTemplateFor(type, date=today()) {
  // Find the first occurrence of this type in the program for real warmup/main/cooldown
  const weeks = activeProgram().weeks;
  const weekNum = currentWeek(date);
  const weekData = weeks[Math.max(0, weekNum - 1)];
  for (const week of [weekData,...weeks]) {
    const found = week.days.find(d => d.type === type);
    if (found) return { ...found, week: weekNum, day: 0, weekData };
  }
  // Sensible fallbacks for types not in the program
  if(type==="Mobility")return {...movementDay(),week:weekNum,day:0,weekData,structured:true};
  if(type===runType||type===conditioningType)return {...timedReps(type,type,4,60,120),week:weekNum,day:0,weekData,structured:true};
  const fallback = {
    "Zone 2 Walk":          { minutes: 30, effort: "4/10", warmup: [],                main: ["Comfortable outdoor walk; full-sentence pace"], cooldown: ["2–5 min easy"] },
    "Recovery Walk":        { minutes: 25, effort: "2–3/10", warmup: [],              main: ["Very easy walk, 20–30 min"], cooldown: ["Light mobility"] },
    "Mobility":             { minutes: 20, effort: "2/10", warmup: [],               main: ["Foam roll, hip flexors, thoracic mobility"], cooldown: [] },
    "Rest":                 { minutes: 0,  effort: "Rest", warmup: [],               main: ["Full rest. Eat well, sleep well."], cooldown: [] },
  }[type] || { minutes: 30, effort: "5/10", warmup: [], main: [`${type} — standard effort`], cooldown: [] };
  return { type, title: type, ...fallback, week: weekNum, day: 0, weekData };
}

function activeTodaySwap() {
  return swapFor(dateKey(today()));
}

/* ── Pre-session countdown ─────────────────────────────────────────────── */
function openSessionCountdown(onFinish) {
  const overlay = document.querySelector("#sessionCountdown");
  if (!overlay) { onFinish(); return; }
  let raw;
  try { raw = adjustedPlan(effectivePlan(),currentReadiness().color); } catch (_) { raw = null; }
  const sessionName = raw?.title || "Today's session";
  const cue = SESSION_CUES[raw?.type] || "Eyes up. Move with intent.";
  document.querySelector("#countdownSessionName").textContent = sessionName;
  document.querySelector("#countdownCue").textContent = cue;
  const numEl = document.querySelector("#countdownNumber");
  let count = 3;
  numEl.textContent = count;
  overlay.hidden = false;
  requestAnimationFrame(() => overlay.classList.add("visible"));

  function resetAnim() {
    numEl.style.animation = "none";
    requestAnimationFrame(() => { numEl.style.animation = ""; });
  }
  resetAnim();

  let done = false;
  function finish() {
    if (done) return;
    done = true;
    clearInterval(interval);
    overlay.classList.remove("visible");
    overlay.addEventListener("transitionend", () => { overlay.hidden = true; }, { once: true });
    setTimeout(()=>overlay.hidden=true,350);
    onFinish();
  }

  const interval = setInterval(() => {
    count--;
    if (count <= 0) { finish(); return; }
    numEl.textContent = count;
    resetAnim();
  }, 1000);

  overlay.addEventListener("click", finish, { once: true });
}

/* ── Week 1 comparison card ────────────────────────────────────────────── */
function renderWeek1Comparison() {
  const card = document.querySelector("#week1ComparisonCard");
  if (!card) return;
  const week = currentWeek();
  if (week <= 1) { card.hidden = true; return; }
  card.hidden = false;
  const w1 = weeklyStats(1);
  const wNow = weeklyStats(week);
  const cardioDiff = wNow.cardio - w1.cardio;
  const sign = n => n > 0 ? "+" : "";
  document.querySelector("#week1ComparisonHeadline").textContent = cardioDiff >= 0
    ? `${cardioDiff} more cardio minutes than Week 1`
    : `${Math.abs(cardioDiff)} fewer cardio minutes than Week 1`;
  document.querySelector("#week1ComparisonRows").innerHTML = [
    ["Cardio minutes", w1.cardio, wNow.cardio, " min"],
    ["Completion",     w1.completion, wNow.completion, "%"],
    ["Sessions logged", w1.uniqueDates, wNow.uniqueDates, ""]
  ].map(([label, then, now, unit]) => {
    const diff = now - then;
    const cls = diff > 0 ? "up" : diff < 0 ? "down" : "flat";
    return `<div class="week1-row">
      <span class="week1-label">${label}</span>
      <span class="week1-then">Wk 1: ${then}${unit}</span>
      <span class="week1-now">Now: ${now}${unit}</span>
      <span class="week1-delta ${cls}">${sign(diff)}${diff}${unit}</span>
    </div>`;
  }).join("");
}

/* ── Main-content swipe-to-navigate ───────────────────────────────────── */
function setupMainSwipe() {
  const mainEl = document.querySelector("main");
  const nav = document.querySelector("#bottomNav");
  if (!mainEl || !nav) return;

  function getLinks() { return [...nav.querySelectorAll("a[data-target]")]; }
  function currentIndex() {
    const active = document.querySelector(".view.active");
    return active ? NAV_TABS.indexOf(active.dataset.view) : 0;
  }
  function lerpIndicator(fromLink, toLink, t) {
    cancelAnimationFrame(navAnimId);
    writeNavFrame(nav, computeNavFrame(fromLink.offsetLeft, fromLink.offsetWidth, toLink.offsetLeft, toLink.offsetWidth, t));
  }

  let startX = null, startY = null, tracking = false;

  mainEl.addEventListener("touchstart", e => {
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    tracking = false;
  }, { passive: true });

  mainEl.addEventListener("touchmove", e => {
    if (startX === null) return;
    const dx = e.touches[0].clientX - startX;
    const dy = e.touches[0].clientY - startY;
    if (!tracking) {
      if (Math.abs(dy) > Math.abs(dx) + 4) { startX = null; return; }
      if (Math.abs(dx) < 12) return;
      tracking = true;
      nav.classList.add("nav-dragging");
    }
    const idx = currentIndex();
    const links = getLinks();
    const progress = Math.min(1, Math.abs(dx) / window.innerWidth);
    if (dx < 0 && idx < NAV_TABS.length - 1) lerpIndicator(links[idx], links[idx + 1], progress);
    else if (dx > 0 && idx > 0)              lerpIndicator(links[idx], links[idx - 1], progress);
  }, { passive: true });

  mainEl.addEventListener("touchend", e => {
    nav.classList.remove("nav-dragging");
    if (!tracking) { startX = null; return; }
    const dx = e.changedTouches[0].clientX - startX;
    const idx = currentIndex();
    const threshold = window.innerWidth * 0.28;
    if      (dx < -threshold && idx < NAV_TABS.length - 1) navigate(NAV_TABS[idx + 1]);
    else if (dx >  threshold && idx > 0)                   navigate(NAV_TABS[idx - 1]);
    else                                                    updateNavActiveIndicator();
    startX = null; startY = null; tracking = false;
  }, { passive: true });

  mainEl.addEventListener("touchcancel", () => {
    nav.classList.remove("nav-dragging");
    startX = null; tracking = false;
    updateNavActiveIndicator();
  });
}

// TrainFor 2.1 • daily workout, program lifecycle and private progress
function el(id){return document.getElementById(id)}
function shiftDay(key,n){const d=atNoon(key); d.setDate(d.getDate()+n);return dateKey(d)}
function prettyDay(key){return atNoon(key).toLocaleDateString("en-US",{month:"short",day:"numeric"})}
function swapKey(date){return state.selectedProgram+"|"+date}
function swapFor(date){
  const key=state.meta.todaySwap?.[swapKey(date)] ?? state.meta.todaySwap?.[date];
  return SESSION_TYPES.includes(key) ? key : null;
}
function effectivePlan(d=today()){
  const swap=swapFor(dateKey(d)), base=planFor(d);
  if(swap===base.type)return base;
  return swap ? {...sessionTemplateFor(swap,d),day:base.day} : base;
}
function beginBlock(key){
  const program=state.selectedProgram, old=dateKey(startDate());
  if(key===old) return true;
  if(!confirm("Start a new block on "+prettyDay(key)+"? Your session history and measurements stay. Weekly notes and adjustments will be archived in backups.")) return false;
  stopTimer(true,true);
  state.archives ??= [];
  state.archives.push({program,start:old,notes:state.weeklyNotes[program],adjustments:state.adaptive.adjustments[program],
    decisions:state.adaptive.decisions[program],badges:state.meta.badgeUnlockedAt[program]});
  for(const group of [state.weeklyNotes,state.adaptive.adjustments,state.adaptive.decisions,state.meta.badgeUnlockedAt,state.meta.badgeUnlocksShown]) delete group[program];
  state.programStarts[program]=key;
  if(state.setup) state.setup.startDate=key;
  dedupeSessions(state);
  return true;
}
function newBlock(){
  if(dateKey(startDate())===dateKey(today())) return toast("This block already starts today.");
  if(!beginBlock(dateKey(today())))return;
  el("settingsDialog").close();state.meta.lastTab="today";
  savedLocally("New block started");refreshApp();
}
function renderSummit(plan, log){
  const old=today()>endDate(), early=today()<startDate(), outside=old||early;
  const stats=weeklyStats(), done=log && log.status!=="skipped";
  const paused=plan.type==="Rest";
  el("dateLabel").textContent=today().toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"});
  el("phaseLabel").textContent=outside ? (old?"Block complete":"Upcoming block") : "Week "+currentWeek()+" / 12";
  el("routeTitle").textContent=activeProgram().shortName+"   /   "+(outside ? "12 weeks" : "Day "+(dayIndex()+1));
  el("routeName").textContent=old?"Block complete":early?"Up next":done?(log.type==="Rest"?"Rest logged":"Workout logged"):plan.title;
  el("routeStats").textContent=old?"Keep your logs and start a new block.":early?plan.title+" · "+prettyDay(dateKey(startDate())):done?log.type+" · "+log.minutes+" min":paused?"No training scheduled":(plan.minutes+" min    ·    Effort "+plan.effort);
  el("goSession").textContent=old?"Start new block":early?"View plan":timerState.kind?"View timer":done?"Edit log":paused?"Log rest":"Start workout";
  el("seeWorkout").textContent=outside?"Progress":"Details";
  el("readinessCheck").hidden=el("todayWorkoutCard").hidden=outside;
  el("timerTools").hidden=paused || !!timerState.kind;
  el("minimumTodayButton").hidden=paused||done||plan.minutes<=20||plan.structured;
  el("reduceTodayButton").hidden=paused||done;
  el("skipTodayButton").hidden=!!log;
  el("swapSessionBtn").hidden=done || !!timerState.kind || currentReadiness().color==="red";
  el("todayOptions").hidden=done || !!timerState.kind;
  el("completeTodayButton").hidden=!!timerState.kind;
  el("sessionSwapPanel").hidden=true;
  el("todayOptions").open=false;
  el("weeklyMeter").innerHTML=`<div><b>Week ${currentWeek()}</b><span>${stats.uniqueDates} of ${stats.plannedSessions} training days</span><strong>${stats.cardio} min</strong></div>
    <progress aria-label="Weekly cardio minutes" value="${stats.cardio}" max="${plannedCardioMinutes(currentWeek())}"></progress>`;
  el("weeklyMeter").hidden=outside;
  el("weeklyMeter").querySelector("strong").textContent=stats.cardio+" / "+plannedCardioMinutes(currentWeek())+" min";
  el("weeklyMeter").querySelector("span").textContent=stats.uniqueDates+" of "+stats.plannedSessions+" days";
  el("weeklyMeter").querySelector("strong").setAttribute("title","Cardio minutes this week");
}
function switchTab(name){ history.replaceState(null,"","#"+name);navigate(name) }
function previewDate(date){
  const d=atNoon(date), plan=adjustedPlan(effectivePlan(d),state.readiness[date]?.color), log=plannedSessionFor(date);
  el("dayTitle").textContent=d.toLocaleDateString("en-US",{weekday:"long",month:"short",day:"numeric"});
  el("dayInfo").innerHTML=outsideBlock(d)?"<p>Outside your current training block.</p>":`<p class="eyebrow">${escapeHtml(plan.title)}</p>`+workoutDetails(plan);
  if(log)el("dayInfo").insertAdjacentHTML("afterbegin",`<p>${escapeHtml(log.type)} · ${escapeHtml(log.status)} · ${Number(log.minutes)} min</p>`);
  el("dayLog").hidden=d>today();
  el("dayLog").onclick=()=>{el("daySheet").close();switchTab("log");loadDate(date)};
  el("daySheet").showModal();
}
function loadDate(date){
  fillSessionForm(plannedSessionDraft(date),"planned");
  if(outsideBlock(atNoon(date)) && !plannedSessionFor(date))startManualSession();
}
function updateContext(form){
  const key=form.elements.date.value, extra=form.dataset.mode==="manual",type=form.elements.type.value;
  el("backToPlan").hidden=!extra&&key===dateKey(today());
  el("addExtraSession").hidden=extra;
  if(!key)return;
  el("logContextBar").innerHTML=`${sessionIcon(type,"")}<div><span>${prettyDay(key)} · ${extra?"Extra":"Planned"} session</span><strong>${escapeHtml(type)}</strong></div>`;
}
function matchesSearch(log){
  const q=el("searchHistory").value.trim().toLowerCase();
  return [log.type,log.status,log.date,log.notes,log.route,log.terrain].join(" ").toLowerCase().includes(q)
}
function guidedPhases(plan){
  if(!plan.minutes||plan.type==="Rest")return {phases:[],rounds:0};
  const warm=firstMinutes(plan.warmup,0)*60,cool=firstMinutes(plan.cooldown,0)*60;
  const phases=[];
  if(warm) phases.push({label:"Warm-up",seconds:warm});
  let rounds=1;
  if(plan.steps){
    phases.push(...plan.steps);
    rounds=plan.n||1;
  }else if(plan.type==="VO₂ Intervals"){
    const parsed=intervalPhases(plan);rounds=parsed.rounds;phases.push(...parsed.phases);
  }else{
    phases.push({label:plan.title,seconds:Math.max(60,plan.minutes*60-warm-cool)});
  }
  if(cool) phases.push({label:"Cool-down",seconds:plan.type==="VO₂ Intervals"&&!plan.originalMinutes&&!plan.adaptiveNote ? Math.max(cool,plan.minutes*60-phases.reduce((s,x)=>s+x.seconds,0)):cool});
  return {phases,rounds}
}
function reviewTimer(){
  reconcileTimer();
  const {phaseIndex:i,phases:p,remaining:r}=timerState;
  const elapsed=p.slice(0,i).reduce((s,x)=>s+x.seconds,0)+(p[i]?p[i].seconds-r:0);
  const hard=p.filter(x=>x.work||x.label==="Hard interval"),easy=p.find(x=>x.label==="Easy recovery"||x.round&&!x.work&&x.label!=="Hard interval");
  const finished=p.slice(0,i).filter(x=>x.work||x.label==="Hard interval").length;
  stopTimer(true,true);
  switchTab("log");
  const draft=plannedSessionDraft();
  draft.minutes=draft.duration=elapsed>=30?Math.round(elapsed/60):"";
  if(hard.length && easy) Object.assign(draft,{rounds:finished,hardSeconds:hard[0].seconds,recoverySeconds:easy.seconds});
  fillSessionForm(draft);
  el("sessionForm").dataset.dirty="yes";
  el("sessionEditStatus").textContent="Review elapsed time";
}
function saveWeight(date,weight){
  const row=state.checkins.findLast(x=>x.date===date);
  if(row)row.weight=weight;else state.checkins.push({date,weight});
}
function trendPoints(metric){
  const points=new Map();
  function put(d,v){if(d && d<=dateKey(today()) && Number(v)>0 && Number.isFinite(+v))points.set(d,+v)}
  if(metric==="minutes"){
    for(const l of completedSessions(state.sessions))if(l.programId===state.selectedProgram) put(l.date,(points.get(l.date)||0)+Number(l.minutes));
  }else{
    const type=metric==="vo2"?"HKQuantityTypeIdentifierVO2Max":metric==="restingHr"?"HKQuantityTypeIdentifierRestingHeartRate":"";
    for(const x of state.healthImport?.history?.[type]||[])put(x.d,x.v);
    const sample=state.healthImport?.latest?.[type];
    if(sample)put(sample.endDate?.slice(0,10),sample.value);
    for(const item of state.weeklyCheckins)put(item.date,item[metric]);
    if(metric==="weight")for(const item of state.checkins)put(item.date,item.weight);
  }
  return [...points].sort(([a],[b])=>a.localeCompare(b)).map(([d,v])=>({d,v}));
}
let metric="vo2";
function plotTrend(){
  document.querySelectorAll("[data-metric]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.metric===metric)));
  const points=trendPoints(metric).slice(-28),n=points.length,end=points.at(-1);
  const unit={weight:"lb",restingHr:"bpm",vo2:"mL/kg/min",minutes:"min"}[metric];
  if(!n){el("chart").innerHTML=`<h2>Building your baseline</h2><p>${metric==="minutes"?"Complete a session to see daily training time.":"Add your first measurement below. Your trend starts with two dates."}</p>`;return}
  const vals=points.map(p=>p.v),min=Math.min(...vals),max=Math.max(...vals);
  const delta=+(end.v-vals[0]).toFixed(2),span=atNoon(end.d)-atNoon(points[0].d);
  const coords=points.map(p=>[span?8+304*(atNoon(p.d)-atNoon(points[0].d))/span:160, max===min?54:93-(p.v-min)/(max-min)*78]);
  const path=coords.map(x=>x.join(",")).join(" ");
  const change=n>1?`${delta>0?"+":""}${delta} ${unit} since ${prettyDay(points[0].d)}`:"One measurement";
  el("chart").innerHTML=`<div class="measurement"><strong>${+end.v.toFixed(2)} <small>${unit}</small></strong><span>${change}</span></div>
    <svg viewBox="0 0 320 106" role="img" aria-label="Last ${n} recorded dates, from ${min} to ${max} ${unit}">
    <defs><linearGradient id="wash" x2="0" y2="1"><stop stop-color="#86b867" stop-opacity=".46"/><stop offset="1" stop-color="#86b867" stop-opacity="0"/></linearGradient></defs>
    <path stroke="#dee6dc" stroke-dasharray="3 4" d="M0 15H320M0 54H320M0 93H320"/>
    ${n>1?`<polygon points="8,105 ${path} 312,105" fill="url(#wash)"/><polyline points="${path}" fill="none" stroke="#205a48" stroke-width="2.4" stroke-linejoin="round"/>`:""}
    ${coords.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i===n-1?4.5:2.9}" fill="${i===n-1?"#cbe972":"white"}" stroke="#205a48" stroke-width="1.8"><title>${prettyDay(points[i].d)} · ${vals[i]} ${unit}</title></circle>`).join("")}</svg>
    <div class="range"><span>${prettyDay(points[0].d)}</span><span>${n>1?prettyDay(end.d):"Add another date to compare"}</span></div>
    <details><summary>View ${n} recorded ${n===1?"day":"days"}</summary>${points.reverse().map(p=>`<div class="detail-row"><span>${escapeHtml(p.d)}</span><strong>${p.v} ${unit}</strong></div>`).join("")}</details>`;
}
function showCoach(){
  const move=nextBestMove(), review=buildWeeklyReview(), recent=completedSessions(recentSessions(7)), previous=completedSessions(recentSessions(7,atNoon(shiftDay(dateKey(today()),-7))));
  const total=a=>a.reduce((s,l)=>s+Number(l.minutes),0);
  const message=outsideBlock()?"Choose a new start date in Settings.":effectivePlan().type==="Rest"?"Take your scheduled rest day.":move.message;
  el("liveCoach").innerHTML=`<p class="eyebrow">Next best move</p><h2>${escapeHtml(message)}</h2><p>${outsideBlock()?"Your history stays available in Log.":effectivePlan().type==="Rest"?"Check the next session in Plan.":escapeHtml(move.why)}</p>
    <div class="detail-row"><span>Last 7 days</span><strong>${total(recent)} min</strong></div><div class="detail-row"><span>Previous 7 days</span><strong>${total(previous)} min</strong></div>
    <p class="coach-tip">${escapeHtml(review.suggestionText)}</p><button id="weeklyJump" class="secondary-button">Weekly review →</button>`;
  el("weeklyJump").onclick=()=>{switchTab("progress");el("weeklySummaryCard").scrollIntoView()};
}
function validateBackup(input){
  if(!input || !Array.isArray(input.sessions) || !input.meta || !input.programStarts || !Object.hasOwn(PROGRAMS,input.selectedProgram))throw Error();
  const dateOK=d=>/^\d{4}-\d\d-\d\d$/.test(d)&&dateKey(atNoon(d))===d;
  for(const key of Object.values(input.programStarts))if(!dateOK(key))throw Error();
  for(const k of ["sessions","weeklyCheckins","checkins"])for(const row of input[k]||[])if(!dateOK(row.date))throw Error();
  for(const k of ["meta","programStarts","readiness","weeklyNotes","adaptive"])if(input[k] && (Array.isArray(input[k])||typeof input[k]!=="object"))throw Error();
  if(input.setup?.days&&!Array.isArray(input.setup.days))throw Error();
  JSON.stringify(input,(k,v)=>{
    if(["__proto__","constructor","prototype"].includes(k)|| (typeof v==="string" && /<\s*\/?\s*[a-z!][^>]*>/i.test(v)))throw Error();
    return v;
  });
  if(input.healthImport){
    const imp=input.healthImport;
    if(imp.latestWorkout && typeof imp.latestWorkout.type!=="string")throw Error();
    for(const series of Object.values(imp.history||{}))if(!Array.isArray(series)||series.some(x=>!dateOK(x.d)||!Number.isFinite(+x.v)))throw Error();
  }
  for(const name of ["rucks","checkins","weeklyCheckins"])if(input[name]&&!Array.isArray(input[name]))throw Error();
  const restored=migrate(input);
  restored.meta.timer=null;
  return restored;
}
let refreshApp;
// Read only Apple Health opening tags in bounded chunks. Raw XML stays on the device.
async function readAppleExport(file,progress){
  const wanted=new Set(["HKQuantityTypeIdentifierVO2Max","HKQuantityTypeIdentifierRestingHeartRate","HKQuantityTypeIdentifierHeartRate","HKQuantityTypeIdentifierWalkingHeartRateAverage","HKQuantityTypeIdentifierStepCount","HKQuantityTypeIdentifierActiveEnergyBurned","HKQuantityTypeIdentifierAppleExerciseTime","HKCategoryTypeIdentifierSleepAnalysis"]);
  const latest={}, counts={}, daily={}, history={}, size=512*1024;
  const decoder=new TextDecoder();
  let rest="", root=false, finished=false, latestWorkout=null, workoutCount=0;
  for(let start=0;start<file.size;start+=size){
    const text=rest+decoder.decode(await file.slice(start,start+size).arrayBuffer(),{stream:start+size<file.size});
    const i=text.lastIndexOf(">");
    rest=text.slice(i+1);
    if(rest.length>size*2)throw Error();
    const part=text.slice(0,i+1);
    root||=/<HealthData(?:\s|>)/.test(part);
    finished||=/<\/HealthData\s*>/.test(part);
    for(const m of part.matchAll(/<(Record|Workout)\s+([^<>]*)>/g)){
      const attrs=Object.create(null);
      for(const attr of m[2].matchAll(/\b(type|endDate|startDate|value|unit|workoutActivityType|duration|durationUnit)\s*=\s*(["'])(.*?)\2/g))attrs[attr[1]]=attr[3];
      const {type,value,unit}=attrs,endDate=attrs.endDate||attrs.startDate||"";
      if(m[1]==="Workout"){
        workoutCount++;
        if(!latestWorkout||endDate>latestWorkout.endDate)latestWorkout={type:attrs.workoutActivityType||"Workout",duration:attrs.duration||"",unit:attrs.durationUnit||"min",endDate};
      }else if(wanted.has(type)){
        counts[type]=(counts[type]||0)+1;
        if(!latest[type]||endDate>latest[type].endDate)latest[type]={value,unit,endDate};
        if(/Identifier(VO2Max|RestingHeartRate)$/.test(type)&&Number(value)>0&&/^\d{4}-\d\d-\d\d/.test(endDate)){
          const day=endDate.slice(0,10);
          daily[type]??={};
          if(!daily[type][day]||endDate>daily[type][day].stamp)daily[type][day]={d:day,v:+value,stamp:endDate};
        }
      }
    }
    progress(Math.min(100,Math.round((start+size)*100/file.size)));
  }
  if(!root || !finished || (!workoutCount && !Object.keys(counts).length))throw Error();
  for(const [k,v] of Object.entries(daily))history[k]=Object.values(v).sort((a,b)=>a.d.localeCompare(b.d)).slice(-365).map(({d,v})=>({d,v}));
  return {fileName:file.name,importedAt:new Date().toISOString(),counts,latest,workoutCount,latestWorkout,history};
}

function programFacts(p){
  const volumes=p.weeks.map(w=>w.days.reduce((n,d)=>n+d.minutes,0));
  const count=p.weeks[0].days.filter(d=>d.type!=="Rest").length;
  const min=Math.min(...volumes),max=Math.max(...volumes);
  return `${count} days/week · ${min}–${max} min/week`;
}
function badgeInfo(week){
  const p=activeProgram();
  return p.id==="vo2-rebuild"?BADGE_META[week-1]:[week===12?"flag":week%4===0?"moon":BADGE_META[week-1][0],p.weeks[week-1].victory];
}
function focusStats(week){
  const p=activeProgram();
  const kinds={
    "5k-builder":[[runType,"Benchmark"],"Run / walk"],
    "strength-base":[["Strength A","Strength B"],"Strength"],
    "ruck-builder":[[hikeType],"Trail"],
    "health-longevity":[["Zone 2 Walk","Recovery Walk"],"Walking"],
    "conditioning":[[conditioningType],"Intervals"],
    "maintenance":[["Strength A","Strength B"],"Strength"]
  }[p.id];
  if(!kinds)return null;
  const matches=d=>kinds[0].includes(d.type);
  const days=p.weeks[week-1].days.filter(matches);
  const logs=completedSessions(sessionsForWeek(week)).filter(matches);
  return {label:kinds[1],goal:days.length,count:new Set(logs.map(x=>x.date)).size,
    minutes:logs.reduce((t,d)=>t+d.minutes,0),logs};
}
function programReview(week,stats,flags,rising){
  const p=activeProgram(),targetWeek=week+1,focus=focusStats(week);
  const enough=stats.uniqueDates>=Math.min(3,stats.plannedSessions);
  const easy=week%4===3;
  const next=p.weeks[week];
  const hardFinish=stats.logs.some(l=>l.effort>=9||/^(No|Stopped)/.test(l.controlledFinish||""));
  let suggestion=null;
  let suggestionText=p.weeks[week-1].victory;
  if(outsideBlock()||!next)suggestionText="Review your training history before choosing your next block.";
  else if(flags||currentReadiness().color==="red")suggestionText="Pause progression. Rest if symptoms persist and seek advice before resuming.";
  else if(!enough)suggestionText="Log three training days to review next week. "+p.minimum;
  else if(hardFinish||rising||currentReadiness().color==="yellow"){
    const preferred=next.days.findIndex(d=>d.type===p.iconType);
    const day=preferred>=0?preferred:next.days.findIndex(d=>d.type!=="Rest");
    const base=next.days[day];
    if(base){
      const lighter=lighten(base);
      suggestion={targetWeek,day,type:base.type,variable:"lighter",amount:0,label:"Lighter "+base.title.toLowerCase(),reason:"High effort, increased load or reduced readiness."};
      suggestionText=`Try a lighter ${base.title.toLowerCase()} on day ${day+1} of week ${targetWeek} (${lighter.minutes} min). Leave the other sessions unchanged.`;
    }
  }else if(easy&&p.id!=="ruck-builder")suggestionText="Keep the lighter week as planned. Use the extra time for recovery.";
  else if(focus.count<focus.goal)suggestionText=p.minimum;
  else suggestionText=next.victory;
  return {id:p.id+"-week-"+week,sourceWeek:week,targetWeek,enough,phaseReview:week%4===0,
    what:`${stats.uniqueDates} training days. ${focus.label} days completed this week, ${focus.count} of ${focus.goal}.`,
    meaning:flags?"Pain or breathing concerns take priority.":`${focus.minutes} minutes of ${focus.label.toLowerCase()} work this week. ${p.weeks[week-1].victory}`,
    suggestion,suggestionText,details:"This review compares your training days with the active schedule. High effort, recent load and readiness can prompt a lighter session. Applying a suggestion changes only one session next week."};
}
function renderFocus(){
  const focus=focusStats(currentWeek()), box=el("programProgress");
  box.hidden=!focus;
  if(!focus)return;
  const p=activeProgram(),logs=focus.logs;
  const total=k=>logs.reduce((t,l)=>t+(+l[k]||0),0);
  const peak=k=>Math.max(0,...logs.map(l=>+l[k]||0));
  const miles=total("distance");
  const sets=logs.reduce((n,l)=>n+Object.entries(l).filter(([k])=>/^sets\d+$/.test(k)).reduce((t,[,x])=>t+(+x||0),0),0);
  const extra={
    "5k-builder":["Distance",miles?miles.toFixed(2)+" mi":"—"],
    "strength-base":["Sets logged",sets||"—"],
    "ruck-builder":["Pack weight",peak("packWeight")?peak("packWeight")+" lb":logs.length?"No load logged":"—"],
    "health-longevity":["Strength days",new Set(weeklyStats().logs.filter(l=>l.type.startsWith("Strength")).map(l=>l.date)).size+" / 2"],
    "conditioning":["Rounds logged",total("rounds")||"—"],
    "maintenance":["Cardio time",weeklyStats().cardio+" min"]
  }[p.id];
  box.innerHTML=`<p class="eyebrow">${p.shortName} · Week ${currentWeek()}</p><h2>${focus.label} progress</h2>
    <div class="focus-facts">${[["Days",focus.count+" / "+focus.goal],["Minutes",focus.minutes],extra].map(([label,value])=>`<div><span>${label}</span><b>${value}</b></div>`).join("")}</div>`;
}
function drawLibrary(selected,week=1){
  const box=el("programBook"),p=PROGRAMS[selected];
  box.dataset.selected=selected;
  if(!p){
    el("bookTitle").textContent="Explore programs";
    el("bookContent").innerHTML=`<p class="bookHelp">Preview a 12-week plan before you switch. Your previous logs stay saved.</p><div class="shelves">`+
      Object.values(PROGRAMS).map(x=>`<button class="bookEntry" data-preview="${x.id}">${sessionIcon(x.iconType)}
        <span><b>${x.shortName}</b><small>${programFacts(x)}</small></span><em class="${state.selectedProgram===x.id?"activeTag":""}">${state.selectedProgram===x.id?"Active":"›"}</em></button>`).join("")+"</div>";
  }else{
    const active=p.id===state.selectedProgram,started=state.programStarts[p.id],w=p.weeks[week-1];
    el("bookTitle").textContent=p.shortName;
    el("bookContent").innerHTML=`<button class="catalogBack" data-overview>← All programs</button>
      <div class="program-banner"><p>${programFacts(p)}</p><h3>${p.summary}</h3></div>
      <p class="bookHelp"><strong>Equipment</strong> · ${p.equipment}</p>
      <div class="bookWeek"><label for="previewWeek">Preview week</label><select id="previewWeek">${p.weeks.map((x,i)=>`<option value="${i+1}" ${i+1===week?"selected":""}>${i+1} · ${p.phases[x.phase-1]}</option>`).join("")}</select></div>
      <div class="previewDays">${w.days.map((day,i)=>`<details><summary><small>Day ${i+1}</small><b>${day.title}</b><span>${day.minutes?day.minutes+"m":"Off"}</span></summary>${workoutDetails({...day,weekData:w})}</details>`).join("")}</div>
      <p class="bookHelp">${started?"Block started "+prettyDay(started)+". Switching back keeps the original calendar.":"Start today or edit the date in Settings."}</p>
      <button id="chooseProgram" class="primary-button">${active?"View active plan":started?"Return to program":"Start program"}</button>`;
    el("previewWeek").onchange=e=>drawLibrary(selected,+e.target.value);
  }
  box.scrollTop=0;
}
function bindLibrary(){
  const book=el("programBook");
  el("openLibrary").onclick=()=>{drawLibrary("");book.showModal()};
  el("closeLibrary").onclick=()=>book.close();
  book.addEventListener("click",e=>{
    const preview=e.target.closest("[data-preview]");
    if(preview)drawLibrary(preview.dataset.preview);
    if(e.target.closest("[data-overview]"))drawLibrary("");
    if(e.target.closest("#chooseProgram")){
      const key=book.dataset.selected;
      book.close();
      if(key!==state.selectedProgram){
        el("programSelector").value=key;
        el("programSelector").dispatchEvent(new Event("change"));
      }
      if(key===state.selectedProgram)switchTab("plan");
    }
  });
}

function bindFeatures(){
  bindLibrary();
  document.querySelector(".brand").onclick=e=>{e.preventDefault();switchTab("today")};
  el("newBlock").onclick=newBlock;
  el("cancelProfile").onclick=()=>el("onboarding").hidden=true;
  el("goSession").onclick=()=>{
    if(today()>endDate())return newBlock();
    if(today()<startDate())return switchTab("plan");
    if(timerState.kind)return openFieldBrief();
    const log=plannedSessionFor();
    if(log && log.status!=="skipped")return el("logTodayButton").click();
    if(adjustedPlan(effectivePlan(),currentReadiness().color).type==="Rest")return el("completeTodayButton").click();
    openSessionCountdown(()=>startTimer("guided"));
  };
  el("seeWorkout").onclick=()=>outsideBlock()?switchTab("progress"):el("todayWorkoutCard").scrollIntoView();
  el("dayClose").onclick=()=>el("daySheet").close();
  el("sessionForm").addEventListener("input",()=>el("sessionForm").dataset.dirty="yes");
  el("backToPlan").onclick=()=>loadPlannedLogForm(true);
  el("searchHistory").oninput=renderLog;
  el("weeklyCheckinForm").elements.date.max=dateKey(today());
  el("weeklyCheckinForm").elements.date.addEventListener("change",()=>{
    const f=el("weeklyCheckinForm"), key=f.elements.date.value;
    const entry=state.weeklyCheckins.find(x=>x.date===key&&x.programId===state.selectedProgram);
    f.reset();f.elements.date.value=key;
    for(const [k,v] of Object.entries(entry||{}))setFormValue(f,k,v);
    syncDateControl(f.elements.date);
  });
  document.querySelectorAll("[data-metric]").forEach(btn=>btn.onclick=()=>{metric=btn.dataset.metric;plotTrend()});
  const checkDate=()=>{
    if(state.meta.lastOpenedDate!==dateKey(today()) && !document.hidden && !timerState.kind && !el("sessionForm").dataset.dirty) refreshApp();
  };
  document.addEventListener("visibilitychange",checkDate);
  setInterval(checkDate,60000);
}

function bootstrapApp() {
  refreshApp=renderAll;
  bindFeatures();
const bottomNav = document.querySelector("#bottomNav");
if (!bottomNav) {
  console.error("TrainFor could not start: bottom navigation is missing.");
  return;
}
document.querySelectorAll(".reward-overlay").forEach(overlay => {
  overlay.hidden = true;
  overlay.classList.remove("visible");
});
const settingsDialog = document.querySelector("#settingsDialog");
if (settingsDialog?.open) settingsDialog.close();
function fallbackNavigate(target) {
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.dataset.view === target));
  document.querySelectorAll(".bottom-nav a").forEach(link => link.classList.toggle("active", link.dataset.target === target));
  updateNavActiveIndicator(target, true);
  window.scrollTo({ top: 0, behavior: "auto" });
}

let lastScrollY = window.scrollY;
let scrollFrame = null;
let navExpandLockUntil = 0;

function setNavCompact(compact) {
  bottomNav.classList.remove("compact");
  updateNavActiveIndicator();
}

function expandNavForInteraction() {
  navExpandLockUntil = Date.now() + 900;
  setNavCompact(false);
}

function updateNavForScroll() {
  scrollFrame = null;
  const currentY = Math.max(0, window.scrollY);
  const delta = currentY - lastScrollY;
  const nearTop = currentY <= 40;

  if (nearTop || delta < -4) {
    setNavCompact(false);
  } else if (currentY > 80 && delta > 4 && Date.now() > navExpandLockUntil) {
    setNavCompact(true);
  }
  lastScrollY = currentY;
  updateMiniWorkout();
}

updateMiniWorkout = function updateMiniWorkoutView() {
  const mini = document.querySelector("#miniWorkout");
  const card = document.querySelector("#todayWorkoutCard");
  if (!mini || !card) return;
  const todayView = document.querySelector('[data-view="today"]').classList.contains("active");
  const workoutPassed = card.getBoundingClientRect().bottom < 120;
  mini.classList.toggle("visible", todayView && workoutPassed && window.scrollY > 100);
};

window.addEventListener("scroll", () => {
  if (scrollFrame == null) scrollFrame = requestAnimationFrame(updateNavForScroll);
}, { passive: true });
setTopbarHeight();
setupNavSlider();
setupMainSwipe();
bottomNav.addEventListener("pointerdown", expandNavForInteraction);
bottomNav.addEventListener("focusin", expandNavForInteraction);
bottomNav.addEventListener("keydown", expandNavForInteraction);
window.addEventListener("resize", () => { updateNavActiveIndicator(); setTopbarHeight(); }, { passive: true });
window.addEventListener("orientationchange", () => { updateNavActiveIndicator(); setTopbarHeight(); }, { passive: true });

document.querySelector("#onboardingForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const days = [...event.currentTarget.querySelectorAll('input[name="days"]:checked')].map(input => Number(input.value));
  if(data.startDate!==dateKey(startDate()) && !beginBlock(data.startDate)) return;
  state.setup = {
    ...profile(), heightIn: Number(data.heightIn)||null, weight: Number(data.weight)||null,
    goalWeight: Number(data.goalWeight) || null, goalComposition: data.goalComposition,
    gymAccess: data.gymAccess, hikingGoal: data.hikingGoal, injuries: data.injuries || "None",
    startDate: data.startDate, days, completed: true
  };
  state.programStarts[state.selectedProgram] = data.startDate;
  const body = latest(state.checkins);
  if (data.weight && Number(body?.weight)!==Number(data.weight)) saveWeight(dateKey(today()), Number(data.weight));
  document.querySelector("#onboarding").hidden = true;
  savedLocally("Training block ready ✓");
  renderAll();
});
document.querySelectorAll(".date-control input[type='date']").forEach(input => {
  input.addEventListener("change", () => syncDateControl(input));
  input.addEventListener("input", () => syncDateControl(input));
});
syncDateControls();

document.querySelectorAll("[data-readiness]").forEach(button => button.addEventListener("click", () => {
  if (timerState.kind && button.dataset.readiness !== currentReadiness().color) {
    if (button.dataset.readiness !== "red" && !confirm("Close the current timer and change readiness?")) return;
    stopTimer(true,true);
  }
  state.readiness[dateKey(activeDate())] = { color: button.dataset.readiness, note: document.querySelector("#readinessNote").value.trim() };
  savedLocally();
  renderToday();
}));
document.querySelector("#readinessNote")?.addEventListener("change", event => {
  const current = currentReadiness();
  state.readiness[dateKey(activeDate())] = { color: current.color, note: event.target.value.trim() };
  savedLocally();
});
let noteSaveTimer = null;
document.querySelector("#workoutNotes")?.addEventListener("input", event => {
  saveTodayNotes(event.target.value);
  clearTimeout(noteSaveTimer);
  noteSaveTimer = setTimeout(() => savedLocally(), 700);
});
document.querySelector("#workoutNotes")?.addEventListener("change", event => {
  clearTimeout(noteSaveTimer);
  saveTodayNotes(event.target.value.trim());
  savedLocally();
});
document.querySelector("#completeTodayButton")?.addEventListener("click", () => {
  const earnedBefore = earnedBadgeWeeks();
  upsertTodaySession("completed");
  savedLocally("Session complete ✓");
  renderToday();
  renderProgress();
  pulseRing("#readinessRing");
  if (!showNewBadge(earnedBefore)) showReward();
});
document.querySelector("#reduceTodayButton")?.addEventListener("click", () => {
  document.querySelector('[data-readiness="yellow"]').click();
  savedLocally("Yellow version ready ✓");
  renderToday();
});
document.querySelector("#minimumTodayButton")?.addEventListener("click", () => {
  upsertTodaySession("reduced", { minutes: 20, effort: 3, noteSuffix: "Minimum version: 20 minutes completed." });
  savedLocally("Minimum version logged ✓");
  renderToday();
  renderProgress();
});
document.querySelector("#skipTodayButton")?.addEventListener("click", () => {
  upsertTodaySession("skipped");
  savedLocally("Protected the streak ✓");
  renderToday();
  renderProgress();
});

// Session type swap
document.querySelector("#swapSessionBtn")?.addEventListener("click", () => {
  // Ensure meta exists
  if (timerState.kind) return;
  if (!state.meta.todaySwap) state.meta.todaySwap = {};
  const panel = document.querySelector("#sessionSwapPanel");
  if (!panel) return;
  // Close the options details
  document.querySelector("#todayOptions")?.removeAttribute("open");
  // Populate chips
  const weeks=activeProgram().weeks;
  const choices=weeks[0].days[0].structured?[weeks[currentWeek()-1]]:weeks;
  const allTypes = SESSION_TYPES.filter(t=>t!=="Rest" && (choices.some(w=>w.days.some(d=>d.type===t))||["Zone 2 Walk","Recovery Walk","Mobility"].includes(t)));
  const currentSwap = activeTodaySwap();
  document.querySelector("#sessionTypeChips").innerHTML = allTypes.map(type =>
    `<button class="session-type-chip${currentSwap === type ? " selected" : ""}" data-type="${type}">${type}</button>`
  ).join("");
  panel.hidden = false;
});
document.querySelector("#swapCancelBtn")?.addEventListener("click", () => {
  document.querySelector("#sessionSwapPanel").hidden = true;
});
document.querySelector("#sessionTypeChips")?.addEventListener("click", e => {
  const chip = e.target.closest(".session-type-chip");
  if (!chip) return;
  if (timerState.kind) return;
  if (!state.meta.todaySwap) state.meta.todaySwap = {};
  state.meta.todaySwap[swapKey(dateKey(today()))] = chip.dataset.type;
  saveState();
  document.querySelector("#sessionSwapPanel").hidden = true;
  renderToday();
});
// Reset swap badge handler — delegated since it's injected dynamically
document.querySelector("#todayWorkoutCard")?.addEventListener("click", e => {
  if (!e.target.closest("#resetSwapBtn")||timerState.kind) return;
  if (state.meta.todaySwap) delete state.meta.todaySwap[swapKey(dateKey(today()))];
  saveState();
  renderToday();
});
document.querySelectorAll(".timer-kind-btn").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".timer-kind-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}));
document.querySelector("#timerStartBtn")?.addEventListener("click", () => {
  const active = document.querySelector(".timer-kind-btn.active");
  if (active) openSessionCountdown(() => startTimer(active.dataset.timerKind));
});
// Week strip — tap a past day to open its log entry
document.querySelector("#weekStrip")?.addEventListener("click", e => {
  const btn = e.target.closest(".week-day");
  if (!btn || btn.disabled) return;
  const key = btn.dataset.date;
  previewDate(key);
});

document.querySelector("#fieldBriefBack")?.addEventListener("click", closeFieldBrief);
document.querySelector("#fieldBriefPause")?.addEventListener("click", () => {
  if (timerState.running) {
    reconcileTimer();
    clearInterval(timerState.intervalId);
    timerState.intervalId = null;
    timerState.running = false;
    timerState.deadline = null;
    persistTimer();
  } else if (timerState.phases[timerState.phaseIndex]) {
    timerState.running = true;
    timerState.deadline = Date.now() + timerState.remaining * 1000;
    persistTimer();
    timerState.intervalId = setInterval(tickTimer, 1000);
  }
  renderTimer();
});
document.querySelector("#fieldBriefDone")?.addEventListener("click", () => {
  reviewTimer();
});
document.querySelector("#timerPause")?.addEventListener("click", () => {
  if (timerState.running) {
    reconcileTimer();
    clearInterval(timerState.intervalId);
    timerState.intervalId = null;
    timerState.running = false;
    timerState.deadline = null;
  } else if (timerState.remaining > 0) {
    timerState.running = true;
    timerState.deadline = Date.now() + timerState.remaining * 1000;
    timerState.intervalId = setInterval(tickTimer, 1000);
  }
  persistTimer();
  renderTimer();
});
document.querySelector("#timerReset")?.addEventListener("click", resetTimer);
document.querySelector("#timerStop")?.addEventListener("click", () => {stopTimer(true,true);renderToday()});
document.querySelector("#timerFinish")?.addEventListener("click", () => {
  reviewTimer();
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && timerState.running) {
    reconcileTimer();
    renderTimer();
  }
});
document.querySelector("#miniWorkout")?.addEventListener("click", () => {
  expandNavForInteraction();
  document.querySelector("#todayWorkoutCard").scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
});
document.querySelector("#rewardClose")?.addEventListener("click", closeReward);
document.querySelector("#rewardDone")?.addEventListener("click", closeReward);
document.querySelector("#rewardOverlay")?.addEventListener("click", event => {
  if (event.target === event.currentTarget) closeReward();
});
document.querySelector("#badgeGrid")?.addEventListener("click", event => {
  const badge = event.target.closest("[data-badge-week]");
  if (badge) showBadgeDetails(Number(badge.dataset.badgeWeek));
});
document.querySelector("#badgeDetailClose")?.addEventListener("click", closeBadgeDetails);
document.querySelector("#badgeDetailDone")?.addEventListener("click", closeBadgeDetails);
document.querySelector("#badgeDetailOverlay")?.addEventListener("click", event => {
  if (event.target === event.currentTarget) closeBadgeDetails();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !document.querySelector("#rewardOverlay").hidden) closeReward();
  if (event.key === "Escape" && !document.querySelector("#badgeDetailOverlay").hidden) closeBadgeDetails();
});
document.querySelector("#logTodayButton")?.addEventListener("click", () => {
  navigate("log"); history.replaceState(null, "", "#log");
  const draft = plannedSessionDraft();
  draft.notes = document.querySelector("#workoutNotes").value || draft.notes;
  fillSessionForm(draft, "planned");
});
document.querySelector("#addExtraSession")?.addEventListener("click", startManualSession);
document.querySelector("#sessionHistory")?.addEventListener("click", event => {
  const button = event.target.closest("button[data-action][data-session-id]");
  if (!button) return;
  if (button.dataset.action === "edit-session") editSessionFromHistory(button.dataset.sessionId);
  if (button.dataset.action === "delete-session") deleteSessionFromHistory(button.dataset.sessionId);
});
document.querySelector("#sessionForm")?.elements.date?.addEventListener("change", event => {
  const form = document.querySelector("#sessionForm");
  if (form?.dataset.mode === "planned" && event.target.value) loadDate(event.target.value);
});
document.querySelector("#sessionType")?.addEventListener("change", event => {
  // Update dynamic fields only — never reset the form when the user picks a different type
  document.querySelector("#dynamicLogFields").innerHTML = dynamicFields(event.target.value);
  const form = document.querySelector("#sessionForm");
  const ctxBar = document.querySelector("#logContextBar");
  if (ctxBar && form) {
    const isManual = form.dataset.mode === "manual";
    ctxBar.innerHTML = `${sessionIcon(event.target.value, "")}<div><span>Week ${currentWeek()} · ${isManual ? "Extra session" : "Planned session"}</span><strong>${event.target.value}</strong></div>`;
  }
});
document.querySelector("#sessionForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const earnedBefore = earnedBadgeWeeks();
  const data = collectSessionForm(event.currentTarget);
  if (outsideBlock(atNoon(data.date)) && data.source==="planned" && !plannedSessionFor(data.date)) data.source="manual", data.id=manualSessionId(data.date,data.type);
  const session = upsertSession(data);
  upsertRuckForSession(session);
  if (session.source === "planned") {
    state.meta.todayNotes[swapKey(session.date)] = session.notes;
    state.meta.todaySwap ??= {};
    state.meta.todaySwap[swapKey(session.date)]=session.type===session.plannedType?"":session.type;
  }
  event.currentTarget.reset();
  populateSessionTypes();
  loadPlannedLogForm(true);
  savedLocally(session.source === "planned" ? "Session updated ✓" : "Session saved locally ✓");
  renderLog(); renderProgress(); renderToday();
  showNewBadge(earnedBefore);
});
document.querySelector("#weeklyCheckinForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  ["vo2","restingHr","weight","longestDistance","routeAvgHr","energy","sleep","confidence"].forEach(key => data[key] = Number(data[key]) || 0);
  data.programId = state.selectedProgram;
  const existing = state.weeklyCheckins.findIndex(item => item.date === data.date && item.programId === state.selectedProgram);
  if (existing >= 0) state.weeklyCheckins[existing] = {...state.weeklyCheckins[existing],...Object.fromEntries(Object.entries(data).filter(([,v])=>!!v))}; else state.weeklyCheckins.push(data);
  if (data.weight) saveWeight(data.date,data.weight);
  savedLocally("Weekly check-in saved ✓");
  renderProgress(); renderToday();
});
let weeklyNoteSaveTimer = null;
document.querySelector("#weeklyNoteText")?.addEventListener("input", event => {
  weeklyNotesBucket()[currentWeek()] = event.target.value;
  saveState();
  document.querySelector("#weeklyNoteStatus").textContent = "Saving note...";
  clearTimeout(weeklyNoteSaveTimer);
  weeklyNoteSaveTimer = setTimeout(() => {
    savedLocally("Weekly note saved ✓");
    document.querySelector("#weeklyNoteStatus").textContent = "Weekly note saved ✓";
  }, 700);
});
document.querySelector("#weeklyNoteText")?.addEventListener("change", event => {
  clearTimeout(weeklyNoteSaveTimer);
  weeklyNotesBucket()[currentWeek()] = event.target.value.trim();
  savedLocally("Weekly note saved ✓");
  renderProgress();
});
document.querySelector("#applyWeeklySuggestion")?.addEventListener("click", () => {
  const review = buildWeeklyReview();
  if (!review.suggestion) return;
  adaptiveProgramBucket("adjustments")[review.targetWeek] = {
    ...review.suggestion,
    sourceReview: review.id,
    appliedAt: new Date().toISOString()
  };
  adaptiveProgramBucket("decisions")[review.id] = "applied";
  savedLocally("Weekly adjustment applied ✓");
  renderProgress();
  renderPlan(Number(document.querySelector("#phaseTabs .active")?.dataset.phase || 1));
  renderToday();
});
document.querySelector("#keepWeeklyPlan")?.addEventListener("click", () => {
  const review = buildWeeklyReview();
  adaptiveProgramBucket("decisions")[review.id] = "kept";
  savedLocally("Baseline plan kept ✓");
  renderWeeklySummary();
});
bottomNav.addEventListener("click", event => {
  const link = event.target.closest("a[data-target]");
  if (!link || !bottomNav.contains(link)) return;
  event.preventDefault();
  expandNavForInteraction();
  history.replaceState(null, "", link.hash);
  try {
    navigate(link.dataset.target);
  } catch (error) {
    console.error("TrainFor tab render failed; using basic navigation.", error);
    fallbackNavigate(link.dataset.target);
  }
});
document.querySelectorAll("#phaseTabs button").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll("#phaseTabs button").forEach(item => item.classList.toggle("active", item === button));
  renderPlan(Number(button.dataset.phase));
}));
function changeProgram(value) {
  if (!PROGRAMS[value]) return;
  if (state.selectedProgram===value) return;
  if ((timerState.kind||el("sessionForm").dataset.dirty) && !confirm("Switch programs? This closes the current timer and discards unsaved session edits. Your saved logs stay.")){
    renderProgramSelectors();
    return;
  }
  el("searchHistory").value="";
  stopTimer(true,true);
  state.selectedProgram = value;
  state.programStarts[value] ??= dateKey(today());
  savedLocally(); renderAll();
}
document.querySelector("#programSelector")?.addEventListener("change", event => changeProgram(event.target.value));
document.querySelector("#settingsProgramSelector")?.addEventListener("change", event => changeProgram(event.target.value));

const dialog = document.querySelector("#settingsDialog");
document.querySelector("#settingsButton")?.addEventListener("click", () => {
  renderSavedState();
  dialog?.showModal();
});
document.querySelector("#closeSettings")?.addEventListener("click", () => dialog?.close());
document.querySelector("#editProfile")?.addEventListener("click", () => { dialog?.close(); showOnboarding(); });
document.querySelector("#exportData")?.addEventListener("click", () => {
  state.meta.lastBackupAt = new Date().toISOString();
  state.meta.lastBackupSessionCount = state.sessions.length;
  state.meta.lastSavedAt = state.meta.lastBackupAt;
  saveState();
  renderSavedState();
  const blob = new Blob([writeBlocked ? localStorage.getItem(STORAGE_KEY) : JSON.stringify({ version: 5, exportedAt: state.meta.lastBackupAt, state }, null, 2)], { type: "application/json" });
  downloadBlob(blob, `trainfor-backup-${dateKey(today())}.json`);
  toast("Private backup exported ✓");
});
document.querySelector("#exportCsv")?.addEventListener("click", () => {
  const blob = new Blob([sessionsCsv()], { type: "text/csv;charset=utf-8" });
  downloadBlob(blob, `trainfor-sessions-${dateKey(today())}.csv`);
  toast("Sessions CSV exported ✓");
});
document.querySelector("#importData")?.addEventListener("change", async event => {
  try {
    const parsed = JSON.parse(await event.target.files[0].text());
    const candidate = validateBackup(parsed.state);
    if(!confirm("Restore "+candidate.sessions.length+" sessions? This replaces the current data on this device. Export your current backup first.")) return;
    if(writeBlocked) throw Error();
    localStorage.setItem(STORAGE_KEY,JSON.stringify(candidate));
    clearInterval(timerState.intervalId);
    Object.assign(timerState,{intervalId:null,kind:null,running:false,phases:[],deadline:null});
    document.querySelector("#timerPanel").hidden=true;
    state=candidate; savedLocally("Backup restored ✓"); renderAll(); dialog.close();
  } catch { toast("Backup file is not valid"); }
  event.target.value = "";
});
document.querySelector("#healthImport")?.addEventListener("change", async event => {
  const file = event.target.files[0]; if (!file) return;
  try {
    event.target.disabled=true;
    const original=state.healthImport;
    const summary=await readAppleExport(file,p=>el("healthImportSummary").textContent="Reading Apple Health · "+p+"%");
    if(original!==state.healthImport)return;
    state.healthImport=summary;
    savedLocally("Apple Health imported ✓"); renderHealthSummary(); renderProgress(); renderToday();
  } catch { el("healthImportSummary").textContent="Choose the extracted Apple Health export.xml file. Previous import kept."; } finally {event.target.disabled=false;}
  event.target.value = "";
});
document.querySelector("#resetData")?.addEventListener("click", () => {
  if (!confirm("Reset all local TrainFor data on this device?")) return;
  stopTimer(true,true); state = initialState(); writeBlocked=false; saveState(); dialog.close(); renderAll();
});

function populateSessionTypes() {
  const select = document.querySelector("#sessionType");
  const previous = select.value;
  select.innerHTML = SESSION_TYPES.map(type => `<option>${type}</option>`).join("");
  select.value = SESSION_TYPES.includes(previous) ? previous : planFor().type;
  document.querySelector("#dynamicLogFields").innerHTML = dynamicFields(select.value);
}
function renderHealthSummary() {
  const health = state.healthImport;
  const el = document.querySelector("#healthImportSummary");
  if (!health) { el.textContent = "No Apple Health file imported yet."; return; }
  const count = Object.values(health.counts || {}).reduce((a, b) => a + b, 0);
  const latestMetric = type => health.latest?.[type];
  const metricText = type => {
    const item = latestMetric(type);
    if (!item) return "—";
    const date = item.endDate ? atNoon(item.endDate.slice(0,10)).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "date unknown";
    return `${item.value || "—"}${item.unit ? ` ${item.unit}` : ""} · ${date}`;
  };
  const workout = health.latestWorkout;
  el.innerHTML = [
    ["File", health.fileName],
    ["Relevant records", count.toLocaleString()],
    ["Workout records", Number(health.workoutCount || 0).toLocaleString()],
    ["VO₂ max", metricText("HKQuantityTypeIdentifierVO2Max")],
    ["Resting HR", metricText("HKQuantityTypeIdentifierRestingHeartRate")],
    ["Heart rate records", Number(health.counts?.HKQuantityTypeIdentifierHeartRate || 0).toLocaleString()],
    ["Walking HR avg", metricText("HKQuantityTypeIdentifierWalkingHeartRateAverage")],
    ["Exercise minutes", metricText("HKQuantityTypeIdentifierAppleExerciseTime")],
    ["Latest workout", workout ? `${workout.type.replace("HKWorkoutActivityType", "")} · ${workout.duration || "—"} ${workout.unit || "min"}` : "—"]
  ].map(([label, value]) => `<div class="detail-row"><span>${label}</span><strong>${escapeHtml(value)}</strong></div>`).join("");
}
function renderAll() {
  const activePhase=activeProgram().weeks[currentWeek()-1].phase;
  document.querySelectorAll("#phaseTabs button").forEach(b=>b.classList.toggle("active",+b.dataset.phase===activePhase));
  document.querySelector("#sessionForm").dataset.mode="";
  document.querySelector(".plan-heading h1").textContent=activeProgram().name;
  document.querySelector("#weeklyCheckinForm").reset();
  renderProgramSelectors(); populateSessionTypes(); renderToday(); renderPlan(activePhase); renderLog(); renderProgress(); renderCoach(); renderHealthSummary();
  restoreTimer();
  renderSavedState();
  const todayKey = dateKey(today());
  const sameDay = state.meta.lastOpenedDate === todayKey;
  const remembered = ["today","plan","log","progress","coach"].includes(state.meta.lastTab) ? state.meta.lastTab : "today";
  const target = sameDay ? remembered : "today";
  history.replaceState(null, "", `#${target}`);
  navigate(target);
  document.querySelector("#onboarding").hidden=true;
}

let waitingWorker = null;
let serviceWorkerRegistration = null;
function showUpdateBanner(worker) {
  waitingWorker = worker;
  const banner = document.querySelector("#updateBanner");
  if (banner) banner.hidden = false;
}
async function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || location.protocol === "file:" || document.documentElement.hasAttribute("data-portable")) return;
  const registration = await navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" });
  serviceWorkerRegistration = registration;
  if (registration.waiting && navigator.serviceWorker.controller) showUpdateBanner(registration.waiting);
  registration.addEventListener("updatefound", () => {
    const worker = registration.installing;
    worker?.addEventListener("statechange", () => {
      if (worker.state === "installed" && navigator.serviceWorker.controller) {
        showUpdateBanner(registration.waiting || worker);
      }
    });
  });
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if(!hadController && !waitingWorker) return;
    document.querySelector("#updateBanner")?.setAttribute("hidden", "");
    location.reload();
  }, { once: true });
  registration.update().catch(() => {});
}
document.querySelector("#updateNow")?.addEventListener("click", async event => {
  const button = event.currentTarget;
  button.disabled = true;
  button.textContent = "Updating…";
  const banner = document.querySelector("#updateBanner");
  if (banner) banner.style.pointerEvents = "none";

  try {
    const registration = serviceWorkerRegistration || await navigator.serviceWorker.getRegistration();
    const worker = waitingWorker || registration?.waiting;
    if (worker) {
      worker.postMessage({ type: "SKIP_WAITING" });
      setTimeout(() => location.reload(), 1800);
      return;
    }
    await registration?.update();
    if (registration?.waiting) {
      registration.waiting.postMessage({ type: "SKIP_WAITING" });
      setTimeout(() => location.reload(), 1800);
      return;
    }
  } catch (error) {
    console.warn("TrainFor update check failed; reloading directly.", error);
  }

  const freshUrl = new URL(location.href);
  freshUrl.searchParams.set("mb-update", Date.now());
  location.replace(freshUrl.href);
});
registerServiceWorker().catch(error => console.warn("Service worker registration failed.", error));
try {
  renderAll();
} catch (error) {
  console.error("TrainFor startup render failed; enabling basic tab navigation.", error);
  fallbackNavigate(["today","plan","log","progress","coach"].includes(location.hash.slice(1)) ? location.hash.slice(1) : "today");
}
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrapApp, { once: true });
} else {
  bootstrapApp();
}
