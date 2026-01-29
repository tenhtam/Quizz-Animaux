const groups = [
  "oiseau",
  "mammifère",
  "crocodilien",
  "chélonien",
  "squamate",
  "lissamphibien",
  "actinoptérygien",
  "chondrichtyen",
  "insecte",
  "arachnide",
  "crustacé",
  "myriapode",
  "gastéropode",
  "bivalve",
  "céphalopode",
  "échinoderme",
  "cnidaire",
  "annélide"
];
const animals = [
  { name: "chien", group: "mammifère" },
  { name: "chat", group: "mammifère" },
  { name: "éléphant", group: "mammifère" },
  { name: "pigeon", group: "oiseau" },
  { name: "aigle", group: "oiseau" },
  { name: "crocodile", group: "crocodilien" },
  { name: "tortue", group: "chélonien" },
  { name: "serpent", group: "squamate" },
  { name: "lézard", group: "squamate" },
  { name: "grenouille", group: "lissamphibien" },
  { name: "crapaud", group: "lissamphibien" },
  { name: "thon", group: "actinoptérygien" },
  { name: "brochet", group: "actinoptérygien" },
  { name: "requin", group: "chondrichtyen" },
  { name: "papillon", group: "insecte" },
  { name: "fourmi", group: "insecte" },
  { name: "araignée", group: "arachnide" },
  { name: "crabe", group: "crustacé" },
  { name: "crevette", group: "crustacé" },
  { name: "mille-pattes", group: "myriapode" },
  { name: "escargot", group: "gastéropode" },
  { name: "moule", group: "bivalve" },
  { name: "pieuvre", group: "céphalopode" },
  { name: "étoile de mer", group: "échinoderme" },
  { name: "méduse", group: "cnidaire" },
  { name: "ver de terre", group: "annélide" }
];
let score = 0;
let currentAnimal;
let remaining = [...animals];

const animalEl = document.getElementById("animal");
const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");

function nextQuestion() {
  feedbackEl.textContent = "";
  nextBtn.disabled = true;
  choicesEl.innerHTML = "";

  currentAnimal = remaining.splice(
    Math.floor(Math.random() * remaining.length), 1
  )[0];

  animalEl.textContent = `🐾 ${currentAnimal.name}`;

  shuffle(groups).forEach(group => {
    const btn = document.createElement("button");
    btn.textContent = group;
    btn.onclick = () => checkAnswer(btn, group);
    choicesEl.appendChild(btn);
  });

  scoreEl.textContent = `Score : ${score}`;
}

function checkAnswer(button, answer) {
  const buttons = choicesEl.querySelectorAll("button");
  buttons.forEach(b => b.disabled = true);

  if (answer === currentAnimal.group) {
    button.classList.add("correct");
    feedbackEl.textContent = "✅ Correct !";
    score++;
  } else {
    button.classList.add("wrong");
    feedbackEl.textContent =
      `❌ Faux — réponse : ${currentAnimal.group}`;
  }

  nextBtn.disabled = false;
}

nextBtn.onclick = () => {
  if (remaining.length > 0) {
    nextQuestion();
  } else {
    endQuiz();
  }
};

function endQuiz() {
  animalEl.textContent = "Quiz terminé 🎉";
  choicesEl.innerHTML = "";
  feedbackEl.textContent = "";
  scoreEl.textContent = `Score final : ${score} / ${animals.length}`;
  nextBtn.style.display = "none";
}

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

nextQuestion();
