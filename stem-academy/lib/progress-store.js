// progress-store.js — shared progress tracking. localStorage always (offline/guest layer);
// mirrors to Firebase Auth + Firestore when signed in, so progress syncs cross-device.
// Public API:
//   Progress.markVisited(id)
//   Progress.markCompleted(id, meta)      meta optional e.g. {score, total}
//   Progress.get()                        -> {visited:{}, completed:{}, checks:{}}
//   Progress.onChange(cb)                 -> unsubscribe fn
//   Progress.isVisited(id) / isCompleted(id)
//   Progress.TOPICS                       -> id -> {label, level} registry used by the map + progress page
//   Progress.SUBJECTS / subjectOf(id) / hrefFor(id, base)   -> subject folders and page links
//   Progress.recordCheck(id, score, total) / checkFor(id)   -> end-of-topic quick-check scores (best kept)
//   Progress.recent(n)                    -> recently opened, not-yet-completed topic ids
//   Progress.signIn() / Progress.signOutUser()
//   Progress.onAuthChange(cb)             -> unsubscribe fn; cb receives {user, syncing} (user null = signed out)
//   Progress.authUser()                   -> current firebase user or null
(function (global) {
  const KEY = "lsa_progress_v1";
  let listeners = [];
  let authListeners = [];
  let authUser = null;
  let syncing = false;

  const firebaseConfig = {
    apiKey: "AIzaSyD3EUADdF_nGKVoSBUTEzMyN0TES5quVzU",
    authDomain: "lizard-spock-stem.firebaseapp.com",
    projectId: "lizard-spock-stem",
    storageBucket: "lizard-spock-stem.firebasestorage.app",
    messagingSenderId: "29155796196",
    appId: "1:29155796196:web:bac2348423fc2e5b4df8f1",
    measurementId: "G-BQJ48N38DT",
  };

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) { const st = JSON.parse(raw); if (!st.checks) st.checks = {}; return st; }
    } catch (e) {}
    return { visited: {}, completed: {}, checks: {} };
  }
  function save(state, opts) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    listeners.forEach(cb => { try { cb(state); } catch (e) {} });
    if (!(opts && opts.skipCloud)) pushToCloud(state);
  }
  let state = load();

  function notifyAuth() {
    authListeners.forEach(cb => { try { cb({ user: authUser, syncing }); } catch (e) {} });
  }

  // Merge two progress states: union of visited (earliest timestamp wins),
  // union of completed (latest attempt wins).
  function mergeStates(a, b) {
    const visited = { ...a.visited };
    Object.keys(b.visited).forEach(id => {
      visited[id] = visited[id] ? Math.min(visited[id], b.visited[id]) : b.visited[id];
    });
    const completed = { ...a.completed };
    Object.keys(b.completed).forEach(id => {
      const cur = completed[id];
      completed[id] = (!cur || (b.completed[id].at || 0) > (cur.at || 0)) ? b.completed[id] : cur;
    });
    // quick-check scores: best score wins, tries are not summed (avoids double counting on re-merge)
    const checks = { ...(a.checks || {}) };
    Object.keys(b.checks || {}).forEach(id => {
      const cur = checks[id], inc = b.checks[id];
      checks[id] = (!cur || (inc.best || 0) > (cur.best || 0) || ((inc.best || 0) === (cur.best || 0) && (inc.tries || 0) > (cur.tries || 0))) ? inc : cur;
    });
    return { visited, completed, checks };
  }

  // --- Firebase (lazy, dynamic ESM import — no build step needed) ---
  let fb = null; // { app, auth, db, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, doc, getDoc, setDoc, onSnapshot }
  let unsubDoc = null;
  let fbReady = null;

  function loadFirebase() {
    if (fbReady) return fbReady;
    fbReady = (async () => {
      const [{ initializeApp }, authMod, fsMod] = await Promise.all([
        import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"),
        import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js"),
        import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js"),
      ]);
      const app = initializeApp(firebaseConfig);
      const auth = authMod.getAuth(app);
      const db = fsMod.getFirestore(app);
      fb = { app, auth, db, ...authMod, ...fsMod };
      authMod.onAuthStateChanged(auth, onAuthStateChanged);
      return fb;
    })().catch(e => { console.warn("Firebase unavailable, staying local-only:", e); return null; });
    return fbReady;
  }

  async function onAuthStateChanged(user) {
    if (unsubDoc) { unsubDoc(); unsubDoc = null; }
    authUser = user || null;
    if (!user) { notifyAuth(); return; }

    syncing = true; notifyAuth();
    try {
      const ref = fb.doc(fb.db, "progress", user.uid);
      const snap = await fb.getDoc(ref);
      const cloud = snap.exists() ? snap.data() : { visited: {}, completed: {}, checks: {} };
      const merged = mergeStates(state, { visited: cloud.visited || {}, completed: cloud.completed || {}, checks: cloud.checks || {} });
      state = merged;
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
      await fb.setDoc(ref, state);
      listeners.forEach(cb => { try { cb(state); } catch (e) {} });

      unsubDoc = fb.onSnapshot(ref, (s) => {
        if (!s.exists()) return;
        const d = s.data();
        state = { visited: d.visited || {}, completed: d.completed || {}, checks: d.checks || {} };
        try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
        listeners.forEach(cb => { try { cb(state); } catch (e) {} });
      });
    } catch (e) {
      console.warn("Progress cloud sync failed:", e);
    }
    syncing = false; notifyAuth();
  }

  function pushToCloud(s) {
    if (!fb || !authUser) return;
    try { fb.setDoc(fb.doc(fb.db, "progress", authUser.uid), s).catch(() => {}); } catch (e) {}
  }

  const TOPICS = {
    "periodic-table": { label: "Periodic Table", level: "L2" },
    "states-of-matter": { label: "States of Matter", level: "L1-L2" },
    "electron-shells": { label: "Electron Shells", level: "L2-L3" },
    "matter-classify": { label: "Elements, Compounds & Mixtures", level: "L1-L2" },
    "acids-bases": { label: "Acids, Bases & pH", level: "L1-L2" },
    "word-equations": { label: "Reactions & Word Equations", level: "L1-L2" },
    "reactivity-series": { label: "Metals & Reactivity", level: "L2" },
    "materials-resources": { label: "Materials & Earth's Resources", level: "L1-L2" },
    "atomic-structure": { label: "Atomic Structure & Isotopes", level: "L3" },
    "balancing-equations": { label: "Balancing Equations", level: "L3" },
    "bonding": { label: "Bonding", level: "L3" },
    "rates-of-reaction": { label: "Rates of Reaction", level: "L3" },
    "energetics": { label: "Energetics", level: "L3" },
    "electrolysis": { label: "Electrolysis", level: "L3" },
    "periodic-trends": { label: "Periodic Trends", level: "L3" },
    "quantitative-chem": { label: "Quantitative Chemistry", level: "L3" },
    "organic-intro": { label: "Organic Chemistry Intro", level: "L3" },
    "crude-oil": { label: "Crude Oil & Polymers", level: "L3" },
    "chemical-analysis": { label: "Chemical Analysis", level: "L3" },
    "atmosphere-climate": { label: "Atmosphere & Climate", level: "L3" },
    "salts": { label: "Acids, Bases & Salts", level: "L3" },
    "stoichiometry": { label: "Stoichiometry", level: "L4" },
    "equilibria": { label: "Reversible Reactions & Equilibria", level: "L3-L4" },
    "redox": { label: "Redox & Oxidation Numbers", level: "L4" },
    "enthalpy": { label: "Enthalpy & Hess's Law", level: "L4" },
    "further-organic": { label: "Further Organic", level: "L4" },
    "nuclear": { label: "Nuclear Chemistry", level: "L4" },
    "thermodynamics": { label: "Thermodynamics", level: "L5" },
    "kinetics": { label: "Kinetics", level: "L5" },
    "equilibrium-constant": { label: "Equilibrium Constants (Kc/Kp)", level: "L5" },
    "electrochemistry": { label: "Electrochemistry", level: "L5" },
    "transition-metals": { label: "Transition Metals", level: "L5" },
    "acid-base-equilibria": { label: "Acid-Base Equilibria", level: "L5" },
    "mechanisms": { label: "Organic Mechanisms", level: "L5" },
    "spectroscopy": { label: "Spectroscopy", level: "L5" },
    "aromatic": { label: "Aromatic Chemistry", level: "L5" },
    "forces-motion": { label: "Forces & Motion", level: "L1-L3" },
    "simple-machines": { label: "Simple Machines", level: "L1" },
    "energy": { label: "Energy", level: "L1-L3" },
    "electricity": { label: "Electricity", level: "L1-L3" },
    "magnetism": { label: "Magnetism", level: "L1-L3" },
    "sound": { label: "Sound", level: "L1-L3" },
    "light-waves": { label: "Light & Waves", level: "L1-L3" },
    "momentum": { label: "Momentum & Collisions", level: "L3" },
    "radioactivity": { label: "Radioactivity", level: "L3" },
    "pressure": { label: "Particle Model & Pressure", level: "L3" },
    "elasticity": { label: "Forces & Elasticity", level: "L3" },
    "moments": { label: "Moments & Turning Forces", level: "L3" },
    "thermal-energy": { label: "Thermal Energy", level: "L3" },
    "space": { label: "Space Physics", level: "L2-L3" },
    "cells": { label: "Cells", level: "L2-L3" },
    "classification": { label: "Classification & Variation", level: "L1-L2" },
    "life-cycles": { label: "Life Cycles", level: "L1" },
    "habitats": { label: "Habitats & Adaptation", level: "L1" },
    "human-body": { label: "Human Body Basics", level: "L1" },
    "plants": { label: "Plants", level: "L1" },
    "food-webs": { label: "Ecosystems & Food Webs", level: "L2-L3" },
    "genetics": { label: "Inheritance & Genetics", level: "L3" },
    "digestion": { label: "Nutrition & Digestion", level: "L2" },
    "reproduction": { label: "Reproduction Basics", level: "L2" },
    "evolution-intro": { label: "Evolution Intro", level: "L2" },
    "body-systems": { label: "Body Systems", level: "L2" },
    "bioenergetics": { label: "Bioenergetics", level: "L3" },
    "organisation": { label: "Organisation & Enzymes", level: "L3" },
    "infection": { label: "Infection & Response", level: "L3" },
    "homeostasis": { label: "Homeostasis & Response", level: "L3" },
    "natural-selection": { label: "Evolution & Natural Selection", level: "L3" },
    "ecology": { label: "Ecology", level: "L3" },
    "cell-transport": { label: "Transport In & Out of Cells", level: "L3" },
    "rocks-soil": { label: "Rocks & Soil", level: "L1" },
    "weather": { label: "Weather & Seasons", level: "L1" },
    "rock-cycle": { label: "The Rock Cycle", level: "L2" },
    "weather-climate": { label: "Weather & Climate", level: "L2" },
    "earths-structure": { label: "Earth's Structure", level: "L2" },
    "plate-tectonics": { label: "Plate Tectonics", level: "L3" },
    "rock-cycle-detail": { label: "Rock Cycle Detail & Dating", level: "L3" },
    "solar-system": { label: "Solar System Tour", level: "L1" },
    "day-night": { label: "Day, Night & the Moon", level: "L1" },
    "scale-orbits": { label: "Scale & Orbits", level: "L2" },
    "stars": { label: "Stars & Constellations", level: "L2" },
    "the-universe": { label: "The Universe & Big Bang", level: "L3" },
    "number-line": { label: "Number & the Number Line", level: "L1" },
    "shapes-angles": { label: "Shapes & Angles", level: "L1" },
    "data-graphs": { label: "Data & Graphs", level: "L1" },
    "fractions-percent": { label: "Fractions, Decimals & Percentages", level: "L2" },
    "algebra-basics": { label: "Algebra & the Balance", level: "L2" },
    "geometry-measure": { label: "Angles, Area & Perimeter", level: "L2" },
    "coordinates": { label: "Coordinates & Straight Lines", level: "L2" },
    "probability": { label: "Probability", level: "L2" },
    "quadratics": { label: "Quadratics & Graphs", level: "L3" },
    "trigonometry": { label: "Pythagoras & Trigonometry", level: "L3" },
    "statistics": { label: "Statistics", level: "L3" },
    "ratio": { label: "Ratio & Proportion", level: "L3" },
    "seqineq": { label: "Sequences, Simultaneous Eqns & Inequalities", level: "L3" },
    "transform3d": { label: "Transformations & 3D Shapes", level: "L3" },
    "circletheorems": { label: "Circle Theorems (Higher)", level: "L3" },
    "combinedevents": { label: "Tree & Venn Diagrams", level: "L3" },
    "groupeddata": { label: "Histograms & Cumulative Frequency", level: "L3" },
    "sequences-series": { label: "Sequences & Series", level: "L4" },
    "exp-logs": { label: "Exponentials & Logarithms", level: "L4" },
    "trig-advanced": { label: "Radians & Trig Identities", level: "L4" },
    "functions-calculus": { label: "Functions & Differentiation", level: "L4" },
    "vectors": { label: "Vectors", level: "L4" },
    "distributions": { label: "Sampling & Distributions", level: "L4" },
    "mechanics-kinematics": { label: "Mechanics: Kinematics", level: "L4" },
    "calculus": { label: "Integration & Differential Equations", level: "L5" },
    "numerical-methods": { label: "Numerical Methods", level: "L5" },
    "normal-hypothesis": { label: "Normal Distribution & Hypothesis Testing", level: "L5" },
    "complex-proof": { label: "Complex Numbers & Proof", level: "L5" },
    "dynamics": { label: "Dynamics & Circular Motion", level: "L4" },
    "impulse": { label: "Momentum & Impulse", level: "L4" },
    "work-power": { label: "Work, Energy & Power", level: "L4" },
    "circuit-analysis": { label: "Circuit Analysis", level: "L4" },
    "waves-radiation": { label: "Waves & Radiation", level: "L4" },
    "dynamic-universe": { label: "Our Dynamic Universe", level: "L4" },
    "shm": { label: "Mechanics & SHM", level: "L5" },
    "capacitors": { label: "Capacitors", level: "L5" },
    "fields": { label: "Gravitational, Electric & Magnetic Fields", level: "L5" },
    "thermal-physics": { label: "Thermal Physics", level: "L5" },
    "nuclear-particle": { label: "Nuclear & Particle Physics", level: "L5" },
    "quantum": { label: "Quantum Phenomena", level: "L5" },
    "astrophysics": { label: "Astrophysics", level: "L5" },
    "rotation": { label: "Rotational Dynamics", level: "L5" },
    "geological-time": { label: "Geological Time & Dating", level: "L4" },
    "weather-systems": { label: "Weather Systems & Climatology", level: "L4" },
    "plate-tectonics-detail": { label: "Plate Tectonics in Detail", level: "L5" },
    "climate-science": { label: "Climate Science", level: "L5" },
    "cell-biology-detail": { label: "Cell Biology in Detail", level: "L4" },
    "dna-genetics": { label: "DNA & Genetics", level: "L4" },
    "metabolism": { label: "Metabolism & Photosynthesis", level: "L4" },
    "animal-physiology": { label: "Animal Physiology", level: "L4" },
    "plant-physiology": { label: "Plant Physiology", level: "L4" },
    "control-communication": { label: "Control & Communication", level: "L4" },
    "biochemistry": { label: "Biochemistry: Enzyme Kinetics", level: "L5" },
    "respiration-photosynthesis": { label: "Respiration & Photosynthesis: Chemiosmosis", level: "L5" },
    "homeostasis-detail": { label: "Homeostasis in Detail: The Nephron", level: "L5" },
    "immunology": { label: "Immunology", level: "L5" },
    "genomics": { label: "Genetics & Genomics", level: "L5" },
    "cell-division-cancer": { label: "Cell Division & Cancer", level: "L5" },
    "populations": { label: "Ecology & Populations", level: "L5" },
    "speciation": { label: "Evolution & Speciation", level: "L5" },
    "gene-technology": { label: "Gene Technology", level: "L5" },
    "statics-dynamics": { label: "Statics & Dynamics", level: "L4" },
    "materials-science": { label: "Materials Science", level: "L4" },
    "thermo-fluids": { label: "Thermodynamics & Fluids", level: "L4" },
    "microcontrollers": { label: "Electronics & Microcontrollers", level: "L4" },
    "cad-cam": { label: "CAD/CAM & Manufacturing Systems", level: "L4" },
    "mechanical-engineering": { label: "Mechanical Engineering: Motor & Gearbox", level: "L5" },
    "electrical-electronic": { label: "Electrical & Electronic: Op-Amps", level: "L5" },
    "control-systems": { label: "Control Systems: PID Tuning", level: "L5" },
    "materials-engineering": { label: "Materials Engineering: Composites", level: "L5" },
    "thermofluids": { label: "Thermofluids: Pipe Flow", level: "L5" },
    "oop": { label: "OOP & Paradigms", level: "L4" },
    "data-structures": { label: "Trees & Hash Tables", level: "L4" },
    "recursion-bigo": { label: "Recursion & Big-O", level: "L4" },
    "architecture-assembly": { label: "Architecture & Assembly", level: "L4" },
    "databases-sql": { label: "Databases & SQL", level: "L4" },
    "algorithms-complexity": { label: "Algorithms & Complexity: Pathfinding", level: "L5" },
    "functional-programming": { label: "Functional Programming", level: "L5" },
    "ai-machine-learning": { label: "AI & Machine Learning", level: "L5" },
    "theory-of-computation": { label: "Theory of Computation", level: "L5" },
    "networks-security": { label: "Networks & Security: RSA", level: "L5" },
    "design-process": { label: "The Design Process", level: "L1-L3" },
    "mechanisms-gears": { label: "Machines, Gears & Mechanisms", level: "L1-L3" },
    "structures-forces": { label: "Structures, Loads & Moments", level: "L1-L3" },
    "electronic-systems": { label: "Electronic Systems & Logic", level: "L1-L3" },
    "engineering-materials": { label: "Engineering Materials", level: "L1-L3" },
    "systems-control": { label: "Systems & Control", level: "L3" },
    "engineering-drawing": { label: "Engineering Drawing", level: "L2-L3" },
    "programming": { label: "Programming", level: "L1-L3" },
    "algorithms": { label: "Algorithms & Data", level: "L1-L3" },
    "computer-systems": { label: "How Computers Work", level: "L1-L3" },
    "networks": { label: "Networks & Protocols", level: "L2-L3" },
    "logic-gates": { label: "Boolean Logic & Gates", level: "L3" },
    "cyber-security": { label: "Cyber Security & Ethics", level: "L3" },
  };

  // Subject registry: which folder each topic page lives in (page file = <folder>/<id>.html).
  const SUBJECTS = [
    { key: "chemistry", name: "Chemistry", map: "chemistry/chemistry.html", topics: ["acid-base-equilibria", "acids-bases", "aromatic", "atmosphere-climate", "atomic-structure", "balancing-equations", "bonding", "chemical-analysis", "crude-oil", "electrochemistry", "electrolysis", "electron-shells", "energetics", "enthalpy", "equilibria", "equilibrium-constant", "further-organic", "kinetics", "materials-resources", "matter-classify", "mechanisms", "nuclear", "organic-intro", "periodic-table", "periodic-trends", "quantitative-chem", "rates-of-reaction", "reactivity-series", "redox", "salts", "spectroscopy", "states-of-matter", "stoichiometry", "thermodynamics", "transition-metals", "word-equations"] },
    { key: "physics", name: "Physics", map: "physics/physics.html", topics: ["astrophysics", "capacitors", "circuit-analysis", "dynamic-universe", "dynamics", "elasticity", "electricity", "energy", "fields", "forces-motion", "impulse", "light-waves", "magnetism", "moments", "momentum", "nuclear-particle", "pressure", "quantum", "radioactivity", "rotation", "shm", "simple-machines", "sound", "space", "thermal-energy", "thermal-physics", "waves-radiation", "work-power"] },
    { key: "biology", name: "Biology", map: "biology/biology.html", topics: ["animal-physiology", "biochemistry", "bioenergetics", "body-systems", "cell-biology-detail", "cell-division-cancer", "cell-transport", "cells", "classification", "control-communication", "digestion", "dna-genetics", "ecology", "evolution-intro", "food-webs", "gene-technology", "genetics", "genomics", "habitats", "homeostasis", "homeostasis-detail", "human-body", "immunology", "infection", "life-cycles", "metabolism", "natural-selection", "organisation", "plant-physiology", "plants", "populations", "reproduction", "respiration-photosynthesis", "speciation"] },
    { key: "math", name: "Maths", map: "math/math.html", topics: ["algebra-basics", "calculus", "circletheorems", "combinedevents", "complex-proof", "coordinates", "data-graphs", "distributions", "exp-logs", "fractions-percent", "functions-calculus", "geometry-measure", "groupeddata", "mechanics-kinematics", "normal-hypothesis", "number-line", "numerical-methods", "probability", "quadratics", "ratio", "seqineq", "sequences-series", "shapes-angles", "statistics", "transform3d", "trig-advanced", "trigonometry", "vectors"] },
    { key: "earth-science", name: "Earth Science", map: "earth-science/earth-science.html", topics: ["climate-science", "earths-structure", "geological-time", "plate-tectonics", "plate-tectonics-detail", "rock-cycle", "rock-cycle-detail", "rocks-soil", "weather", "weather-climate", "weather-systems"] },
    { key: "astronomy", name: "Astronomy", map: "astronomy/astronomy.html", topics: ["day-night", "scale-orbits", "solar-system", "stars", "the-universe"] },
    { key: "engineering", name: "Engineering", map: "engineering/engineering.html", topics: ["cad-cam", "control-systems", "design-process", "electrical-electronic", "electronic-systems", "engineering-drawing", "engineering-materials", "materials-engineering", "materials-science", "mechanical-engineering", "mechanisms-gears", "microcontrollers", "statics-dynamics", "structures-forces", "systems-control", "thermo-fluids", "thermofluids"] },
    { key: "coding", name: "Coding", map: "coding/coding.html", topics: ["ai-machine-learning", "algorithms", "algorithms-complexity", "architecture-assembly", "computer-systems", "cyber-security", "data-structures", "databases-sql", "functional-programming", "logic-gates", "networks", "networks-security", "oop", "programming", "recursion-bigo", "theory-of-computation"] },
  ];
  const SUBJECT_OF = {};
  SUBJECTS.forEach(sj => sj.topics.forEach(id => { SUBJECT_OF[id] = sj.key; }));

  const Progress = {
    TOPICS,
    SUBJECTS,
    subjectOf(id) { return SUBJECT_OF[id] || null; },
    // href to a topic page. base = path from the current page to public/ ("" from the root, "../" from a subject folder)
    hrefFor(id, base) { return SUBJECT_OF[id] ? (base || "") + SUBJECT_OF[id] + "/" + id + ".html" : "#"; },
    // quick-check (end-of-topic questions): keeps the best score and the number of attempts
    recordCheck(id, score, total) {
      const cur = (state.checks || {})[id];
      const next = { best: Math.max(score, cur ? cur.best || 0 : 0), total, last: score, tries: (cur ? cur.tries || 0 : 0) + 1, at: Date.now() };
      state = { ...state, checks: { ...(state.checks || {}), [id]: next } };
      save(state);
      return next;
    },
    checkFor(id) { return (state.checks || {})[id] || null; },
    // most recently opened topics that are not yet completed (for "continue where you left off")
    recent(n) {
      return Object.keys(state.visited).filter(id => TOPICS[id] && !state.completed[id])
        .sort((x, y) => state.visited[y] - state.visited[x]).slice(0, n || 3);
    },
    get() { return state; },
    isVisited(id) { return !!state.visited[id]; },
    isCompleted(id) { return !!state.completed[id]; },
    markVisited(id) {
      if (state.visited[id]) return;
      state = { ...state, visited: { ...state.visited, [id]: Date.now() } };
      save(state);
    },
    markCompleted(id, meta) {
      state = { ...state, completed: { ...state.completed, [id]: { at: Date.now(), ...(meta || {}) } } };
      save(state);
    },
    onChange(cb) { listeners.push(cb); return () => { listeners = listeners.filter(l => l !== cb); }; },
    stats() {
      const ids = Object.keys(TOPICS);
      const visitedN = ids.filter(id => state.visited[id]).length;
      const completedN = ids.filter(id => state.completed[id]).length;
      const checks = state.checks || {};
      const checkedN = ids.filter(id => checks[id]).length;
      const perfectN = ids.filter(id => checks[id] && checks[id].best >= checks[id].total).length;
      return { total: ids.length, visited: visitedN, completed: completedN, checked: checkedN, perfect: perfectN };
    },
    authUser() { return authUser; },
    onAuthChange(cb) {
      authListeners.push(cb);
      cb({ user: authUser, syncing });
      return () => { authListeners = authListeners.filter(l => l !== cb); };
    },
    async signIn() {
      const f = await loadFirebase();
      if (!f) throw new Error("Firebase failed to load");
      const provider = new f.GoogleAuthProvider();
      await f.signInWithPopup(f.auth, provider);
    },
    async signOutUser() {
      if (!fb) return;
      await fb.signOut(fb.auth);
    },
  };
  global.Progress = Progress;
  loadFirebase(); // start loading immediately so auth state (if already signed in) resolves fast
})(window);

// ---- Site-wide keyboard access (lives here because every page already loads this file) ----
// Many older pages use <div onClick> for chips, tabs and cards. Those work with a mouse or a finger but
// cannot be reached with the Tab key. This pass makes every such element focusable, announces it as a
// button, and lets Enter / Space activate it. New markup should use real <button> elements instead.
(function () {
  if (window.__lsaKeys) return;
  window.__lsaKeys = true;
  var SEL = 'div[style*="cursor: pointer"], span[style*="cursor: pointer"]';
  function enhance() {
    var list = document.querySelectorAll(SEL);
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.hasAttribute("tabindex") || el.closest("a, button")) continue;
      el.setAttribute("tabindex", "0");
      if (!el.hasAttribute("role")) el.setAttribute("role", "button");
    }
  }
  var queued = false;
  function queue() { if (queued) return; queued = true; setTimeout(function () { queued = false; enhance(); }, 400); } // at most ~2 passes a second, even on animated pages
  function start() {
    var st = document.createElement("style");
    st.textContent = '[role="button"][tabindex]:focus-visible, button:focus-visible, a:focus-visible { outline: 3px solid #2a6fb0; outline-offset: 2px; }';
    document.head.appendChild(st);
    enhance();
    new MutationObserver(queue).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["style"] });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var el = e.target;
    if (!el || !el.matches || !el.matches('[role="button"][tabindex]') || el.matches("button, a, input, select, textarea")) return;
    e.preventDefault();
    el.click();
  });
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
