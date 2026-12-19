const projects = [
  {
    id: "smarttalk",
    year: "M.TECH THESIS · COMSNET 2027 SELECTION",
    category: "LLMs · IoT SYSTEMS",
    filters: ["systems", "multimodal"],
    visual: "signal",
    title: "SmartTalk: LLMs for connected devices",
    summary: "Translating natural-language requests into structured smart-home commands that can run on edge hardware.",
    question: "How can a connected device understand a command and respond without making the interaction feel slow?",
    approach: "Combined QLoRA fine-tuning, structured pruning and quantization, and retrieval-based personalization. Evaluated the accuracy–latency trade-off using SmartTalkBench and tested inference on Raspberry Pi 5 and NVIDIA Jetson Orin NX.",
    outcome: "The paper introduced SmartTalkBench, a benchmark of 100,000 command–JSON pairs, and was selected for COMSNET 2027 in Bengaluru, India.",
    tags: ["LLMs", "IoT", "RAG", "QLoRA"]
  },
  {
    id: "vesuvius",
    year: "2025 · COMPETITION PROJECT",
    category: "COMPUTER VISION",
    filters: ["vision"],
    visual: "papyrus",
    title: "Uncovering ink in ancient scrolls",
    summary: "Segmenting traces of ink in fragile papyrus fragments for the Vesuvius Challenge.",
    question: "Can a model distinguish ink from the complex texture of an ancient scroll fragment?",
    approach: "Trained PyTorch U-Net ensembles with segmentation-models-pytorch and used test-time augmentation to improve predictions.",
    outcome: "Achieved an F-beta score of 0.74 and ranked 71st in the Vesuvius Challenge.",
    links: [["Team repository", "https://github.com/Vishak-Bhat30/3D_image_segmentation"]],
    tags: ["PyTorch", "U-Net", "Segmentation", "TTA"]
  },
  {
    id: "mcp",
    year: "2025 · SALESFORCE",
    category: "AGENT SYSTEMS",
    filters: ["systems"],
    visual: "protocol",
    title: "A production tool server for an AI agent",
    summary: "Built an MCP server that connected an internal AI agent with its tools.",
    question: "How do you make an agent’s interactions with tools dependable at production scale?",
    approach: "Designed and deployed a Model Context Protocol server, focusing on prompt engineering and fault-tolerant interactions between the agent and its tools.",
    outcome: "Supported more than 1,000 requests per day in production.",
    tags: ["MCP", "Prompt Engineering", "Production"]
  },
  {
    id: "scene-reconstruction",
    year: "INDUSTRY PROJECT · CELLID",
    category: "3D COMPUTER VISION",
    filters: ["vision"],
    visual: "pointcloud",
    title: "From video to a 3D scene",
    summary: "Improving the speed of scene reconstruction from video into point clouds.",
    question: "Which reconstruction settings matter most for useful 3D output from video?",
    approach: "Explored depth maps, regions of interest, PatchMatch iterations, and resolution to improve efficiency and reduce reconstruction time.",
    outcome: "A practical scene-reconstruction project balancing 3D output and pipeline runtime.",
    tags: ["Video", "Point Clouds", "PatchMatch", "Depth"]
  },
  {
    id: "yield-prediction",
    year: "2023 · FRAMOID ROBOTECH",
    category: "PREDICTIVE MODELING",
    filters: ["systems"],
    visual: "forecast",
    title: "Yield & market-price prediction",
    summary: "A hybrid modeling approach to agricultural yield and market-price forecasts.",
    question: "How can historical and problem-specific data inform yield and market-price estimates?",
    approach: "Reviewed research, gathered relevant data, and combined stepwise regression, ARIMA, and nonlinear SVM approaches.",
    outcome: "Built during an ML / AI developer internship at Farmoid Robotech.",
    tags: ["ARIMA", "SVM", "Regression", "Forecasting"]
  },
  {
    id: "rag",
    year: "ACADEMIC PROJECT",
    category: "LANGUAGE SYSTEMS",
    filters: ["systems", "multimodal"],
    visual: "retrieval",
    title: "A chatbot that looks things up first",
    summary: "A retrieval-augmented assistant that grounds answers in knowledge documents.",
    question: "Can retrieval help a language model answer questions with better context?",
    approach: "Built a RAG workflow in which a retrieval stage finds relevant passages and a language model uses that context to shape an answer.",
    outcome: "A hands-on exploration of knowledge-grounded question answering.",
    links: [["View source code", "https://github.com/ArushikaBansal/RAG-Retrieval-Augmented-Generation-chatbot./tree/main"]],
    tags: ["RAG", "LLMs", "Retrieval", "NLP"]
  },
  {
    id: "clothing-search",
    year: "ACADEMIC / COMPANY ASSIGNMENT",
    category: "INFORMATION RETRIEVAL",
    filters: ["systems"],
    visual: "similarity",
    title: "Describe an outfit, find similar items",
    summary: "A text-based search tool returning ranked links to similar clothing items.",
    question: "Can a short text description help someone discover similar products across websites?",
    approach: "Used TF-IDF and spaCy to represent clothing descriptions and rank similar items from a Kaggle dataset.",
    outcome: "The company project assignment received a rating of 9.",
    links: [
      ["View source code", "https://github.com/ArushikaBansal/Clothing-Similiarty-Search"],
      ["Watch the original demo", "https://www.youtube.com/watch?v=DGG0dCbbGBw"],
    ],
    tags: ["TF-IDF", "spaCy", "Search", "Kaggle"]
  },
  {
    id: "wlasl",
    year: "JAN 2023 — ONGOING",
    category: "VIDEO UNDERSTANDING",
    filters: ["vision", "multimodal", "foundations"],
    visual: "motion",
    title: "WLASL: sign language to text",
    summary: "A video-based project exploring how sign language can be converted into text.",
    question: "How might video help a person who does not know sign language understand a signed message?",
    approach: "Worked with sign-language video data to explore a recognition pipeline that translates signs into text.",
    outcome: "An early video-understanding project and one of the first steps toward multimodal AI.",
    tags: ["Video", "Sign Language", "Recognition"]
  },
  {
    id: "emotion-fool",
    year: "OCT — NOV 2022",
    category: "COMPUTER VISION",
    filters: ["vision", "foundations"],
    visual: "emotion",
    title: "Emotion Fool",
    summary: "An early deep-learning project for detecting human emotion from visual input.",
    question: "What can a computer-vision model learn from a face?",
    approach: "Built a deep-learning-based emotion detector using OpenCV.",
    outcome: "A foundational project in visual recognition and applied deep learning.",
    links: [["View source code", "https://github.com/ArushikaBansal/Emotional_fool"]],
    tags: ["OpenCV", "Deep Learning", "Classification"]
  },
  {
    id: "algorithms",
    year: "JAN — MAR 2022",
    category: "FOUNDATIONS",
    filters: ["foundations"],
    visual: "algorithm",
    title: "Machine-learning algorithms from scratch",
    summary: "Implementing foundational learning algorithms in Python to understand how they work.",
    question: "What becomes clearer when an algorithm is built one step at a time?",
    approach: "Translated basic machine-learning algorithms into small Python implementations, from the underlying math to runnable code.",
    outcome: "A first-year project that built a practical foundation in machine learning.",
    tags: ["Python", "Algorithms", "Mathematics"]
  }
];

const projectScenes = {
  signal: ["A voice-controlled living room", `<path fill="#342134" d="M0 166h480v74H0z"/><path stroke="#a57a77" opacity=".3" d="M0 194h480M0 218h480M125 166l-52 74m200-74 31 74"/>
    <rect x="36" y="27" width="116" height="114" fill="#140f20" stroke="#996d83" stroke-width="4"/><path fill="#825674" d="M41 88l30-25 34 32 19-17 24 18v41H41z"/><circle cx="119" cy="56" r="12" fill="#f3b3a5"/><path stroke="#996d83" stroke-width="3" d="M94 29v111M38 81h113"/>
    <ellipse cx="227" cy="213" rx="156" ry="17" fill="#704c59"/><rect x="81" y="107" width="232" height="86" rx="21" fill="#9b5b67"/><rect x="100" y="120" width="96" height="49" rx="9" fill="#bc7a7c"/><rect x="200" y="120" width="94" height="49" rx="9" fill="#b77478"/><path stroke="#382735" stroke-width="8" d="M104 189v12m187-12v12"/><path fill="#dd9c80" d="M118 131l38-5 8 34-40 7z"/>
    <path class="scene-lamp" fill="#ffc676" d="M354 90h53l70 111H282z"/><path stroke="#e0aa88" stroke-width="4" d="M381 87v112m-28 0h56"/><path fill="#f5c29a" d="M363 53h38l17 43h-72z"/>
    <g class="scene-input"><rect x="159" y="46" width="174" height="30" rx="15" fill="#f9decb"/><text x="172" y="65" fill="#392436">Turn on the desk lamp.</text></g><circle class="scene-pop" cx="381" cy="99" r="5" fill="#fff0ba"/>`],
  papyrus: ["Ink emerging from charred papyrus", `<path fill="#573c28" stroke="#926744" stroke-width="3" d="M55 47l51-12 33 9 44-7 58 13 43-8 47 16 68-4 20 24-11 38 16 35-31 45-52-8-45 19-60-6-42 12-51-20-45 7-29-24-38 4 17-45-21-46z"/>
    <g stroke="#c28c58" stroke-width="2" opacity=".36"><path d="M66 79l338 25M59 91l337 21M73 109l328 18M71 125l332 19M60 138l345 17M65 155l331 14M93 170l277 14"/><path d="M105 41l-16 144m39-143-19 150m55-148-15 145m61-142-17 153m53-147-13 147m48-146-12 140m47-139-10 139m54-135-14 129"/></g>
    <g class="scene-reveal" fill="none" stroke="#ffd99b" stroke-width="3" stroke-linecap="round"><path d="M127 100l9-21 9 21m-14-6h10m16-13h16l-16 19h17m13-20v21m13 0 8-21 10 21m-13-7h9m18-14h14l-11 20m45-20h17m-8 0v20m20-20c-11 0-11 20 0 20s11-20 0-20M141 136h15l-15 18h16m16-18v19m14-20 9 19 8-19m15 19v-19h15m-15 9h11m19 10 7-19 10 19m19-19 6 19 7-19m18 0v19"/></g>`],
  protocol: ["An agent’s tool activity", `<rect x="45" y="30" width="390" height="173" rx="13" fill="#101426" stroke="#a98bf1"/><path stroke="#5b547e" d="M45 62h390m-298 1v140"/>
    <circle cx="63" cy="46" r="4" fill="#ff977f"/><circle cx="77" cy="46" r="4" fill="#efcf83"/><circle cx="91" cy="46" r="4" fill="#9fe9bd"/><text x="167" y="50" fill="#dfceff">Agent activity</text>
    <path stroke="#6b5b99" stroke-width="7" stroke-linecap="round" d="M64 85h48m-48 24h37m-37 24h48m-48 24h30"/><rect x="156" y="80" width="257" height="44" rx="8" fill="#282441"/><text x="170" y="106" fill="#f0ddff">Look up the requested record</text>
    <g class="scene-pop"><rect x="156" y="136" width="257" height="43" rx="8" fill="#21413d"/><path stroke="#aef3d0" stroke-width="3" fill="none" d="M172 156l5 5 9-11"/><text x="197" y="162" fill="#aef3d0">Record found · Status: Open</text></g>`],
  pointcloud: ["A room mapped as a point cloud", `<path fill="#1e394a" d="M29 36l59 38h285l75-38v158l-87 30H83l-54-29z"/><g stroke="#7498a9" fill="none" opacity=".45"><path d="M29 36l59 38v115l-59 6m59-6h285V74l75-38m-75 153 75 5M83 223l100-34m43 34 22-34m113 35-49-35"/><path d="M100 149h264m-265 21h264m-271 34h305"/></g>
    <path fill="#517478" d="M113 121l113-13 76 25-2 43-70 23-116-24z"/><path fill="#729694" d="M113 121l113-13 76 25-72 20z"/>
    <g class="scene-reveal" fill="none" stroke="#bafafb" stroke-width="3" stroke-linecap="round" stroke-dasharray=".1 6"><path d="M29 36l59 38h285l75-38v158l-87 30H83l-54-29ZM88 74v115h285V74m0 115 75 5M113 121l113-13 76 25-2 43-70 23-116-24zM114 121l116 32 72-20m-72 20v46m-116-58 116 25 72-21m-188 27 116 22 70-22"/></g>`],
  forecast: ["A seasonal forecast over field rows", `<circle cx="370" cy="62" r="30" fill="#ffe2a4"/><path fill="#859249" d="M0 110l115-44 66 19 72-18 79 42 148-18v149H0z"/><path fill="#435737" d="M0 141l156-37 324 41v95H0z"/>
    <path stroke="#aeaf5e" stroke-width="10" opacity=".72" d="M118 110 0 193m157-83L68 240m115-127-10 127m33-124 78 124m-51-122 169 122"/>
    <rect x="263" y="98" width="184" height="101" rx="8" fill="#17261e" stroke="#f4e3a8"/><text x="279" y="123" fill="#f4e3a8">Seasonal outlook</text><path fill="none" stroke="#789078" d="M279 141v42h152m-152-20h152m-152-12h152"/><path fill="none" stroke="#c8ea9c" stroke-width="2" d="M282 176l22-12 21 5 22-13"/><path class="scene-reveal" fill="none" stroke="#ffd38d" stroke-width="3" stroke-dasharray="4 4" d="M347 156l20-12 21 7 28-14 12 4"/>`],
  retrieval: ["An answer grounded in a highlighted source", `<rect x="53" y="40" width="183" height="162" rx="9" fill="#f5dfc4"/><path stroke="#b5a494" stroke-width="5" stroke-linecap="round" d="M75 92h131m-131 15h97m-97 42h127m-127 15h82"/>
    <text x="75" y="73" fill="#654854">Knowledge base</text><rect class="scene-lamp" x="68" y="114" width="147" height="24" rx="3" fill="#ef9b74"/>
    <text x="78" y="130" fill="#342435">Returns: 30 days</text><rect x="246" y="51" width="185" height="140" rx="9" fill="#2c2345" stroke="#d7aafa"/><text x="262" y="86" fill="#e1c4fa">Can I return an item?</text><g class="scene-pop"><rect x="261" y="115" width="151" height="56" rx="8" fill="#5a426e"/><text x="271" y="139" fill="#fff1fa">Yes, within 30 days.</text><text x="271" y="156" fill="#f7c487">↳ Returns policy</text></g>`],
  similarity: ["A clothing search with matching styles", `<rect x="40" y="32" width="400" height="174" rx="11" fill="#f5e0d2"/><rect x="58" y="46" width="364" height="28" rx="14" fill="#fff8ec"/><text x="79" y="64" fill="#714859">Gray crew-neck top</text>
    <rect x="58" y="86" width="106" height="100" rx="5" fill="#cfa8a7"/><rect x="187" y="86" width="106" height="100" rx="5" fill="#e7b6a9"/><rect x="316" y="86" width="106" height="100" rx="5" fill="#c7a6b1"/>
    <path fill="#7a777d" d="M95 105l-25 19 12 17 10-7v35h39v-35l10 7 12-17-25-19q-17 17-33 0z"/><path fill="#b47965" d="M224 105l-25 19 12 17 10-7v35h39v-35l10 7 12-17-25-19q-17 17-33 0z"/><path fill="#565367" d="M353 105l-25 19 12 17 10-7v35h39v-35l10 7 12-17-25-19q-17 17-33 0z"/>
    <rect class="scene-pop" x="56" y="84" width="110" height="104" rx="7" fill="none" stroke="#913954" stroke-width="4"/>`],
  motion: ["A sign-language recognition mockup", `<rect x="63" y="25" width="354" height="189" rx="10" fill="#534d6b" stroke="#a8a4d5"/><path fill="#6c6686" d="M73 58h334v119H73z"/><path fill="#d58d72" d="M194 156q47-40 94 0l17 25H177z"/><ellipse cx="241" cy="110" rx="27" ry="34" fill="#c38877"/><path fill="#382a39" d="M214 114q-10-49 27-44 35-4 28 45l-8-12-5-13q-19 18-38 13z"/>
    <path class="scene-gesture" fill="none" stroke="#dca294" stroke-linecap="round" stroke-linejoin="round" stroke-width="14" d="M206 155l-25-12 1-32"/><text x="84" y="49" fill="#f0e2ff">ILLUSTRATIVE SAMPLE</text><circle cx="397" cy="43" r="4" fill="#ffa18c"/><rect x="161" y="181" width="158" height="23" rx="4" fill="#302842"/><text class="scene-pop" x="176" y="197" fill="#fff0df">Predicted: HELLO</text>`],
  emotion: ["A face-tracking camera preview", `<rect x="64" y="26" width="352" height="188" rx="10" fill="#533947" stroke="#edb4bf"/><circle cx="240" cy="118" r="65" fill="#875b67"/><path fill="#cd7e87" d="M165 199q29-57 75-57t77 57z"/><ellipse cx="240" cy="113" rx="36" ry="44" fill="#dca08c"/><path fill="#3c2938" d="M205 118q-14-60 38-54 32 2 33 43l-11-8-7-15q-16 18-48 20z"/><path stroke="#594051" stroke-width="3" fill="none" stroke-linecap="round" d="M225 114h2m25 0h2m-26 13q12 11 24 0"/>
    <g class="scene-pop"><path fill="none" stroke="#ffd6bb" stroke-width="3" d="M211 66h-16v16m74-16h16v16m-90 53v16h16m58 0h16v-16"/><rect x="292" y="71" width="88" height="23" rx="4" fill="#f3bdba"/><text x="301" y="87" fill="#533947">Expression</text></g>`],
  algorithm: ["A model fit in a Python notebook", `<rect x="44" y="32" width="392" height="169" rx="9" fill="#182632" stroke="#8eb4bb"/><path stroke="#496a75" d="M44 60h392m-190 0v141"/><circle cx="64" cy="46" r="4" fill="#ff9b80"/><circle cx="78" cy="46" r="4" fill="#f4cb82"/><text x="103" y="51" fill="#a8dde0">model_fit.py</text><text x="63" y="89" fill="#c4ecdc">def fit(X, y):</text><text x="78" y="116" fill="#9bc5ec">residual = X @ w - y</text><text x="78" y="140" fill="#e9b69a">w -= lr * grad</text>
    <path fill="none" stroke="#7899a3" d="M266 78v101h151m-151-34h151m-151-34h151"/><g fill="#a5e5e8"><circle cx="282" cy="162" r="4"/><circle cx="306" cy="139" r="4"/><circle cx="333" cy="130" r="4"/><circle cx="359" cy="107" r="4"/><circle cx="395" cy="103" r="4"/></g><path class="scene-reveal" fill="none" stroke="#ffc98d" stroke-width="3" d="M276 160l132-67"/>`],
};

const projectDemoNotes = {
  signal: ["Ask to turn on the desk lamp", "The requested lamp lights up", "Watch a spoken request change a specific device in the room. SmartTalk was evaluated on Raspberry Pi 5 and NVIDIA Jetson Orin NX."],
  papyrus: ["Inspect the papyrus texture", "Reveal likely ink regions", "The gold overlay illustrates what segmentation does: mark pixels likely to contain ink without tracing the papyrus fibers. It is not a transcription."],
  protocol: ["Ask the agent to look up a record", "The tool returns the record status", "Watch the agent get a status from a tool rather than inventing one. The example uses mock data; the deployed server supported 1,000+ requests per day."],
  pointcloud: ["Observe the room and its furniture", "Rebuild surfaces as spatial points", "The cyan points follow the desk and walls. The project adjusted depth and reconstruction settings to reduce processing time."],
  forecast: ["Plot the observed trend", "Extend it with a forecast", "The solid line represents past observations. The dashed segment represents an estimate, not measured crop yield or prices."],
  retrieval: ["Find the relevant policy passage", "Answer using the retrieved text", "The answer repeats the 30-day window from a sample policy. This shows why the source matters more than a plausible answer alone."],
  similarity: ["Search for a gray crew-neck top", "Highlight the highest-ranked match", "The gray top is selected from several similar styles. The project ranked clothing by how closely its text description matched the query."],
  motion: ["Observe a gesture over multiple frames", "Display a word prediction", "This mockup shows a prediction appearing after a motion sequence. The drawing is not an instructional sign-language example."],
  emotion: ["Find the face in the camera frame", "Display an expression prediction", "The box locates the face. The label is an illustrative classification of a visible expression, not a reading of someone’s feelings."],
  algorithm: ["Plot sample training points", "Fit a line to the observations", "The orange line illustrates a simple fitted model. The project implemented foundational learning algorithms directly in Python."],
};

const achievements = [
  {
    year: "2025",
    category: "competition",
    metric: "#25",
    title: "Amazon ML Challenge",
    description: "Predicted product prices using product images and descriptions."
  },
  {
    year: "2025",
    category: "competition",
    metric: "#71",
    title: "Vesuvius Challenge",
    description: "Ink segmentation with PyTorch U-Net ensembles and test-time augmentation; F-beta score 0.74."
  },
  {
    year: "2024",
    category: "recognition",
    metric: "TOP 50",
    title: "Salesforce Women in Tech",
    description: "Selected among the top 50 candidates across India and attended the Futureforce conference."
  },
  {
    year: "OPEN SOURCE",
    category: "community",
    metric: "0.18.1",
    title: "sktime contributor",
    description: "Implemented an RNN architecture for sequential data; the contribution was featured in the open-source framework’s release.",
    links: [["View the release announcement", "https://www.linkedin.com/posts/scikit-time_sktime-opensource-python-activity-7069824874600370176-fRRz"]],
  },
  {
    year: "2023",
    category: "competition",
    metric: "#67",
    title: "Amazon ML Challenge",
    description: "Placed 67th among more than 25,000 participants."
  },
  {
    year: "2022",
    category: "competition",
    metric: "#11",
    title: "Inter IIT Tech Meet",
    description: "Ranked 11th at the inter-institute technology meet."
  },
  {
    year: "REINFORCEMENT LEARNING",
    category: "competition",
    metric: "TOP 40",
    title: "LUX AI Challenge",
    description: "Placed in the top 40 while building agents with reinforcement learning."
  },
  {
    year: "2018",
    category: "competition",
    metric: "#52",
    title: "International Olympiad of Mathematics",
    description: "All-India rank 52, domicile rank 9, with 92 marks."
  },
  {
    year: "COMMUNITY",
    category: "community",
    metric: "SIAM",
    title: "Machine Learning Division",
    description: "Served as co-coordinator of the SIAM ML Division; also coordinated the Literary & Debating Club and joined the Srijan 2023 PR team."
  },
  {
    year: "EARLY YEARS",
    category: "recognition",
    metric: "SILVER",
    title: "District-level badminton",
    description: "Won silver in the under-17 district-level competition."
  }
];

const projectGrid = document.querySelector("#project-grid");
const projectPreview = document.querySelector("#project-preview");
const projectPreviewContent = document.querySelector("#project-preview-content");
const projectSearch = document.querySelector("#project-search");
const projectEmpty = document.querySelector("#project-empty");
const projectResultCount = document.querySelector("#project-result-count");
const projectFilterButtons = [...document.querySelectorAll("[data-project-filter]")];
const achievementGrid = document.querySelector("#achievement-grid");
const achievementResult = document.querySelector("#achievement-result");
const achievementFilterButtons = [...document.querySelectorAll("[data-achievement-filter]")];
const projectDialog = document.querySelector("#project-dialog");
const dialogContent = document.querySelector("#dialog-content");
const dialogClose = document.querySelector("#dialog-close");
const themeToggle = document.querySelector("#theme-toggle");
const themePreferenceKey = "arushika-aurora-theme";
const menuToggle = document.querySelector("#menu-toggle");
const siteNav = document.querySelector("#site-nav");
const toast = document.querySelector("#toast");
let activeProjectFilter = "all";
let selectedProject = projects[0];
let activeAchievementFilter = "all";
let lastFocusedElement = null;
let toastTimer;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function resourceLinks(links = []) {
  return links.map(([label, url]) =>
    `<a class="resource-link" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} <span aria-hidden="true">↗</span></a>`
  ).join("");
}

function renderProjects() {
  const query = projectSearch.value.trim().toLowerCase();
  const visibleProjects = projects.filter((project) => {
    const matchesFilter = activeProjectFilter === "all" || project.filters.includes(activeProjectFilter);
    const searchable = [
      project.title,
      project.category,
      project.summary,
      project.year,
      ...project.tags
    ].join(" ").toLowerCase();
    return matchesFilter && searchable.includes(query);
  });

  projectGrid.innerHTML = visibleProjects.map((project) => `
    <button class="project-card" type="button" data-project-id="${escapeHTML(project.id)}" aria-controls="project-preview">
      <span class="project-type">${projectNumber(project)} / ${escapeHTML(project.category)}</span>
      <span class="project-card-title">${escapeHTML(project.title)}</span>
    </button>
  `).join("");

  projectEmpty.hidden = visibleProjects.length > 0;
  projectPreview.hidden = visibleProjects.length === 0;
  if (visibleProjects.length > 0) {
    showProjectPreview(visibleProjects.includes(selectedProject) ? selectedProject : visibleProjects[0]);
  }
  projectResultCount.textContent = `${String(visibleProjects.length).padStart(2, "0")} ${visibleProjects.length === 1 ? "project" : "projects"}`;
  return visibleProjects;
}

function projectNumber(project) {
  return String(projects.indexOf(project) + 1).padStart(2, "0");
}

function showProjectPreview(project) {
  selectedProject = project;
  const [caption, shapes] = projectScenes[project.visual];
  const [setup, result, note] = projectDemoNotes[project.visual];
  projectPreviewContent.innerHTML = `
    <figure class="project-art" data-art="${escapeHTML(project.visual)}">
      <span class="scene-index">${projectNumber(project)} / ILLUSTRATED DEMO</span>
      <svg class="project-scene" viewBox="0 0 480 240" aria-hidden="true" focusable="false">${shapes}</svg>
      <figcaption class="scene-caption">
        <span class="scene-cue scene-cue-start"><b>01</b> ${escapeHTML(setup)}</span>
        <span class="scene-cue scene-cue-result"><b>02</b> ${escapeHTML(result)}</span>
      </figcaption>
    </figure>
    <div class="project-preview-copy">
      <p class="project-type">${escapeHTML(project.category)}</p>
      <h3 id="project-preview-title" tabindex="-1">${escapeHTML(project.title)}</h3>
      <p class="project-preview-summary">${escapeHTML(project.summary)}</p>
      <div class="project-watch"><b>What to watch · ${escapeHTML(caption)}</b><p>${escapeHTML(note)}</p></div>
      <div class="project-preview-actions">
        <button class="project-case-button" type="button" aria-haspopup="dialog">Read the case study <span aria-hidden="true">↗</span></button>
        ${resourceLinks(project.links)}
      </div>
    </div>
  `;
  projectGrid.querySelectorAll("[data-project-id]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.projectId === project.id));
  });
}

function openProject(project) {
  if (!project) return;
  lastFocusedElement = document.activeElement;
  dialogContent.innerHTML = `
    <div class="dialog-content">
      <p class="dialog-kicker">${escapeHTML(project.year)} <span aria-hidden="true">/</span> ${escapeHTML(project.category)}</p>
      <h2 id="dialog-title">${escapeHTML(project.title)}</h2>
      <p class="dialog-summary">${escapeHTML(project.summary)}</p>
      <div class="dialog-section">
        <span>THE QUESTION</span><p>${escapeHTML(project.question)}</p>
      </div>
      <div class="dialog-section">
        <span>APPROACH</span><p>${escapeHTML(project.approach)}</p>
      </div>
      <div class="dialog-outcome"><span>RESULT / CONTEXT</span><p>${escapeHTML(project.outcome)}</p></div>
      <div class="dialog-tags">${project.tags.map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`).join("")}</div>
    </div>
  `;
  projectDialog.showModal();
  dialogClose.focus();
}

function renderAchievements() {
  const visibleAchievements = achievements.filter((achievement) =>
    activeAchievementFilter === "all" || achievement.category === activeAchievementFilter
  );
  achievementGrid.innerHTML = visibleAchievements.map((achievement) => `
    <article class="achievement-card" data-type="${escapeHTML(achievement.category)}">
      <div class="achievement-card-top"><span>${escapeHTML(achievement.year)}</span><i aria-hidden="true">↗</i></div>
      <strong class="achievement-metric">${escapeHTML(achievement.metric)}</strong>
      <h3>${escapeHTML(achievement.title)}</h3>
      <p>${escapeHTML(achievement.description)}</p>
      ${resourceLinks(achievement.links)}
    </article>
  `).join("");
  achievementResult.textContent = `${String(visibleAchievements.length).padStart(2, "0")} milestones`;
}

function announce(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function setTheme(theme, persist = true) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content =
    getComputedStyle(document.documentElement).getPropertyValue("--page").trim();
  const nextTheme = theme === "dark" ? "light" : "dark";
  themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
  themeToggle.title = `Switch to ${nextTheme} theme`;
  themeToggle.querySelector(".theme-icon").textContent = theme === "dark" ? "◐" : "☼";
  if (!persist) return;
  try {
    localStorage.setItem(themePreferenceKey, theme);
  } catch {
    announce("Theme changed for this visit; your browser could not save the preference.");
  }
}

const careerTimelines = [...document.querySelectorAll(".career-timeline")];
const scrollMotion = window.matchMedia("(prefers-reduced-motion: no-preference)");
let scrollFrame = 0;

function updateScrollEffects() {
  scrollFrame = 0;
  const root = document.documentElement;
  const scrollableHeight = root.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? Math.max(0, Math.min(100, (window.scrollY / scrollableHeight) * 100)) : 0;
  const readingLine = window.innerHeight * 0.42;
  const timelinePositions = scrollMotion.matches ? careerTimelines.map((timeline) => {
    const first = timeline.firstElementChild.getBoundingClientRect().top;
    const last = timeline.lastElementChild.getBoundingClientRect().top;
    const nodeOffset = parseFloat(getComputedStyle(timeline, "::after").top);
    return Math.max(0, Math.min(last - first, readingLine - first - nodeOffset));
  }) : [];

  root.style.setProperty("--scroll-progress", `${progress}%`);
  timelinePositions.forEach((travel, index) => {
    const { style } = careerTimelines[index];
    style.setProperty("--timeline-travel", `${travel}px`);
    style.setProperty("--timeline-pointer", "visible");
  });
}

function scheduleScrollEffects() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollEffects);
}

function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  siteNav.classList.toggle("is-open", isOpen);
}

function copyText(text, successMessage) {
  if (!navigator.clipboard || !navigator.clipboard.writeText) {
    announce(text);
    return;
  }
  navigator.clipboard.writeText(text).then(
    () => announce(successMessage),
    () => announce(text)
  );
}

projectGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-project-id]");
  if (!card) return;
  showProjectPreview(projects.find((project) => project.id === card.dataset.projectId));
  projectPreview.querySelector("#project-preview-title").focus({ preventScroll: true });
  projectPreview.scrollIntoView({ block: "start" });
});

projectPreview.addEventListener("click", (event) => {
  if (event.target.closest(".project-case-button")) openProject(selectedProject);
});

projectFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeProjectFilter = button.dataset.projectFilter;
    projectFilterButtons.forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("is-active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });
    renderProjects();
  });
});

projectSearch.addEventListener("input", renderProjects);
const sceneToggle = document.querySelector(".scene-toggle");
sceneToggle.addEventListener("click", () => {
  const paused = projectPreview.classList.toggle("scenes-paused");
  sceneToggle.setAttribute("aria-pressed", String(paused));
});

achievementFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeAchievementFilter = button.dataset.achievementFilter;
    achievementFilterButtons.forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("is-active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });
    renderAchievements();
  });
});

dialogClose.addEventListener("click", () => projectDialog.close());
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && projectDialog.open) {
    event.preventDefault();
    projectDialog.close();
  }
});
projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});
projectDialog.addEventListener("close", () => {
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
});

themeToggle.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});
siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 760) setMenuOpen(false);
});

document.querySelector("#copy-email").addEventListener("click", () => {
  const emailAddress = document.querySelector(".contact-email").getAttribute("href").slice("mailto:".length);
  copyText(emailAddress, "Email copied to clipboard.");
});
document.querySelectorAll("[data-citation]").forEach((button) => {
  button.addEventListener("click", () => copyText(button.dataset.citation, "Citation copied to clipboard."));
});

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    siteNav.querySelectorAll("a").forEach((link) => {
      const active = link.hash === `#${entry.target.id}`;
      link.classList.toggle("is-current", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-30% 0px -60% 0px" });

document.querySelectorAll("main > section[id]").forEach((section) => navObserver.observe(section));
window.addEventListener("scroll", scheduleScrollEffects, { passive: true });
window.addEventListener("resize", scheduleScrollEffects);
scrollMotion.addEventListener("change", scheduleScrollEffects);
if ("ResizeObserver" in window) {
  new ResizeObserver(scheduleScrollEffects).observe(document.querySelector("main"));
}
document.querySelector("#current-year").textContent = String(new Date().getFullYear());

try {
  const savedTheme = localStorage.getItem(themePreferenceKey);
  setTheme(savedTheme === "light" ? "light" : "dark", false);
} catch {
  setTheme("dark", false);
}

renderProjects();
renderAchievements();
updateScrollEffects();

(function initResearchBulletin() {
  const bulletin = document.querySelector(".now-bulletin");
  const stories = bulletin.querySelector(".now-stories");
  const cards = [...stories.querySelectorAll(".now-card")];
  const controls = bulletin.querySelector(".now-controls");
  const play = controls.querySelector(".now-play");
  const counter = bulletin.querySelector(".now-count");
  const status = controls.querySelector(".now-status");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let playing = !reducedMotion.matches;
  let visible = false;
  let hovering = false;
  let index = 0;
  let timer;

  function show(step = 0, announceChange = false) {
    const previous = index;
    index = (index + step + cards.length) % cards.length;
    if (step) stories.dataset.direction = step > 0 ? "forward" : "backward";
    cards.forEach((card, i) => {
      card.classList.toggle("is-current", i === index);
      card.classList.toggle("is-leaving", i === previous && i !== index);
      card.inert = i !== index;
    });
    counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
    if (announceChange) {
      status.textContent = `Story ${index + 1} of ${cards.length}: ${cards[index].querySelector("h3").textContent.trim().replace(/ ↗$/, "")}`;
    }
  }

  function schedule() {
    clearTimeout(timer);
    if (!playing || !visible || document.hidden || hovering) return;
    timer = setTimeout(() => {
      show(1);
      schedule();
    }, 7000);
  }

  function setPlaying(value) {
    playing = value;
    play.textContent = playing ? "Pause rotation" : "Play rotation";
    schedule();
  }

  controls.querySelectorAll("[data-now-step]").forEach((button) => {
    button.addEventListener("click", () => {
      setPlaying(false);
      show(Number(button.dataset.nowStep), true);
    });
  });
  play.addEventListener("click", () => setPlaying(!playing));
  stories.addEventListener("focusin", () => setPlaying(false));
  stories.addEventListener("pointerenter", (event) => {
    hovering = event.pointerType !== "touch";
    schedule();
  });
  stories.addEventListener("pointerleave", () => {
    hovering = false;
    schedule();
  });
  document.addEventListener("visibilitychange", schedule);
  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) setPlaying(false);
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.25;
    schedule();
  }, { threshold: 0.25 }).observe(bulletin);

  show();
  stories.classList.add("is-rotating");
  controls.hidden = false;
  setPlaying(playing);
})();

(function initMcpMap() {
  const map = document.querySelector(".research-map");
  const servers = [...map.querySelectorAll("[data-topic]")];
  const lines = [...map.querySelectorAll("[data-map-line]")];
  const mapSvg = map.querySelector(".map-lines");
  const host = document.querySelector("#map-portrait");
  const consoleEl = document.querySelector("#map-detail");
  const requestEl = document.querySelector("#rpc-request");
  const statusEl = document.querySelector("#rpc-status");
  const preview = document.querySelector("#mcp-preview");
  const title = preview.querySelector("strong");
  const summary = preview.querySelector("p");
  const link = consoleEl.querySelector(":scope > a");
  const autoplayButton = document.querySelector("#mcp-autoplay");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let timers = [];
  let autoplay = !reduceMotion.matches;
  let autoplayTimer = 0;
  let heroVisible = true;
  let nextIndex = 0;
  let hostX = 0;
  let hostY = 0;
  let drag = null;
  let dragged = false;
  let dragTarget = null;
  let returnFrame = 0;
  let returnTimer = 0;

  function moveHost(x, y) {
    const centerX = host.offsetLeft + host.offsetWidth / 2;
    const centerY = host.offsetTop + host.offsetHeight / 2;
    const leftEdge = Math.max(...servers.filter((server) => server.offsetLeft < centerX)
      .map((server) => server.offsetLeft + server.offsetWidth));
    const rightEdge = Math.min(...servers.filter((server) => server.offsetLeft > centerX)
      .map((server) => server.offsetLeft));
    const maxLeft = Math.min(0, leftEdge + 3 - host.offsetLeft);
    const maxRight = Math.max(0, rightEdge - 3 - (host.offsetLeft + host.offsetWidth));
    hostX = Math.max(maxLeft, Math.min(maxRight, x));
    hostY = Math.max(12 - host.offsetTop, Math.min(map.clientHeight - 14 - host.offsetTop - host.offsetHeight, y));
    host.style.setProperty("--host-x", `${hostX}px`);
    host.style.setProperty("--host-y", `${hostY}px`);

    const mapRect = map.getBoundingClientRect();
    const svgRect = mapSvg.getBoundingClientRect();
    if (!svgRect.width || !svgRect.height) return;
    const { width, height } = mapSvg.viewBox.baseVal;
    const svgPoint = (px, py) => `${(px + mapRect.left - svgRect.left) * width / svgRect.width} ${(py + mapRect.top - svgRect.top) * height / svgRect.height}`;
    const start = svgPoint(centerX + hostX, centerY + hostY);
    lines.forEach((line) => {
      const server = servers.find((item) => item.dataset.topic === line.dataset.mapLine);
      const end = svgPoint(server.offsetLeft + server.offsetWidth / 2, server.offsetTop + server.offsetHeight / 2);
      line.setAttribute("d", `M${start} L${end}`);
    });
  }

  function stopHostReturn() {
    cancelAnimationFrame(returnFrame);
    clearTimeout(returnTimer);
    returnFrame = 0;
    returnTimer = 0;
  }

  function returnHost() {
    stopHostReturn();
    if (!hostX && !hostY) return;
    const startX = hostX;
    const startY = hostY;
    const startTime = performance.now();

    function settle(now) {
      const progress = reduceMotion.matches ? 1 : Math.min(1, (now - startTime) / 650);
      const remaining = (1 - progress) ** 3;
      moveHost(startX * remaining, startY * remaining);
      returnFrame = progress < 1 ? requestAnimationFrame(settle) : 0;
    }

    settle(startTime);
  }

  function serverInDirection(dx, dy) {
    if (Math.hypot(dx, dy) < 14) return null;
    const centerX = host.offsetLeft + host.offsetWidth / 2;
    const centerY = host.offsetTop + host.offsetHeight / 2;
    let bestServer = null;
    let bestAlignment = 0;
    for (const server of servers) {
      const x = server.offsetLeft + server.offsetWidth / 2 - centerX;
      const y = server.offsetTop + server.offsetHeight / 2 - centerY;
      // Use the gesture direction, not the portrait's position after it hits a drag limit.
      const alignment = (dx * x + dy * y) / Math.hypot(x, y);
      if (alignment > bestAlignment) {
        bestAlignment = alignment;
        bestServer = server;
      }
    }
    return bestServer;
  }

  function showDragTarget(server) {
    if (server === dragTarget) return;
    dragTarget = server;
    servers.forEach((button) => button.classList.toggle("is-drag-target", button === server));
    lines.forEach((line) => line.classList.toggle("is-drag-target", line.dataset.mapLine === server?.dataset.topic));
  }

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function later(fn, ms) {
    timers.push(setTimeout(fn, reduceMotion.matches ? 0 : ms));
  }

  function typeRequest(text, done) {
    consoleEl.classList.add("is-typing", "is-waiting");
    if (reduceMotion.matches) {
      requestEl.textContent = text;
      consoleEl.classList.remove("is-typing");
      done();
      return;
    }
    requestEl.textContent = "";
    [...text].forEach((_, i) => later(() => {
      requestEl.textContent = text.slice(0, i + 1);
    }, i * 16));
    later(() => {
      consoleEl.classList.remove("is-typing");
      done();
    }, text.length * 16 + 380);
  }

  function respond(status, heading, body, href, linkText) {
    consoleEl.classList.remove("is-waiting");
    statusEl.textContent = status;
    title.textContent = heading;
    summary.textContent = body;
    link.href = href;
    link.textContent = linkText;
  }

  function callServer(server) {
    clearTimers();
    nextIndex = (servers.indexOf(server) + 1) % servers.length;
    map.classList.remove("is-listing", "is-booting");
    servers.forEach((button) => {
      button.setAttribute("aria-pressed", String(button === server));
      button.classList.remove("is-calling");
    });
    lines.forEach((line) => {
      line.classList.toggle("is-selected", line.dataset.mapLine === server.dataset.topic);
      line.classList.remove("is-responding");
    });
    void server.offsetWidth;
    server.classList.add("is-calling");
    statusEl.textContent = "awaiting response…";
    typeRequest(`tools/call ${server.dataset.server}.${server.dataset.tool}()`, () => {
      lines.forEach((line) => line.classList.toggle("is-responding", line.classList.contains("is-selected")));
      respond(
        `result · ${server.dataset.org}`,
        server.querySelector("strong").textContent,
        server.dataset.summary,
        server.dataset.target,
        server.dataset.link,
      );
    });
  }

  function listServers() {
    clearTimers();
    map.classList.remove("is-booting");
    map.classList.add("is-listing");
    servers.forEach((button) => button.setAttribute("aria-pressed", "false"));
    lines.forEach((line) => line.classList.remove("is-selected", "is-responding"));
    statusEl.textContent = "awaiting response…";
    typeRequest("tools/list  (host: arushika.agent)", () => {
      const names = servers.map((button) => button.querySelector("strong").textContent);
      respond(
        `result · ${servers.length} servers · ${servers.length} tools`,
        "Arushika · the host that connects them",
        `One researcher, ${servers.length} connected areas: ${names.slice(0, -1).join(", ")}, and ${names.at(-1)}. Select any server to call its tool.`,
        "#projects",
        "Browse every project",
      );
    });
  }

  function scheduleAutoplay(delay = 4600) {
    clearTimeout(autoplayTimer);
    if (!autoplay || !heroVisible || document.hidden) return;
    autoplayTimer = setTimeout(() => {
      callServer(servers[nextIndex]);
      scheduleAutoplay();
    }, delay);
  }

  function setAutoplay(on) {
    autoplay = on;
    autoplayButton.setAttribute("aria-pressed", String(on));
    autoplayButton.textContent = on ? "Pause demo" : "Play demo";
    preview.setAttribute("aria-live", on ? "off" : "polite");
    if (on) scheduleAutoplay(900);
    else clearTimeout(autoplayTimer);
  }

  function selectServer(server) {
    setAutoplay(false);
    callServer(server);
  }

  servers.forEach((server) => server.addEventListener("click", () => selectServer(server)));

  host.addEventListener("pointerdown", (event) => {
    if (drag || !event.isPrimary || event.button !== 0) return;
    stopHostReturn();
    dragged = false;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, hostX, hostY };
    host.setPointerCapture(event.pointerId);
  });

  host.addEventListener("pointermove", (event) => {
    if (event.pointerId !== drag?.id) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!dragged && Math.hypot(dx, dy) < 6) return;
    if (!dragged) {
      setAutoplay(false);
      map.classList.remove("is-booting");
    }
    dragged = true;
    host.classList.add("is-dragging");
    moveHost(drag.hostX + dx, drag.hostY + dy);
    showDragTarget(serverInDirection(dx, dy));
  });

  function finishDrag(event) {
    if (event.pointerId !== drag?.id) return;
    const selected = event.type === "pointerup" && dragged
      ? serverInDirection(event.clientX - drag.x, event.clientY - drag.y)
      : null;
    drag = null;
    showDragTarget(null);
    host.classList.remove("is-dragging");
    returnHost();
    if (selected) selectServer(selected);
  }

  host.addEventListener("pointerup", finishDrag);
  host.addEventListener("pointercancel", finishDrag);
  host.addEventListener("lostpointercapture", finishDrag);

  host.addEventListener("keydown", (event) => {
    const step = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[event.key];
    if (!step) return;
    event.preventDefault();
    setAutoplay(false);
    stopHostReturn();
    moveHost(hostX + step[0], hostY + step[1]);
    returnTimer = setTimeout(returnHost, 350);
  });

  host.addEventListener("click", (event) => {
    if (dragged && event.detail !== 0) return;
    setAutoplay(false);
    listServers();
  });

  const mapResize = new ResizeObserver(() => moveHost(hostX, hostY));
  mapResize.observe(map);
  mapResize.observe(host);

  autoplayButton.addEventListener("click", () => setAutoplay(!autoplay));

  new IntersectionObserver(([entry]) => {
    heroVisible = entry.isIntersecting;
    if (heroVisible) scheduleAutoplay(1500);
    else clearTimeout(autoplayTimer);
  }).observe(map);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clearTimeout(autoplayTimer);
    else scheduleAutoplay(1500);
  });

  requestEl.textContent = "initialize → tools/list";
  statusEl.textContent = `connected · ${servers.length} servers ready`;
  setTimeout(() => map.classList.remove("is-booting"), reduceMotion.matches ? 0 : 2000);
  setAutoplay(autoplay);
  if (autoplay) scheduleAutoplay(2600);
})();

(function initExploreHelp() {
  const welcome = document.querySelector("#explore-welcome");
  const guides = document.querySelectorAll(".section-help");
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || welcome.open) continue;
      observer.unobserve(target);
      target.open = true;
    }
  }, { rootMargin: "-88px 0px 0px", threshold: 0.5 });

  for (const guide of guides) {
    const summary = guide.querySelector("summary");
    let timer;
    let hovered = false;
    const clearTimer = () => clearTimeout(timer);
    function scheduleMinimize() {
      clearTimer();
      if (guide.open && !hovered && !guide.contains(document.activeElement)) {
        timer = setTimeout(() => { guide.open = false; }, 12000);
      }
    }
    guide.addEventListener("toggle", () => {
      observer.unobserve(guide);
      scheduleMinimize();
    });
    guide.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "mouse") return;
      hovered = true;
      clearTimer();
      if (!welcome.open) guide.open = true;
    });
    guide.addEventListener("pointerleave", (event) => {
      if (event.pointerType !== "mouse") return;
      hovered = false;
      scheduleMinimize();
    });
    guide.addEventListener("focusin", clearTimer);
    guide.addEventListener("focusout", (event) => {
      if (!guide.contains(event.relatedTarget) && guide.open && !hovered) {
        clearTimer();
        timer = setTimeout(() => { guide.open = false; }, 12000);
      }
    });
    summary.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && guide.open) guide.open = false;
    });
  }

  document.querySelector("#open-explore").addEventListener("click", () => {
    welcome.showModal();
  });
  document.querySelector("#close-welcome").addEventListener("click", () => welcome.close());
  welcome.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      welcome.close();
    }
  });
  welcome.addEventListener("close", () => guides.forEach((guide) => {
    if (!guide.open) observer.observe(guide);
  }), { once: true });
  welcome.showModal();
})();

(function initPixelCompanion() {
  const bot = document.querySelector("#pixel-companion");
  const pose = bot.querySelector(".bot-pose");
  const light = document.querySelector("#cursor-light");
  const tricks = ["dance", "wave", "basketball", "pose", "meeting", "hop", "coding", "coffee", "peek", "juggle", "reading", "skate", "twirl", "idea", "snack", "sneeze", "stretch"];
  const reactions = ["heart", "sparkle", "kiss"];
  let nextTrick = 0;
  let nextReaction = 0;
  let frame = 0;
  let idleTimer = 0;
  let x = null;
  let y = 0;
  let lean = 0;

  function scheduleNap() {
    idleTimer = setTimeout(() => { bot.dataset.action = "nap"; }, 3600);
  }

  function hidePointerEffects() {
    cancelAnimationFrame(frame);
    clearTimeout(idleTimer);
    frame = 0;
    x = null;
    delete bot.dataset.action;
    bot.classList.remove("is-visible", "is-following");
    light.classList.remove("is-visible");
  }

  function movePointerEffects() {
    frame = 0;
    const size = bot.offsetWidth;
    const rightEdge = document.documentElement.clientWidth;
    const botX = x + size + 22 < rightEdge ? x + 17 : x - size - 13;
    const botY = y + size + 22 < window.innerHeight ? y + 15 : y - size - 13;

    light.style.setProperty("--cursor-x", `${x}px`);
    light.style.setProperty("--cursor-y", `${y}px`);
    light.classList.add("is-visible");
    bot.style.setProperty("--bot-x", `${Math.max(4, botX)}px`);
    bot.style.setProperty("--bot-y", `${Math.max(22, botY)}px`);
    bot.style.setProperty("--bot-lean", `${lean}deg`);
    bot.classList.toggle("is-following", bot.classList.contains("is-visible"));
    bot.classList.add("is-visible");
    bot.dataset.action = "run";

    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      bot.dataset.action = tricks[nextTrick];
      nextTrick = (nextTrick + 1) % tricks.length;
      scheduleNap();
    }, 240);
  }

  window.addEventListener("pointermove", (event) => {
    if (!scrollMotion.matches || event.pointerType !== "mouse" || projectDialog.open) return;
    if (x === null) lean = 0;
    else if (event.clientX !== x) lean = event.clientX > x ? 10 : -10;
    x = event.clientX;
    y = event.clientY;
    if (!frame) frame = requestAnimationFrame(movePointerEffects);
  }, { passive: true });

  window.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse") hidePointerEffects();
  }, { passive: true });

  document.addEventListener("click", (event) => {
    if (!scrollMotion.matches || x === null || projectDialog.open || event.detail === 0 || (event.pointerType && event.pointerType !== "mouse")) return;
    if (event.target.closest("a, button, input, select, textarea, label, summary, canvas, dialog, [role='button'], [contenteditable]")) return;
    if (document.getSelection()?.isCollapsed === false) return;
    if (frame) {
      cancelAnimationFrame(frame);
      movePointerEffects();
    }
    clearTimeout(idleTimer);
    bot.dataset.action = reactions[nextReaction];
    nextReaction = (nextReaction + 1) % reactions.length;
    scheduleNap();
  });

  pose.addEventListener("animationend", (event) => {
    if (event.target === pose && bot.dataset.action !== "nap") delete bot.dataset.action;
  });
  document.documentElement.addEventListener("pointerleave", hidePointerEffects);
  window.addEventListener("blur", hidePointerEffects);
  window.addEventListener("resize", hidePointerEffects);
  scrollMotion.addEventListener("change", hidePointerEffects);
  projectDialog.addEventListener("toggle", hidePointerEffects);
})();

// Endless sketch field behind the page: wraps on a torus, parallaxes with scroll and cursor,
// pans when empty space is dragged (with inertia), and sketches near the cursor drift aside.
(function initSketchWorld() {
  const light = document.querySelector("#cursor-light");
  const world = light?.querySelector(".sketch-world");
  if (!world) return;
  const hint = document.querySelector("#sketch-hint");
  const COLS = 8;
  const items = [...world.querySelectorAll(".ml-sketch")].map((el, i) => {
    const row = Math.floor(i / COLS);
    const a = Math.sin(i * 91.7) * 0.5 + 0.5;
    const b = Math.sin(i * 37.3 + 1.3) * 0.5 + 0.5;
    return { el, col: (i % COLS) + (row % 2) * 0.5, row, jx: (a - 0.5) * 0.28, jy: (b - 0.5) * 0.28, tilt: (b - 0.5) * 14, dx: 0, dy: 0, rot: 0 };
  });
  const ROWS = Math.ceil(items.length / COLS);
  const NO_DRAG = "a, button, input, select, textarea, label, summary, canvas, dialog, video, img, svg, iframe, [role='button'], [contenteditable], #map-portrait, .research-map, .atlas-map, .pixel-companion";
  let cellW = 240, cellH = 170, sketchW = 200, sketchH = 132, worldW = 1, worldH = 1;
  let panX = 0, panY = 0, vx = 0, vy = 0, px = 0, py = 0;
  let cx = -1e4, cy = -1e4;
  let drag = null, frame = 0, suppressClick = false, hintTimer = 0;

  const mod = (n, m) => ((n % m) + m) % m;
  const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };

  function measure() {
    const vw = window.innerWidth, vh = window.innerHeight;
    cellW = Math.max(220, Math.ceil(vw / (COLS - 1.5)));
    cellH = Math.max(160, Math.ceil(vh / (ROWS - 1.5)));
    worldW = COLS * cellW;
    worldH = ROWS * cellH;
    sketchW = Math.min(215, cellW * 0.82, cellH * 0.82 * 220 / 145);
    sketchH = sketchW * 145 / 220;
    world.style.setProperty("--sketch-w", `${sketchW.toFixed(1)}px`);
  }

  function render() {
    frame = 0;
    let busy = Boolean(drag);
    if (!drag && (vx || vy)) {
      panX += vx; panY += vy;
      vx *= 0.93; vy *= 0.93;
      if (Math.hypot(vx, vy) < 0.05) vx = vy = 0;
      else busy = true;
    }
    const vw = window.innerWidth, vh = window.innerHeight;
    const hasCursor = cx > -1e3;
    const tx = hasCursor ? (cx - vw / 2) * -0.04 : 0;
    const ty = hasCursor ? (cy - vh / 2) * -0.04 : 0;
    px += (tx - px) * 0.12;
    py += (ty - py) * 0.12;
    if (Math.abs(tx - px) > 0.3 || Math.abs(ty - py) > 0.3) busy = true;
    const scroll = window.scrollY;
    const ox = panX + px + scroll * 0.06;
    const oy = panY + py - scroll * 0.4;
    const radius = Math.max(180, Math.min(320, vw * 0.23));

    for (const it of items) {
      const x = mod((it.col + it.jx) * cellW + ox, worldW) - cellW + (cellW - sketchW) / 2;
      const y = mod((it.row + it.jy) * cellH + oy, worldH) - cellH + (cellH - sketchH) / 2;
      let tdx = 0, tdy = 0, trot = 0;
      if (!drag && hasCursor) {
        const ddx = x + sketchW / 2 - cx, ddy = y + sketchH / 2 - cy;
        const d = Math.hypot(ddx, ddy);
        if (d < radius && d > 0.5) {
          const force = (1 - d / radius) ** 2 * 38;
          tdx = (ddx / d) * force;
          tdy = (ddy / d) * force;
          trot = (ddx / d) * force * 0.3;
        }
      }
      it.dx += (tdx - it.dx) * 0.16;
      it.dy += (tdy - it.dy) * 0.16;
      it.rot += (trot - it.rot) * 0.16;
      if (Math.abs(tdx - it.dx) > 0.2 || Math.abs(tdy - it.dy) > 0.2) busy = true;
      it.el.style.transform = `translate3d(${(x + it.dx).toFixed(1)}px, ${(y + it.dy).toFixed(1)}px, 0) rotate(${(it.tilt + it.rot).toFixed(2)}deg)`;
    }
    if (busy) schedule();
  }

  function canGrab(el) {
    if (!(el instanceof Element) || el.closest(NO_DRAG)) return false;
    for (const node of el.childNodes) if (node.nodeType === 3 && node.textContent.trim()) return false;
    return true;
  }

  function showHint() {
    if (!hint || sessionStorage.getItem("sketch-hint-seen")) return;
    sessionStorage.setItem("sketch-hint-seen", "1");
    hintTimer = setTimeout(() => {
      hint.classList.add("is-visible");
      hintTimer = setTimeout(() => hint.classList.remove("is-visible"), 5200);
    }, 1400);
  }

  function hideHint() {
    clearTimeout(hintTimer);
    hint?.classList.remove("is-visible");
  }

  function endDrag() {
    if (!drag) return;
    if (drag.moved) {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 0);
    }
    if (Date.now() - drag.t > 90) vx = vy = 0;
    drag = null;
    document.documentElement.classList.remove("sketch-dragging");
    light.classList.remove("is-dragging");
    schedule();
  }

  window.addEventListener("pointermove", (event) => {
    if (!scrollMotion.matches || event.pointerType !== "mouse") return;
    cx = event.clientX;
    cy = event.clientY;
    if (drag) {
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      drag.x = event.clientX;
      drag.y = event.clientY;
      drag.t = Date.now();
      panX += dx; panY += dy;
      vx = vx * 0.3 + dx * 0.7;
      vy = vy * 0.3 + dy * 0.7;
      drag.dist += Math.abs(dx) + Math.abs(dy);
      if (!drag.moved && drag.dist > 4) {
        drag.moved = true;
        document.documentElement.classList.add("sketch-dragging");
        light.classList.add("is-dragging");
        hideHint();
      }
    } else {
      document.documentElement.classList.toggle("sketch-grab", !projectDialog.open && canGrab(event.target));
      showHint();
    }
    schedule();
  }, { passive: true });

  window.addEventListener("pointerdown", (event) => {
    if (!scrollMotion.matches || event.pointerType !== "mouse" || event.button !== 0 || projectDialog.open || !canGrab(event.target)) return;
    event.preventDefault();
    vx = vy = 0;
    drag = { x: event.clientX, y: event.clientY, t: Date.now(), dist: 0, moved: false };
  });

  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
  window.addEventListener("blur", endDrag);
  document.addEventListener("click", (event) => {
    if (!suppressClick) return;
    suppressClick = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
  document.documentElement.addEventListener("pointerleave", () => {
    cx = cy = -1e4;
    document.documentElement.classList.remove("sketch-grab");
    schedule();
  });
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", () => { measure(); schedule(); });

  measure();
  render();
})();

// Rotatable venue globe. LAND_GRID: 90 rows (lat 89..-89) x 180 cols (lon -179..179) at 2°, hex-packed from Natural Earth 110m land.
const LAND_GRID = "000000000000000000000000000000000000000000000,000000000000000000000000000000000000000000000,000000000000000000000000000000000000000000000,0000000000007f800ffc0000000000000000000000000,000000000017ff3fffffe000000000000040000000000,00000000061df0ffffff0000f8000000003c000000000,000000030027c3ffffff8000200000000006000000000,0000000038afc007ffff00000000030007ffc001d8000,0000000e88b7b003fffe000000000c003ffffec000000,80180009fc33fc00fffa00000300041dffffffeffc801,00fffbfe725d8f00fff800001ff000edfffffffffffdf,e0ffffffffff87c1ff8000007ffebffdfffffffffffff,31fffffffffd1f80fc01e000f9ebfffffffffffffffff,00fffffffff8034078000003e7fffffffffffffffffff,01fdffffffe01e0038000007e7ffffffffffffffff2f0,007807ffffe01e4000000007e3ffffffffffffff82200,001001fffff80fe000000182c7fffffffffffffe00f00,0080007fffff9ff8000003820ffffffffffffffc00e00,0000007fffff9ffc000006cfffffffffffffffffc0800,0000003ffffffffc000000dfffffffffffffffff40000,00000017ffffff460000007fffffffffffffffff40000,0000000fffffffc10000007ffffffffffffffffe40000,0000000fffffff600000007f7f97fffffffffffc00000,0000000ffffffe00000007f19f03fffffffffff8c0000,0000000ffffffc00000003c26f7fffffffffffe080000,0000000ffffff000000007c02dfffffffffff84080000,00000007fffff0000000018740fffffffffffe6300000,00000003fffff000000001fe022ffffffffffc4f00000,00000001ffffc000000003ff000ffffffffffc1800000,00000000ffff8000000007ffef7ffffffffffe0000000,000000003fc04000000007ffffffdffffffffe0000000,000000005f80400000001fffffefe7fffffffc0000000,000000002f80000000001fffffe7f41ffffffc0000000,000000000780c00000003ffffff7ff07fffff20000000,000000000786100000007ffffffbfe07fcff000000000,0000000003cc020000003ffffff9fe03f07e800000000,0000000000fc000000003ffffff9f801e07f020000000,00000000000f000000007ffffffde001c01f020000000,000000000003000000003ffffffe8001c01f820000000,0000000000010f0000003fffffff3000c013008000000,000000000000aff000001fffffffe000a012000000000,0000000000001ff800000fffffffe0002000008000000,0000000000001fff00000687ffffc000002c180000000,0000000000001fff80000001ffff80000014380000000,0000000000003fff80000001ffff000000187a0000000,0000000000003fffe0000003fffe0000000c781800000,0000000000003ffffc000001fffc00000006762b80000,0000000000007fffff000000fffc000000020101e0000,0000000000003fffff800000fffc00000001c001f0800,0000000000001fffff000000fffc000000000880d0200,0000000000001ffffe0000007ffc00000000000000000,0000000000000ffffe000000fffc20000000001c40000,0000000000000ffffe000000fffc2000000000fc60040,00000000000003fffc000000fff8e000000001fe60000,00000000000001fffc000000fff0e000000001ffe0000,00000000000001fffc0000007ff0c00000000ffff8080,00000000000001fff00000007ff0c00000001ffff8000,00000000000001ffc00000007fe0800000001ffffc000,00000000000001ffc00000003fc0000000001ffffe000,00000000000003ff800000003fc0000000001ffffe000,00000000000003ff800000001f80000000000ffffe000,00000000000003ff000000001f00000000000f07fc000,00000000000003f8000000000000000000000801f8008,00000000000007fc000000000000000000000000f8004,00000000000007e000000000000000000000000000006,00000000000007a00000000000000000000000003000c,00000000000003c000000000000000000000000010018,000000000000078000000000000000000000000000030,000000000000078000000000000000000000000000000,0000000000000f0000000000000000080000000000000,0000000000000e0000000000000000000000000000000,000000000000070000000000000000000000000000000,000000000000030000000000000000000000000000000,000000000000000000000000000000000000000000000,000000000000000000000000000000000000000000000,000000000000000000000000000000000000000000000,000000000000000000000000000000000000000000000,000000000000002000000000000000000000000000000,00000000000000c00000000000001e00020ff9ffe0000,00000000000000c0000000000013fff87fffffffff000,00000000000003e00000001ffffffff3fffffffffffc0,00000000038400f000001ffffffffffffffffffffffe0,00000ffff4ffffc000007ffffffffffffffffffffff80,0001ffffffffe000001ffffffffffffffffffffffff00,004fffffffffe00070fffffffffffffffffffffffff00,0000fffffffffe0080ffffffffffffffffffffffffc00,0007fffffffffffffffffffffffffffffffffffffff80,ff803ffffffffffffffffffffffffffffffffffffffff,fffffffffffffffffffffffffffffffffffffffffffff,fffffffffffffffffffffffffffffffffffffffffffff";

(function initWorkAtlas() {
  const canvas = document.getElementById("atlas-globe");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const directory = document.getElementById("atlas-cities");
  const details = document.getElementById("atlas-entries");
  const postcardNumber = document.getElementById("atlas-postcard-number");
  const landmarkOutline = document.getElementById("atlas-landmark-outline");
  const landmarkCaption = document.getElementById("atlas-landmark-caption");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const RAD = Math.PI / 180;
  const places = [
    { name: "Bengaluru", country: "India", lat: 12.97, lon: 77.59,
      landmark: ["Vidhana Soudha", "M6 54h84M10 54V35h76v19M17 35v-8h10v8M69 35v-8h10v8M33 35V25h30v10M38 25c0-16 20-16 20 0M48 13V9M18 42v6m8-6v6m12-11v17m7-17v17m6-17v17m7-17v17m12-12v6m8-6v6"], entries: [
      ["conference", "Conference selection · 2027", "SmartTalk at COMSNET", "An everyday request becomes a smart-home command. SmartTalk tested that idea on a Raspberry Pi 5 and a Jetson Orin NX.", "smarttalk-paper"],
      ["research", "Visiting research role", "Microsoft Research India", "What can a model follow when the surgical camera moves? With the University of Bonn, I work on tracking tools, segmenting video, and stabilizing footage.", "msr-research"],
      ["industry", "Text-to-image project · Jan–Apr 2026", "Rakuten", "A poster generator needs to get the lettering right, too. I worked on giving users control over font, color, and capitalization in generated posters.", "rakuten-experience"],
    ] },
    { name: "Bonn", country: "Germany", lat: 50.74, lon: 7.10,
      landmark: ["Beethoven Monument", "M27 55h42v-6H27zM34 49V36h28v13M39 36l2-12 5-7h6l6 8 2 11M44 17v-6l3-3h5l3 4-2 5M43 32l10-7h7v7h-7M41 42h14"], entries: [
      ["research", "Research collaboration", "University of Bonn", "Instrument tracking and camera motion meet in one research problem: making surgical footage easier for models to interpret. I collaborate with Bonn through Microsoft Research India.", "msr-research"],
    ] },
    { name: "Cleveland", country: "USA", lat: 41.50, lon: -81.69,
      landmark: ["Rock & Roll Hall of Fame", "M7 54h82M13 54V43h10L52 15l29 39M30 54l22-39v39m0-23 13 23m-24-5h34M34 39h35M17 48h8"], entries: [
      ["research", "Google Summer of Code · 2023", "Red Hen Lab · Case Western Reserve University", "What do our hands say while we speak? With mentorship from Swadesh Jana, I explored how gestures and body poses relate to spoken words.", "red-hen-research"],
    ] },
    { name: "Dhanbad", country: "India", lat: 23.81, lon: 86.44,
      landmark: ["Maithon Dam", "M6 25c8-5 15-5 22 0s15 5 22 0 15-5 22 0 12 4 18 0M11 33h74l-8 16H19zM23 33v16m10-16v16m10-16v16m10-16v16m10-16v16m10-16v16M7 55c7-4 14-4 21 0s14 4 21 0 14-4 21 0 14 4 19 0"], entries: [
      ["research", "Education · 2021–2026", "IIT (ISM) Dhanbad", "I studied Mathematics & Computing in the integrated M.Tech program. For my SmartTalk thesis, I took language-model inference from the benchmark to edge hardware.", "dhanbad-education"],
    ] },
    { name: "Gothenburg", country: "Sweden", lat: 57.71, lon: 11.97,
      landmark: ["Läppstiftet", "M9 55h78M29 55V20l23-13 13 11v37M29 20l22 10 14-12M51 30v25m-15-30v30m7-27v27m15-30v30M12 48h10m52 0h9"], entries: [
      ["research", "Ongoing research", "Chalmers University of Technology", "Can language models help tell whether two images match? I’m exploring that question with David NordStorm.", "chalmers-research"],
    ] },
    { name: "Halifax", country: "Canada", lat: 44.65, lon: -63.57,
      landmark: ["Halifax Town Clock", "M10 54h76M18 54V40l14-8h32l14 8v14M39 32V15h18v17M35 15h26L48 7zM48 7V3M24 45h8v9m12 0V43h8v11m12 0v-9h8v9M48 19a4 4 0 1 0 0 8 4 4 0 1 0 0-8m0 1v3h2"], entries: [
      ["research", "Ongoing research", "Saint Mary’s University · Point-JEPA", "What changes when point-cloud learning moves from individual objects to large 3D scenes? I’m working with Prof. Jiju Poovvancheri to scale Point-JEPA.", "point-jepa-research"],
    ] },
    { name: "Hyderabad", country: "India", lat: 17.39, lon: 78.49,
      landmark: ["Charminar", "M9 55h78M19 55V17q6-13 12 0v38m34 0V17q6-13 12 0v38M16 23h18m28 0h18M16 32h18m28 0h18M31 31h34v24M39 55V45q9-15 18 0v10m-21-19h24M25 10V5m46 5V5"], entries: [
      ["industry", "Internship · 2025", "Salesforce", "I built and deployed the MCP server connecting an internal AI agent to its tools. In production, it supported more than 1,000 requests a day.", "salesforce-experience"],
      ["industry", "Company office · 2023 internship", "Farmoid Robotech", "How much might a farm produce, and what might it sell for? I combined regression, ARIMA, and SVM models to forecast yields and market prices.", "farmoid-experience"],
    ] },
    { name: "Mumbai", country: "India", lat: 19.08, lon: 72.88,
      landmark: ["Gateway of India", "M8 55h80M14 55V32h9V21h9v-6h32v6h9v11h9v23M34 55V41q14-22 28 0v14M23 32h50M38 22h20m-38 19v7m8-7v7m40-7v7m8-7v7"], entries: [
      ["industry", "Remote internship", "Quidich Innovation Labs", "A live sports feed doesn’t wait for the model. I benchmarked YOLO, DINO, and Kalman-filter tracking for detecting and following objects in video.", "quidich-experience"],
    ] },
    { name: "Philadelphia", country: "USA", lat: 39.95, lon: -75.17,
      landmark: ["Liberty Bell", "M33 12h30m-21 0V8h12v4M28 43c9-7 6-16 12-22 3-4 13-4 16 0 6 6 3 15 12 22l6 6H22zM26 44h44M46 49v4q2 5 6 0v-4m-5-26 5 6-4 7 6 8"], entries: [
      ["conference", "Workshop paper · 2025", "AAAI GenPlan Workshop", "How well can a 3D model generate shapes beyond its training examples? Our paper examined what changes when you vary the dataset size and the way inputs represent shapes.", "aaai-paper"],
    ] },
    { name: "Tokyo", country: "Japan", lat: 35.68, lon: 139.69,
      landmark: ["Tokyo Tower", "M17 55h62M28 55l9-15 5-11 6-17 6 17 5 11 9 15M48 12V5M35 40h26M40 28h16m-16 2 15 10m1-10L41 40m-4 1 21 14m1-14L38 55"], entries: [
      ["industry", "Internship · 2024", "WOTA Corp.", "I tested how well time-series models spotted unusual behavior in simulations, contributing to a reported 13% improvement.", "wota-experience"],
      ["industry", "Company headquarters · 2024 project", "Cellid", "From flat footage to a 3D point cloud: I adjusted depth estimation and reconstruction settings to reduce processing time.", "cellid-experience"],
    ] },
    { name: "Tromsø", country: "Norway", lat: 69.65, lon: 18.96,
      landmark: ["Arctic Cathedral", "M8 55h80M13 54l28-38 35 38H13m9 0 29-34 31 34m-49 0 26-28 29 28M41 16v38m-9-24v24m19-20v20m-14-14h8m-4-4v12"], entries: [
      ["research", "Remote research internship · Dec 2023–Feb 2025", "Bio-AI Lab, UiT", "Instead of training a separate generator for each shape class, I studied how data quantity and representation affect a model that generates across classes.", "uit-research"],
    ] },
  ];
  places.forEach((place) => {
    place.vector = toVector(place.lat, place.lon);
    place.kind = place.entries.every(([kind]) => kind === place.entries[0][0]) ? place.entries[0][0] : "mixed";
  });
  let selected = places[0];
  document.getElementById("atlas-location-count").textContent = `${String(places.length).padStart(2, "0")} LOCATIONS`;
  const buttons = places.map((place) => {
    const button = document.createElement("button");
    button.className = "globe-fly";
    button.type = "button";
    button.textContent = place.name;
    button.dataset.kind = place.kind;
    button.setAttribute("aria-controls", "atlas-details");
    button.addEventListener("click", () => select(place));
    directory.append(button);
    return button;
  });

  const dots = [];
  LAND_GRID.split(",").forEach((row, r) => {
    const lat = 89 - r * 2;
    const step = Math.max(1, Math.round(1 / Math.cos(lat * RAD)));
    for (let c = 0; c < 180; c += step) {
      if ((parseInt(row[c >> 2], 16) >> (3 - (c & 3))) & 1) dots.push(toVector(lat, -179 + c * 2));
    }
  });

  function toVector(lat, lon) {
    const a = lat * RAD;
    const b = lon * RAD;
    return [Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)];
  }

  let lambda = selected.lon;
  let phi = selected.lat;
  let size = 0;
  let dragging = null;
  let frame = 0;
  let markers = [];

  function rotate(v) {
    const l = -lambda * RAD;
    const p = phi * RAD;
    const x = v[0] * Math.cos(l) + v[2] * Math.sin(l);
    const z0 = -v[0] * Math.sin(l) + v[2] * Math.cos(l);
    const y = v[1] * Math.cos(p) - z0 * Math.sin(p);
    const z = v[1] * Math.sin(p) + z0 * Math.cos(p);
    return [x, y, z];
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    size = canvas.clientWidth;
    canvas.width = Math.round(size * ratio);
    canvas.height = Math.round(size * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  }

  function colors() {
    const css = getComputedStyle(canvas);
    return {
      cyan: css.getPropertyValue("--cyan").trim(),
      lime: css.getPropertyValue("--lime").trim(),
      ink: css.getPropertyValue("--ink").trim(),
      panel: css.getPropertyValue("--panel").trim(),
      ocean: css.getPropertyValue("--page").trim(),
      pins: Object.fromEntries(["conference", "industry", "research", "mixed"].map(
        (kind) => [kind, css.getPropertyValue(`--atlas-${kind}`).trim()],
      )),
    };
  }

  function draw() {
    if (!size) return;
    const c = colors();
    const R = size * 0.4;
    const cx = size / 2;
    const cy = size / 2;
    const project = (p) => [cx + p[0] * R, cy - p[1] * R];
    ctx.clearRect(0, 0, size, size);

    const glow = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R * 1.08);
    glow.addColorStop(0, c.panel);
    glow.addColorStop(1, c.ocean);
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = glow;
    ctx.fill();
    ctx.strokeStyle = c.cyan;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.globalAlpha = 0.14;
    ctx.strokeStyle = c.cyan;
    for (let lat = -60; lat <= 60; lat += 30) traceLine((t) => toVector(lat, -180 + t * 360));
    for (let lon = -180; lon < 180; lon += 30) traceLine((t) => toVector(-90 + t * 180, lon));

    function traceLine(at) {
      ctx.beginPath();
      let pen = false;
      for (let i = 0; i <= 72; i += 1) {
        const p = rotate(at(i / 72));
        if (p[2] > 0) {
          const [x, y] = project(p);
          if (pen) ctx.lineTo(x, y); else ctx.moveTo(x, y);
          pen = true;
        } else {
          pen = false;
        }
      }
      ctx.stroke();
    }

    ctx.fillStyle = c.cyan;
    const dotSize = Math.max(1.2, R / 95);
    for (const v of dots) {
      const p = rotate(v);
      if (p[2] <= 0) continue;
      const [x, y] = project(p);
      ctx.globalAlpha = 0.25 + p[2] * 0.7;
      ctx.fillRect(x - dotSize / 2, y - dotSize / 2, dotSize, dotSize);
    }

    ctx.globalAlpha = 1;
    markers = places.flatMap((place) => {
      const surface = rotate(place.vector);
      if (surface[2] <= 0.02) return [];
      const [x, y] = project(surface);
      return [{ place, x, y }];
    });
    for (const { place, x, y } of markers) {
      ctx.fillStyle = c.pins[place.kind];
      ctx.strokeStyle = c.panel;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    const active = markers.find(({ place }) => place === selected);
    if (!active) return;
    ctx.strokeStyle = c.lime;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(active.x, active.y, 9.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.font = "600 12px Cascadia Code, Consolas, monospace";
    const labelWidth = ctx.measureText(selected.name).width + 14;
    const labelX = (size - labelWidth) / 2;
    const labelY = 2;
    ctx.fillStyle = c.panel;
    ctx.fillRect(labelX, labelY, labelWidth, 20);
    ctx.fillStyle = c.ink;
    ctx.fillText(selected.name, labelX + 7, labelY + 14);
  }

  function select(place, announce = true) {
    selected = place;
    const city = `${place.name}, ${place.country}`;
    const index = places.indexOf(place);
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    postcardNumber.textContent = `№ ${String(index + 1).padStart(2, "0")}`;
    landmarkCaption.textContent = place.landmark[0];
    landmarkOutline.setAttribute("d", place.landmark[1]);
    document.getElementById("atlas-city").textContent = city;
    document.getElementById("atlas-coords").textContent =
      `${Math.abs(place.lat).toFixed(2)}° ${place.lat >= 0 ? "N" : "S"} · ${Math.abs(place.lon).toFixed(2)}° ${place.lon >= 0 ? "E" : "W"}`;
    details.replaceChildren(...place.entries.map(([kind, context, title, summary, target]) => {
      const entry = document.createElement("li");
      entry.dataset.kind = kind;
      const meta = document.createElement("p");
      meta.className = "atlas-entry-context";
      meta.textContent = context;
      const heading = document.createElement("h4");
      const link = document.createElement("a");
      link.href = `#${target}`;
      link.textContent = title;
      heading.append(link);
      const paragraph = document.createElement("p");
      paragraph.textContent = summary;
      entry.append(meta, heading, paragraph);
      return entry;
    }));
    if (announce) {
      const count = place.entries.length;
      document.getElementById("atlas-status").textContent = `${city}: ${count} ${count === 1 ? "entry" : "entries"}.`;
      if (ctx) flyTo(place);
    }
  }

  select(selected, false);
  if (!ctx) {
    canvas.closest(".atlas-map").hidden = true;
    return;
  }

  function flyTo(place) {
    cancelAnimationFrame(frame);
    const start = performance.now();
    const l0 = lambda;
    const p0 = phi;
    const dl = ((place.lon - l0) % 360 + 540) % 360 - 180;
    if (reduceMotion.matches) {
      lambda += dl;
      phi = place.lat;
      draw();
      return;
    }
    function tick(now) {
      const t = Math.min(1, (now - start) / 750);
      const eased = 1 - (1 - t) ** 3;
      lambda = l0 + dl * eased;
      phi = p0 + (place.lat - p0) * eased;
      draw();
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }

  function pinAt(event) {
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    let distance = event.pointerType === "touch" ? 22 : 14;
    let pin;
    for (const marker of markers) {
      const offset = Math.hypot(marker.x - x, marker.y - y);
      if (offset >= distance) continue;
      pin = marker.place;
      distance = offset;
    }
    return pin;
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (dragging || event.button !== 0) return;
    cancelAnimationFrame(frame);
    dragging = { id: event.pointerId, x: event.clientX, y: event.clientY, lambda, phi, moved: false };
    canvas.setPointerCapture(event.pointerId);
  });

  canvas.addEventListener("pointermove", (event) => {
    if (!dragging) {
      canvas.classList.toggle("is-over-pin", Boolean(pinAt(event)));
      return;
    }
    if (event.pointerId !== dragging.id) return;
    const dx = event.clientX - dragging.x;
    const dy = event.clientY - dragging.y;
    if (!dragging.moved && Math.hypot(dx, dy) < 6) return;
    dragging.moved = true;
    const degPerPx = 180 / (Math.PI * size * 0.4);
    lambda = dragging.lambda - dx * degPerPx;
    phi = Math.max(-80, Math.min(80, dragging.phi + dy * degPerPx));
    draw();
  });

  canvas.addEventListener("pointerup", (event) => {
    if (event.pointerId !== dragging?.id) return;
    const pin = !dragging.moved && pinAt(event);
    dragging = null;
    if (pin) select(pin);
  });
  canvas.addEventListener("lostpointercapture", (event) => {
    if (event.pointerId === dragging?.id) dragging = null;
  });
  canvas.addEventListener("pointerleave", () => canvas.classList.remove("is-over-pin"));

  canvas.addEventListener("keydown", (event) => {
    const moves = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] };
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      flyTo(selected);
      return;
    }
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    cancelAnimationFrame(frame);
    lambda += move[0];
    phi = Math.max(-80, Math.min(80, phi + move[1]));
    draw();
  });

  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
  window.addEventListener("resize", resize);
  new MutationObserver(() => draw()).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  resize();
})();