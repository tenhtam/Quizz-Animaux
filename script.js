const groups = [
  "oiseau", "mammifère", "crocodilien", "chélonien", "squamate", "lissamphibien",
  "actinoptérygien", "chondrichtyen", "insecte", "arachnide", "crustacé", "myriapode",
  "gastéropode", "bivalve", "céphalopode", "échinoderme", "cnidaire", "annélide"
];
const animals = [
  { name: "chien", group: "mammifère" }, { name: "chat", group: "mammifère" },
  { name: "éléphant", group: "mammifère" }, { name: "pigeon", group: "oiseau" },
  { name: "aigle", group: "oiseau" }, { name: "crocodile", group: "crocodilien" },
  { name: "tortue", group: "chélonien" }, { name: "serpent", group: "squamate" },
  { name: "lézard", group: "squamate" }, { name: "grenouille", group: "lissamphibien" },
  { name: "crapaud", group: "lissamphibien" }, { name: "thon", group: "actinoptérygien" },
  { name: "brochet", group: "actinoptérygien" }, { name: "requin", group: "chondrichtyen" },
  { name: "papillon", group: "insecte" }, { name: "fourmi", group: "insecte" },
  { name: "araignée", group: "arachnide" }, { name: "crabe", group: "crustacé" },
  { name: "crevette", group: "crustacé" }, { name: "mille-pattes", group: "myriapode" },
  { name: "escargot", group: "gastéropode" }, { name: "moule", group: "bivalve" },
  { name: "pieuvre", group: "céphalopode" }, { name: "étoile de mer", group: "échinoderme" },
  { name: "méduse", group: "cnidaire" }, { name: "ver de terre", group: "annélide" }
];

let score = 0;
let currentAnimal;
let remaining = [];
let answered = false;
let isFinished = false;

const animalEl = document.getElementById("animal");
const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");

function startQuiz() {
  score = 0;
  remaining = shuffle(animals);
  answered = false;
  isFinished = false;
  nextBtn.textContent = "Animal suivant";
  scoreEl.textContent = "Score : 0 / " + animals.length;
  nextQuestion();
}

function nextQuestion() {
  if (remaining.length === 0) {
    endQuiz();
    return;
  }

  answered = false;
  feedbackEl.textContent = "";
  nextBtn.disabled = true;
  currentAnimal = remaining.pop();
  animalEl.textContent = "🐾 " + currentAnimal.name;
  scoreEl.textContent = "Question " + (animals.length - remaining.length) + " / " + animals.length + " — Score : " + score;
  choicesEl.replaceChildren();

  const distractors = shuffle(groups.filter(group => group !== currentAnimal.group)).slice(0, 3);
  shuffle([currentAnimal.group, ...distractors]).forEach(group => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-button";
    button.textContent = group;
    button.addEventListener("click", () => checkAnswer(button, group));
    choicesEl.appendChild(button);
  });
}

function checkAnswer(button, answer) {
  if (answered) return;
  answered = true;
  choicesEl.querySelectorAll("button").forEach(choice => {
    choice.disabled = true;
  });

  if (answer === currentAnimal.group) {
    button.classList.add("correct");
    feedbackEl.textContent = "✅ Correct !";
    score++;
  } else {
    button.classList.add("wrong");
    feedbackEl.textContent = "❌ Faux — réponse : " + currentAnimal.group;
  }

  scoreEl.textContent = "Question " + (animals.length - remaining.length) + " / " + animals.length + " — Score : " + score;
  nextBtn.disabled = false;
  nextBtn.focus();
}

function endQuiz() {
  isFinished = true;
  currentAnimal = undefined;
  animalEl.textContent = "Quiz terminé 🎉";
  choicesEl.replaceChildren();
  feedbackEl.textContent = "Score final : " + score + " / " + animals.length;
  scoreEl.textContent = "Toutes les questions sont terminées.";
  nextBtn.textContent = "Rejouer";
  nextBtn.disabled = false;
  nextBtn.focus();
}

nextBtn.addEventListener("click", () => {
  if (isFinished) {
    startQuiz();
  } else {
    nextQuestion();
  }
});

function shuffle(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

startQuiz();
