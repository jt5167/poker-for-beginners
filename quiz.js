/*
  Poker for Beginners: "Which Hand Wins?" quiz
  Generative AI note: this script was written with help from Claude (Anthropic),
  then reviewed and published by Bailey Tang. See the submitted prompt screenshots.
*/

// ----- DOM queries -----
var questionText = document.getElementById("quiz-question");
var choiceA = document.getElementById("choice-a");
var choiceB = document.getElementById("choice-b");
var feedback = document.getElementById("quiz-feedback");
var scoreText = document.getElementById("quiz-score");
var totalText = document.getElementById("quiz-total");
var nextButton = document.getElementById("quiz-next");

// ----- Quiz questions: "a" and "b" are hands, "answer" is the winner -----
var questions = [
  { a: "Flush", b: "Straight", answer: "a", why: "A flush beats a straight." },
  { a: "Two pair", b: "Three of a kind", answer: "b", why: "Three of a kind beats two pair." },
  { a: "Full house", b: "Flush", answer: "a", why: "A full house beats a flush." },
  { a: "One pair", b: "High card", answer: "a", why: "Any pair beats a high card." },
  { a: "Straight", b: "Three of a kind", answer: "a", why: "A straight beats three of a kind." },
  { a: "Four of a kind", b: "Straight flush", answer: "b", why: "A straight flush beats four of a kind." },
  { a: "Full house", b: "Four of a kind", answer: "b", why: "Four of a kind beats a full house." },
  { a: "Two pair", b: "One pair", answer: "a", why: "Two pair beats one pair." }
];

var current = 0;
var score = 0;
var answered = 0;

// ----- Shows the current question (updates page content) -----
function showQuestion() {
  var q = questions[current];
  questionText.textContent = "Question " + (current + 1) + " of " + questions.length + ": " + q.a + " or " + q.b + "?";
  choiceA.textContent = q.a;
  choiceB.textContent = q.b;
  choiceA.disabled = false;
  choiceB.disabled = false;

  feedback.textContent = "Choose an answer.";
  feedback.style.backgroundColor = "#eeeeee";
  feedback.style.color = "#1b1b1b";
}

// ----- Checks the answer (updates text and changes CSS colors) -----
function checkAnswer(event) {
  var picked = event.target.id === "choice-a" ? "a" : "b";
  var q = questions[current];

  answered = answered + 1;

  if (picked === q.answer) {
    score = score + 1;
    feedback.textContent = "Correct! " + q.why;
    feedback.style.backgroundColor = "#1f7a4d";
    feedback.style.color = "#ffffff";
  } else {
    feedback.textContent = "Not quite. " + q.why;
    feedback.style.backgroundColor = "#c8102e";
    feedback.style.color = "#ffffff";
  }

  scoreText.textContent = score;
  totalText.textContent = answered;

  // Stop double-answering the same question
  choiceA.disabled = true;
  choiceB.disabled = true;
}

// ----- Moves to the next question, starting over at the end -----
function nextQuestion() {
  current = current + 1;

  if (current >= questions.length) {
    current = 0;
    feedback.textContent = "You finished! Final score: " + score + " / " + answered + ". Starting over.";
    score = 0;
    answered = 0;
    scoreText.textContent = score;
    totalText.textContent = answered;
    questionText.textContent = "";
    setTimeout(showQuestion, 1800);
    return;
  }

  showQuestion();
}

// ----- DOM events -----
choiceA.addEventListener("click", checkAnswer);
choiceB.addEventListener("click", checkAnswer);
nextButton.addEventListener("click", nextQuestion);

// Show the first question when the page loads
showQuestion();
