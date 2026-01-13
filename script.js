// ================= BASE DATA =================
let data = {
  physics: [],
  chemistry: [],
  maths: []
};

// ================= LOAD OR INIT =================
let saved = localStorage.getItem("jeeTracker");

if (saved) {
  data = JSON.parse(saved);
} else {
  // ---------- PHYSICS ----------
  data.physics = [
    "Units & Dimensions",
    "Kinematics",
    "Laws of Motion",
    "Work, Power & Energy",
    "Centre of Mass & Rotational Motion",
    "Gravitation",
    "Mechanical Properties of Solids",
    "Mechanical Properties of Fluids",
    "Thermal Physics",
    "Kinetic Theory of Gases",
    "Oscillations & Waves",
    "Electrostatics",
    "Current Electricity",
    "Magnetic Effects of Current",
    "Electromagnetic Induction",
    "Alternating Current",
    "Electromagnetic Waves",
    "Optics",
    "Dual Nature of Matter & Radiation",
    "Atoms & Nuclei",
    "Semiconductor Electronics"
  ].map(ch => makeChapter(ch));

  // ---------- CHEMISTRY ----------
  data.chemistry = [
    "Mole Concept",
    "Atomic Structure",
    "States of Matter",
    "Thermodynamics",
    "Chemical Equilibrium",
    "Ionic Equilibrium",
    "Redox Reactions",
    "Electrochemistry",
    "Chemical Kinetics",
    "Solutions",
    "Periodic Table & Periodicity",
    "Chemical Bonding",
    "Hydrogen",
    "s-Block Elements",
    "p-Block Elements",
    "d & f Block Elements",
    "Coordination Compounds",
    "General Organic Chemistry",
    "Hydrocarbons",
    "Haloalkanes & Haloarenes",
    "Alcohols, Phenols & Ethers",
    "Aldehydes, Ketones & Carboxylic Acids",
    "Amines",
    "Biomolecules",
    "Polymers",
    "Chemistry in Everyday Life"
  ].map(ch => makeChapter(ch));

  // ---------- MATHS ----------
  data.maths = [
    "Sets & Relations",
    "Trigonometric Functions",
    "Trigonometric Equations",
    "Complex Numbers",
    "Quadratic Equations",
    "Permutations & Combinations",
    "Binomial Theorem",
    "Sequences & Series",
    "Straight Lines",
    "Conic Sections",
    "Limits",
    "Derivatives",
    "Continuity & Differentiability",
    "Applications of Derivatives",
    "Indefinite Integrals",
    "Definite Integrals",
    "Applications of Integrals",
    "Differential Equations",
    "Vectors",
    "Three Dimensional Geometry",
    "Linear Programming",
    "Probability"
  ].map(ch => makeChapter(ch));

  save();
}

// ================= HELPERS =================
function makeChapter(name) {
  return { name, theory: 0, pyq: 0, next: 0 };
}

// ================= RENDER =================
function showSubject(subject) {
  let html = progressBar(subject);

  data[subject].forEach((ch, i) => {
    html += `
      <div class="chapter ${ch.next ? "next" : ""}">
        <h3>${ch.name}</h3>

        <button onclick="toggleTheory('${subject}', ${i})">
          Theory: ${ch.theory ? "Revised" : "Pending"}
        </button>

        <button onclick="togglePYQ('${subject}', ${i})">
          PYQ: ${["Not Started", "In Progress", "Done"][ch.pyq]}
        </button>

        <button onclick="toggleNext('${subject}', ${i})">
          ${ch.next ? "Doing Next" : "Mark Next"}
        </button>
      </div>
    `;
  });

  document.getElementById("content").innerHTML = html;
}

// ================= TOGGLES =================
function toggleTheory(s, i) {
  data[s][i].theory ^= 1;
  save(); showSubject(s);
}

function togglePYQ(s, i) {
  data[s][i].pyq = (data[s][i].pyq + 1) % 3;
  save(); showSubject(s);
}

function toggleNext(s, i) {
  data[s][i].next ^= 1;
  save(); showSubject(s);
}

// ================= PROGRESS =================
function progressBar(subject) {
  let total = data[subject].length;
  let done = data[subject].filter(
    ch => ch.theory === 1 && ch.pyq === 2
  ).length;

  let percent = Math.round((done / total) * 100);

  return `
    <div class="progress">
      <div class="progress-bar" style="width:${percent}%">
        ${percent}% Complete
      </div>
    </div>
  `;
}

// ================= SAVE =================
function save() {
  localStorage.setItem("jeeTracker", JSON.stringify(data));
}
