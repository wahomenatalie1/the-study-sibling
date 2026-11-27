
/* =========================================
   THE STUDY SIBLINGS
   Main JavaScript
========================================= */

/* 1. MENTORS */

const mentors = [
  "Natalie",
  "Daisy",
  "Yvonne",
  "Alice",
  "Tracy",
  "Saffura",
  "Amina"
];


/* 2. INTEGRATED SCIENCE CURRICULUM

   Grade labels are retained internally.
   Learners browse topics by subject instead.
*/

const lessons = [
  // CHEMISTRY
  {
    id: "g7-mixtures",
    title: "Mixtures",
    subject: "Chemistry",
    grade: "Grade 7",
    description: "Understand mixtures, their properties and separation.",
    outcomes: [
      "Define a mixture.",
      "Identify different types of mixtures.",
      "Describe methods of separating mixtures."
    ],
    notes: "A mixture is formed when two or more substances are combined physically without forming a new substance. The substances retain their individual properties. Mixtures can be separated using physical methods such as filtration, evaporation, decantation and sieving.",
    remember: "Mixtures can be separated using physical methods because their components are not chemically bonded."
  },
  {
    id: "g7-acids",
    title: "Acids, Bases and Indicators",
    subject: "Chemistry",
    grade: "Grade 7",
    description: "Explore acidic and basic substances and indicators.",
    outcomes: [
      "Distinguish acids from bases.",
      "Identify common indicators.",
      "Describe colour changes in indicators."
    ],
    notes: "Acids and bases are different classes of substances. Indicators are substances that change colour depending on whether a solution is acidic, neutral or basic. Litmus is a common indicator: blue litmus turns red in an acidic solution, while red litmus turns blue in a basic solution.",
    remember: "Indicators help us identify the nature of a substance through colour changes."
  },
  {
    id: "g8-elements",
    title: "Elements and Compounds",
    subject: "Chemistry",
    grade: "Grade 8",
    description: "Learn how elements and compounds differ.",
    outcomes: [
      "Define an element.",
      "Define a compound.",
      "Distinguish elements from compounds."
    ],
    notes: "An element is a pure substance made up of only one type of atom. A compound is a pure substance formed when two or more different elements chemically combine in fixed proportions. Water (H₂O) is a compound made from hydrogen and oxygen.",
    remember: "Elements contain one type of atom, while compounds contain chemically combined elements."
  },
  {
    id: "g8-physical-chemical",
    title: "Physical and Chemical Changes",
    subject: "Chemistry",
    grade: "Grade 8",
    description: "Understand the differences between physical and chemical changes.",
    outcomes: [
      "Describe physical changes.",
      "Describe chemical changes.",
      "Give examples of each type."
    ],
    notes: "A physical change affects the form, state or appearance of a substance without producing a new substance. A chemical change produces one or more new substances with different properties. Melting ice is a physical change, while rusting iron is a chemical change.",
    remember: "The formation of a new substance is a key feature of a chemical change."
  },
  {
    id: "g8-fire",
    title: "Classes of Fire",
    subject: "Chemistry",
    grade: "Grade 8",
    description: "Learn about fire classes and appropriate fire safety measures.",
    outcomes: [
      "Identify different classes of fire.",
      "Describe common fire hazards.",
      "Recognise appropriate fire safety measures."
    ],
    notes: "Fires are classified according to the materials burning. Different fire classes require different extinguishing methods. In the commonly used system, Class A involves ordinary solid combustibles, Class B flammable liquids, Class C flammable gases, Class D combustible metals and Class F cooking oils and fats. Electrical fires may be treated separately in some systems.",
    remember: "Never use water on burning electrical equipment or flammable liquids. Follow local fire safety guidance."
  },
  {
    id: "g9-atom",
    title: "Structure of the Atom",
    subject: "Chemistry",
    grade: "Grade 9",
    description: "Explore atomic structure and subatomic particles.",
    outcomes: [
      "Identify the main subatomic particles.",
      "Describe the structure of an atom.",
      "Distinguish protons, neutrons and electrons."
    ],
    notes: "An atom contains a small central nucleus made up of protons and neutrons. Electrons occupy regions around the nucleus. Protons have a positive charge, electrons have a negative charge and neutrons have no electrical charge.",
    remember: "The number of protons determines the atomic number of an element."
  },
  {
    id: "g9-metals",
    title: "Metals and Alloys",
    subject: "Chemistry",
    grade: "Grade 9",
    description: "Discover the properties and uses of metals and alloys.",
    outcomes: [
      "Describe common properties of metals.",
      "Explain what an alloy is.",
      "Identify uses of selected alloys."
    ],
    notes: "Metals generally conduct heat and electricity, are malleable and are often lustrous. An alloy is a mixture containing a metal and one or more other elements. Alloys are often designed to improve properties such as strength and resistance to corrosion.",
    remember: "Brass is an alloy of copper and zinc; steel is mainly iron with carbon."
  },
  {
    id: "g9-water-hardness",
    title: "Water Hardness",
    subject: "Chemistry",
    grade: "Grade 9",
    description: "Understand hard water, soft water and their effects.",
    outcomes: [
      "Distinguish hard water from soft water.",
      "Identify causes of water hardness.",
      "Describe methods of softening hard water."
    ],
    notes: "Hard water contains dissolved calcium and magnesium ions. It does not form lather easily with soap and may produce scum. Temporary hardness can be removed by boiling, while permanent hardness requires other treatment methods such as ion exchange.",
    remember: "Calcium and magnesium ions are the main causes of water hardness."
  },

  // BIOLOGY
  {
    id: "g7-reproduction",
    title: "Human Reproductive System",
    subject: "Biology",
    grade: "Grade 7",
    description: "Explore the structures and functions of the reproductive system.",
    outcomes: [
      "Identify major reproductive organs.",
      "Describe their functions.",
      "Understand the role of the reproductive system."
    ],
    notes: "The human reproductive system consists of organs involved in reproduction. The male reproductive system produces and transports sperm. The female reproductive system produces ova and provides the environment for fertilisation and development of a baby.",
    remember: "The reproductive system enables human reproduction."
  },
  {
    id: "g7-excretory",
    title: "Human Excretory System",
    subject: "Biology",
    grade: "Grade 7",
    description: "Learn how the body removes metabolic waste.",
    outcomes: [
      "Define excretion.",
      "Identify organs involved in excretion.",
      "Explain the role of the kidneys."
    ],
    notes: "Excretion is the removal of metabolic waste products from the body. The kidneys filter blood and help remove urea, excess salts and water by producing urine. The lungs remove carbon dioxide and the skin removes small amounts of waste through sweat.",
    remember: "The kidneys are important organs of the urinary system and help regulate the composition of body fluids."
  },
  {
    id: "g8-cell",
    title: "The Cell",
    subject: "Biology",
    grade: "Grade 8",
    description: "Discover the basic structural and functional unit of life.",
    outcomes: [
      "Define a cell.",
      "Identify basic cell structures.",
      "Compare plant and animal cells."
    ],
    notes: "A cell is the basic structural and functional unit of life. The cell membrane controls movement of substances into and out of the cell. The cytoplasm is where many cellular reactions occur. The nucleus contains genetic material. Plant cells also have a cell wall, chloroplasts in photosynthetic tissues and a large permanent vacuole.",
    remember: "All living organisms are made up of one or more cells."
  },
  {
    id: "g8-cell-transport",
    title: "Movement of Materials In and Out of the Cell",
    subject: "Biology",
    grade: "Grade 8",
    description: "Understand diffusion, osmosis and active transport.",
    outcomes: [
      "Define diffusion.",
      "Explain osmosis.",
      "Distinguish passive from active transport."
    ],
    notes: "Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration. Osmosis is the net movement of water molecules through a selectively permeable membrane from a region of higher water potential to lower water potential. Active transport moves substances against a concentration gradient using energy.",
    remember: "Diffusion and osmosis are passive processes, while active transport requires energy."
  },
  {
    id: "g8-human-reproduction",
    title: "Reproduction in Human Beings",
    subject: "Biology",
    grade: "Grade 8",
    description: "Explore fertilisation and development in humans.",
    outcomes: [
      "Explain fertilisation.",
      "Describe early development.",
      "Identify the role of reproductive organs."
    ],
    notes: "Human reproduction involves the fusion of a male gamete (sperm) and a female gamete (ovum) during fertilisation. Fertilisation normally occurs in the fallopian tube. The resulting zygote divides and develops as it moves towards the uterus, where implantation may occur.",
    remember: "Fertilisation is the fusion of male and female gametes to form a zygote."
  },
  {
    id: "g9-plant-nutrition",
    title: "Nutrition in Plants",
    subject: "Biology",
    grade: "Grade 9",
    description: "Understand how green plants manufacture food.",
    outcomes: [
      "Define photosynthesis.",
      "Identify requirements for photosynthesis.",
      "Describe the importance of photosynthesis."
    ],
    notes: "Photosynthesis is the process by which green plants use light energy absorbed by chlorophyll to manufacture glucose from carbon dioxide and water, releasing oxygen. Light, chlorophyll, water and carbon dioxide are important requirements.",
    remember: "Photosynthesis converts light energy into chemical energy stored in organic substances."
  },
  {
    id: "g9-animal-nutrition",
    title: "Nutrition in Animals",
    subject: "Biology",
    grade: "Grade 9",
    description: "Explore feeding and digestion in animals.",
    outcomes: [
      "Identify modes of nutrition in animals.",
      "Describe the stages of nutrition.",
      "Explain the importance of digestion."
    ],
    notes: "Animals obtain nutrients by consuming other organisms or organic material. Nutrition involves ingestion, digestion, absorption, assimilation and egestion. Digestion breaks large, complex food molecules into smaller molecules that can be absorbed.",
    remember: "Digestion makes food substances small enough to be absorbed and used by the body."
  },
  {
    id: "g9-plant-reproduction",
    title: "Reproduction in Plants",
    subject: "Biology",
    grade: "Grade 9",
    description: "Understand sexual and asexual reproduction in plants.",
    outcomes: [
      "Identify reproductive structures in flowering plants.",
      "Explain pollination.",
      "Distinguish pollination from fertilisation."
    ],
    notes: "Flowering plants reproduce sexually through the production and fusion of male and female gametes. Pollination is the transfer of pollen grains from anther to stigma. Fertilisation occurs when the male gamete fuses with the female gamete in the ovule.",
    remember: "Pollination is not the same as fertilisation."
  },
  {
    id: "g9-interdependence",
    title: "The Interdependence of Life",
    subject: "Biology",
    grade: "Grade 9",
    description: "Explore relationships between organisms and their environment.",
    outcomes: [
      "Explain interdependence.",
      "Identify food chains and food webs.",
      "Describe ecological relationships."
    ],
    notes: "Organisms depend on one another and on their environment for survival. Food chains show the transfer of energy between organisms. Food webs show interconnected feeding relationships. Organisms may also interact through competition, predation, mutualism and parasitism.",
    remember: "Changes in one part of an ecosystem can affect other organisms."
  },

  // PHYSICS
  {
    id: "g7-electricity",
    title: "Electrical Energy",
    subject: "Physics",
    grade: "Grade 7",
    description: "Explore electrical energy and simple circuits.",
    outcomes: [
      "Identify sources of electrical energy.",
      "Identify basic circuit components.",
      "Explain the importance of electrical safety."
    ],
    notes: "Electrical energy is associated with the movement or presence of electric charges. A simple electric circuit requires a complete conducting path, a source of electrical energy and suitable components. Electrical safety includes avoiding exposed wires and never handling electrical equipment with wet hands.",
    remember: "An open circuit does not provide a complete path for current."
  },
  {
    id: "g7-magnetism",
    title: "Magnetism",
    subject: "Physics",
    grade: "Grade 7",
    description: "Discover magnets, magnetic poles and magnetic materials.",
    outcomes: [
      "Identify magnetic materials.",
      "Describe the behaviour of magnetic poles.",
      "Explain magnetic attraction and repulsion."
    ],
    notes: "Magnets produce magnetic fields. Every magnet has a north pole and a south pole. Like poles repel, while unlike poles attract. Iron, nickel and cobalt are examples of magnetic materials.",
    remember: "Like poles repel; unlike poles attract."
  },
  {
    id: "g8-energy",
    title: "Transformation of Energy",
    subject: "Physics",
    grade: "Grade 8",
    description: "Explore how energy changes from one form to another.",
    outcomes: [
      "Identify forms of energy.",
      "Explain energy transformations.",
      "Give everyday examples."
    ],
    notes: "Energy can exist in different forms, including chemical, electrical, thermal, kinetic, potential, light and sound energy. Energy transformations occur when energy changes from one form to another. For example, an electric bulb transforms electrical energy mainly into light and thermal energy.",
    remember: "Energy is conserved: it cannot be created or destroyed, only transferred or transformed."
  },
  {
    id: "g8-pressure",
    title: "Pressure",
    subject: "Physics",
    grade: "Grade 8",
    description: "Understand pressure in solids, liquids and gases.",
    outcomes: [
      "Define pressure.",
      "Relate pressure to force and area.",
      "Describe pressure in fluids."
    ],
    notes: "Pressure is force acting per unit area. It is calculated using P = F/A. For a given force, pressure increases when the area over which the force acts decreases. Liquid pressure generally increases with depth.",
    remember: "The SI unit of pressure is the pascal (Pa)."
  },
  {
    id: "g9-mirrors",
    title: "Curved Mirrors",
    subject: "Physics",
    grade: "Grade 9",
    description: "Explore image formation by concave and convex mirrors.",
    outcomes: [
      "Distinguish concave from convex mirrors.",
      "Identify basic mirror terms.",
      "Describe image characteristics."
    ],
    notes: "A concave mirror has a reflecting surface that curves inward and can form real or virtual images depending on object position. A convex mirror curves outward and produces virtual, upright and diminished images. Convex mirrors provide a wide field of view.",
    remember: "Convex mirrors are commonly used as vehicle side mirrors."
  },
  {
    id: "g9-waves",
    title: "Waves",
    subject: "Physics",
    grade: "Grade 9",
    description: "Understand wave properties and energy transfer.",
    outcomes: [
      "Define a wave.",
      "Identify wavelength, frequency and amplitude.",
      "Distinguish transverse from longitudinal waves."
    ],
    notes: "A wave is a disturbance that transfers energy from one place to another. Important wave properties include wavelength, frequency, amplitude and speed. In transverse waves, particles vibrate perpendicular to the direction of wave travel. In longitudinal waves, particles vibrate parallel to the direction of wave travel.",
    remember: "Waves transfer energy without requiring an overall transfer of matter."
  },

  // SCIENTIFIC INVESTIGATION
  {
    id: "g7-introduction",
    title: "Introduction to Integrated Science",
    subject: "Scientific Investigation",
    grade: "Grade 7",
    description: "Discover scientific thinking and the study of the natural world.",
    outcomes: [
      "Explain what Integrated Science means.",
      "Identify scientific skills.",
      "Describe the importance of science in everyday life."
    ],
    notes: "Integrated Science combines ideas and skills from different scientific disciplines to help learners understand the natural world. Scientific skills include observation, measurement, classification, prediction, experimentation and communication.",
    remember: "Science involves asking questions, collecting evidence and drawing conclusions."
  },
  {
    id: "g7-lab-safety",
    title: "Laboratory Safety",
    subject: "Scientific Investigation",
    grade: "Grade 7",
    description: "Learn how to work safely in a science laboratory.",
    outcomes: [
      "Identify common laboratory hazards.",
      "Recognise safety symbols.",
      "Describe safe laboratory practices."
    ],
    notes: "Laboratory safety involves following instructions, wearing appropriate protective equipment, handling chemicals carefully and reporting accidents immediately. Never taste chemicals or carry out unauthorised experiments.",
    remember: "Always follow your teacher's instructions and laboratory safety rules."
  },
  {
    id: "g7-apparatus",
    title: "Laboratory Apparatus and Instruments",
    subject: "Scientific Investigation",
    grade: "Grade 7",
    description: "Identify common laboratory tools and their uses.",
    outcomes: [
      "Identify common laboratory apparatus.",
      "Explain the uses of selected instruments.",
      "Choose suitable apparatus for measurements."
    ],
    notes: "Laboratory apparatus are tools used to carry out experiments and measurements. A measuring cylinder measures liquid volume, a thermometer measures temperature, a balance measures mass and a beaker holds or mixes substances.",
    remember: "Choose apparatus according to the measurement or experiment required."
  }
];


/* 3. QUIZ QUESTIONS */

const questions = [
  {
    question: "Which method can be used to separate an insoluble solid from a liquid?",
    options: ["Filtration", "Evaporation", "Distillation", "Melting"],
    answer: 0,
    explanation: "Filtration separates an insoluble solid from a liquid using a filter."
  },
  {
    question: "Which organ is mainly responsible for filtering blood and producing urine?",
    options: ["Lungs", "Kidneys", "Heart", "Stomach"],
    answer: 1,
    explanation: "The kidneys filter blood and help remove waste through urine."
  },
  {
    question: "Which subatomic particle has a negative charge?",
    options: ["Proton", "Neutron", "Electron", "Nucleus"],
    answer: 2,
    explanation: "Electrons carry a negative electrical charge."
  },
  {
    question: "What is the transfer of pollen from anther to stigma called?",
    options: ["Fertilisation", "Pollination", "Germination", "Respiration"],
    answer: 1,
    explanation: "Pollination is the transfer of pollen from anther to stigma."
  },
  {
    question: "What is the SI unit of pressure?",
    options: ["Newton", "Joule", "Watt", "Pascal"],
    answer: 3,
    explanation: "Pressure is measured in pascals (Pa)."
  },
  {
    question: "Which type of mirror provides a wide field of view?",
    options: ["Concave", "Plane", "Convex", "None"],
    answer: 2,
    explanation: "Convex mirrors provide a wide field of view."
  },
  {
    question: "Which process moves water through a selectively permeable membrane?",
    options: ["Osmosis", "Digestion", "Combustion", "Evaporation"],
    answer: 0,
    explanation: "Osmosis is the net movement of water through a selectively permeable membrane."
  }
];


/* 4. LOCAL STORAGE */

function getStored(key, fallback = []) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error("Could not read saved data:", error);
    return fallback;
  }
}

function saveStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Could not save data:", error);
    alert("Your browser could not save this information.");
  }
}

let completedLessons = getStored("ss_completed", []);
let quizScores = getStored("ss_quiz_scores", []);
let enrollments = getStored("ss_enrollments", []);
let mentorRequests = getStored("ss_requests", []);


/* 5. PAGE NAVIGATION */

const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll(".nav-link");

function showPage(pageId) {
  const target = document.getElementById(pageId);

  if (!target) return;

  pages.forEach(page => page.classList.remove("active"));
  target.classList.add("active");

  navLinks.forEach(link => {
    link.classList.toggle("active", link.dataset.page === pageId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (pageId === "progress") renderProgress();
  if (pageId === "parent") renderParent();
  if (pageId === "admin") renderAdmin();
  if (pageId === "dashboard") updateDashboard();
}

navLinks.forEach(link => {
  link.addEventListener("click", () => showPage(link.dataset.page));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.go));
});

document.querySelectorAll("[data-subject]").forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.subject;
    document.querySelectorAll(".filter-btn").forEach(filter => {
      filter.classList.toggle("active", filter.dataset.filter === currentFilter);
    });
    renderLessons();
    showPage("lessons");
  });
});


/* 6. ROLE SWITCH */

const roleSelect = document.getElementById("roleSelect");

roleSelect.addEventListener("change", () => {
  const role = roleSelect.value;

  if (role === "student") showPage("dashboard");
  if (role === "parent") showPage("parent");
  if (role === "mentor") showPage("admin");
});


/* 7. LESSON DISPLAY */

let currentFilter = "All";
let currentLesson = null;

function renderLessons() {
  const grid = document.getElementById("lessonGrid");
  const search = document.getElementById("lessonSearch").value.toLowerCase();

  const filtered = lessons.filter(lesson => {
    const matchesSubject =
      currentFilter === "All" || lesson.subject === currentFilter;

    const matchesSearch =
      lesson.title.toLowerCase().includes(search) ||
      lesson.description.toLowerCase().includes(search) ||
      lesson.grade.toLowerCase().includes(search);

    return matchesSubject && matchesSearch;
  });

  document.getElementById("topicCount").textContent =
    `${filtered.length} topic${filtered.length === 1 ? "" : "s"}`;

  if (filtered.length === 0) {
    grid.innerHTML = "<p>No matching topics found. Try another search.</p>";
    return;
  }

  grid.innerHTML = filtered.map(lesson => {
    const completed = completedLessons.includes(lesson.id);

    return `
      <article class="lesson-card">
        <span class="pill">${lesson.subject}</span>
        <span class="grade-label">${lesson.grade}</span>
        <h3>${lesson.title}</h3>
        <p>${lesson.description}</p>
        ${completed ? '<span class="completed-tag">✓ Completed</span>' : ""}
        <br>
        <button class="btn btn-primary" data-open-lesson="${lesson.id}">
          Open lesson →
        </button>
      </article>
    `;
  }).join("");
}

document.getElementById("subjectFilters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  currentFilter = button.dataset.filter;

  document.querySelectorAll(".filter-btn").forEach(filter => {
    filter.classList.toggle("active", filter === button);
  });

  renderLessons();
});

document.getElementById("lessonSearch").addEventListener("input", renderLessons);


/* 8. OPEN LESSON MODAL */

const modal = document.getElementById("lessonModal");

document.getElementById("lessonGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-open-lesson]");
  if (!button) return;

  const lesson = lessons.find(item => item.id === button.dataset.openLesson);
  if (!lesson) return;

  currentLesson = lesson;

  document.getElementById("modalSubject").textContent = lesson.subject;
  document.getElementById("modalGrade").textContent = lesson.grade;
  document.getElementById("modalTitle").textContent = lesson.title;
  document.getElementById("modalDescription").textContent = lesson.description;
  document.getElementById("modalNotes").textContent = lesson.notes;
  document.getElementById("modalRemember").textContent = lesson.remember;

  document.getElementById("modalOutcomes").innerHTML =
    lesson.outcomes.map(outcome => `<li>${outcome}</li>`).join("");

  const isComplete = completedLessons.includes(lesson.id);

  document.getElementById("completeLesson").textContent =
    isComplete ? "✓ Lesson completed" : "Mark lesson as complete";

  document.getElementById("completeLesson").disabled = isComplete;

  document.getElementById("modalFeedback").textContent =
    isComplete ? "You have already completed this lesson." : "";

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
});

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

document.getElementById("closeModal").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

document.getElementById("completeLesson").addEventListener("click", () => {
  if (!currentLesson) return;

  if (!completedLessons.includes(currentLesson.id)) {
    completedLessons.push(currentLesson.id);
    saveStored("ss_completed", completedLessons);
  }

  document.getElementById("completeLesson").textContent = "✓ Lesson completed";
  document.getElementById("completeLesson").disabled = true;
  document.getElementById("modalFeedback").textContent =
    "Great work! Your progress has been updated.";

  renderLessons();
  updateDashboard();
});


/* 9. QUIZ FUNCTIONALITY */

let questionIndex = 0;
let selectedAnswer = null;
let correctAnswers = 0;
let quizFinished = false;

function renderQuestion() {
  const question = questions[questionIndex];

  selectedAnswer = null;
  quizFinished = false;

  document.getElementById("quizProgress").textContent =
    `Question ${questionIndex + 1} of ${questions.length}`;

  document.getElementById("questionText").textContent = question.question;
  document.getElementById("quizFeedback").textContent = "";
  document.getElementById("quizResult").textContent = "";

  document.getElementById("nextQuestion").disabled = true;

  document.getElementById("answerOptions").innerHTML =
    question.options.map((option, index) => `
      <button class="answer-option" data-answer="${index}">
        ${String.fromCharCode(65 + index)}. ${option}
      </button>
    `).join("");
}

document.getElementById("answerOptions").addEventListener("click", event => {
  const button = event.target.closest("[data-answer]");

  if (!button || selectedAnswer !== null || quizFinished) return;

  selectedAnswer = Number(button.dataset.answer);

  const question = questions[questionIndex];
  const isCorrect = selectedAnswer === question.answer;

  if (isCorrect) correctAnswers++;

  document.querySelectorAll(".answer-option").forEach(option => {
    const answer = Number(option.dataset.answer);

    option.disabled = true;

    if (answer === question.answer) {
      option.classList.add("correct");
    } else if (answer === selectedAnswer) {
      option.classList.add("wrong");
    }
  });

  document.getElementById("quizFeedback").textContent =
    (isCorrect ? "Correct! " : "Not quite. ") + question.explanation;

  document.getElementById("nextQuestion").disabled = false;
});

document.getElementById("nextQuestion").addEventListener("click", () => {
  if (selectedAnswer === null || quizFinished) return;

  if (questionIndex < questions.length - 1) {
    questionIndex++;
    renderQuestion();
  } else {
    finishQuiz();
  }
});

function finishQuiz() {
  quizFinished = true;

  const percentage = Math.round((correctAnswers / questions.length) * 100);

  quizScores.push({
    score: correctAnswers,
    total: questions.length,
    percentage,
    date: new Date().toISOString()
  });

  saveStored("ss_quiz_scores", quizScores);

  document.getElementById("quizResult").textContent =
    `Quiz complete! You scored ${correctAnswers}/${questions.length} (${percentage}%).`;

  document.getElementById("nextQuestion").disabled = true;
  document.getElementById("quizProgress").textContent = "Quiz completed";

  updateDashboard();
}

document.getElementById("restartQuiz").addEventListener("click", () => {
  questionIndex = 0;
  correctAnswers = 0;
  selectedAnswer = null;
  quizFinished = false;
  renderQuestion();
});


/* 10. PROGRESS TRACKING */

function getCompletionPercentage() {
  return lessons.length
    ? Math.round((completedLessons.length / lessons.length) * 100)
    : 0;
}

function getAverageScore() {
  if (!quizScores.length) return 0;

  const total = quizScores.reduce((sum, item) => sum + item.percentage, 0);

  return Math.round(total / quizScores.length);
}

function updateDashboard() {
  document.getElementById("completedCount").textContent =
    completedLessons.length;

  document.getElementById("quizCount").textContent =
    quizScores.length;

  document.getElementById("progressPercent").textContent =
    getCompletionPercentage() + "%";
}

function renderProgress() {
  const percentage = getCompletionPercentage();

  document.getElementById("progressLessons").textContent =
    completedLessons.length;

  document.getElementById("progressQuizzes").textContent =
    quizScores.length;

  document.getElementById("averageScore").textContent =
    getAverageScore() + "%";

  document.getElementById("progressBar").style.width =
    percentage + "%";

  document.getElementById("progressDescription").textContent =
    `You have completed ${completedLessons.length} out of ${lessons.length} available topics (${percentage}%).`;

  const completed = lessons.filter(lesson =>
    completedLessons.includes(lesson.id)
  );

  document.getElementById("completedList").innerHTML =
    completed.length
      ? completed.map(lesson => `
          <div class="simple-list-item">
            <strong>${lesson.title}</strong>
            <span class="grade-label">${lesson.grade} · ${lesson.subject}</span>
            <span class="completed-tag">✓ Completed</span>
          </div>
        `).join("")
      : "No completed lessons yet. Start exploring your lessons!";
}


/* 11. DISPLAY MENTORS */

function renderMentors() {
  document.getElementById("mentorGrid").innerHTML =
    mentors.map((mentor, index) => `
      <article class="mentor-card">
        <div class="mentor-avatar">${mentor.charAt(0)}</div>
        <h3>${mentor}</h3>
        <p>Study Siblings Mentor</p>
      </article>
    `).join("");

  const select = document.getElementById("preferredMentor");

  mentors.forEach(mentor => {
    const option = document.createElement("option");
    option.value = mentor;
    option.textContent = mentor;
    select.appendChild(option);
  });
}


/* 12. MENTOR REQUEST FORM */

document.getElementById("mentorRequestForm").addEventListener("submit", event => {
  event.preventDefault();

  const request = {
    id: Date.now(),
    student: document.getElementById("requestStudent").value.trim(),
    grade: document.getElementById("requestGrade").value,
    subject: document.getElementById("requestSubject").value,
    topic: document.getElementById("requestTopic").value.trim(),
    mentor: document.getElementById("preferredMentor").value,
    message: document.getElementById("requestMessage").value.trim(),
    status: "Pending",
    date: new Date().toISOString()
  };

  if (!request.student || !request.grade || !request.subject || !request.topic) {
    return;
  }

  mentorRequests.push(request);
  saveStored("ss_requests", mentorRequests);

  document.getElementById("requestFeedback").textContent =
    "Your mentor request has been submitted successfully!";

  event.target.reset();
  renderAdmin();
});


/* 13. ENROLLMENT FORM */

document.getElementById("enrollmentForm").addEventListener("submit", event => {
  event.preventDefault();

  const enrollment = {
    id: Date.now(),
    student: document.getElementById("studentName").value.trim(),
    grade: document.getElementById("studentGrade").value,
    parent: document.getElementById("parentName").value.trim(),
    contact: document.getElementById("parentContact").value.trim(),
    interest: document.getElementById("enrollmentInterest").value,
    date: new Date().toISOString()
  };

  if (!enrollment.student || !enrollment.grade ||
      !enrollment.parent || !enrollment.contact || !enrollment.interest) {
    return;
  }

  enrollments.push(enrollment);
  saveStored("ss_enrollments", enrollments);

  document.getElementById("enrollmentFeedback").textContent =
    "Enrollment submitted successfully! Thank you for joining us.";

  event.target.reset();
  renderParent();
  renderAdmin();
});


/* 14. PARENT DASHBOARD */

function renderParent() {
  const container = document.getElementById("parentEnrollments");

  if (!enrollments.length) {
    container.textContent = "No enrollment records available yet.";
  } else {
    container.innerHTML = enrollments.map(item => `
      <div class="simple-list-item">
        <strong>${item.student}</strong>
        <p>${item.grade} · Support area: ${item.interest}</p>
      </div>
    `).join("");
  }

  document.getElementById("parentProgress").textContent =
    `${completedLessons.length} lessons completed and ${quizScores.length} quizzes attempted on this device.`;
}


/* 15. MENTOR / ADMIN DASHBOARD */

function renderAdmin() {
  document.getElementById("adminEnrollmentCount").textContent =
    enrollments.length;

  document.getElementById("adminRequestCount").textContent =
    mentorRequests.length;

  document.getElementById("pendingCount").textContent =
    mentorRequests.filter(request => request.status === "Pending").length;

  const requestContainer = document.getElementById("adminRequests");

  requestContainer.innerHTML = mentorRequests.length
    ? [...mentorRequests].reverse().map(request => `
      <article class="request-item">
        <h3>${request.student} · ${request.grade}</h3>
        <p><strong>Subject:</strong> ${request.subject}</p>
        <p><strong>Topic:</strong> ${request.topic}</p>
        <p><strong>Preferred mentor:</strong> ${request.mentor}</p>
        <p><strong>Additional message:</strong> ${request.message || "None"}</p>
        <p><strong>Status:</strong> ${request.status}</p>
        <select data-request-status="${request.id}" aria-label="Update request status">
          <option ${request.status === "Pending" ? "selected" : ""}>Pending</option>
          <option ${request.status === "Accepted" ? "selected" : ""}>Accepted</option>
          <option ${request.status === "Declined" ? "selected" : ""}>Declined</option>
        </select>
      </article>
    `).join("")
    : "<p>No mentor requests received yet.</p>";

  const enrollmentContainer = document.getElementById("adminEnrollments");

  enrollmentContainer.innerHTML = enrollments.length
    ? [...enrollments].reverse().map(item => `
      <article class="request-item">
        <h3>${item.student}</h3>
        <p><strong>Grade:</strong> ${item.grade}</p>
        <p><strong>Parent:</strong> ${item.parent}</p>
        <p><strong>Contact:</strong> ${item.contact}</p>
        <p><strong>Support area:</strong> ${item.interest}</p>
      </article>
    `).join("")
    : "<p>No enrollment records yet.</p>";
}

document.getElementById("adminRequests").addEventListener("change", event => {
  const select = event.target.closest("[data-request-status]");
  if (!select) return;

  const request = mentorRequests.find(item =>
    item.id === Number(select.dataset.requestStatus)
  );

  if (!request) return;

  request.status = select.value;
  saveStored("ss_requests", mentorRequests);
  renderAdmin();
});


/* 16. START THE WEBSITE */

renderLessons();
renderMentors();
renderQuestion();
updateDashboard();
renderProgress();
renderParent();
renderAdmin();
