const prompt = require('prompt-sync')();

const questions = [
{
question: "Who is the original Robin?",
options: ["A) Jason Todd", "B) Dick Grayson", "C) Tim Drake"],
answer: "B"
},
{
question: "What is Batman’s real name?",
options: ["A) Bruce Wayne", "B) Clark Kent", "C) Oliver Queen"],
answer: "A"
},
{
question: "Who becomes the Red Hood?",
options: ["A) Tim Drake", "B) Damian Wayne", "C) Jason Todd"],
answer: "C"
},
{
question: "Who is Batman’s son?",
options: ["A) Dick Grayson", "B) Damian Wayne", "C) Terry McGinnis"],
answer: "B"
},
{
question: "What is Batgirl’s real name?",
options: ["A) Barbara Gordon", "B) Selina Kyle", "C) Kate Kane"],
answer: "A"
}
];

let score = 0;

// ⏱️ Timer (required feature)
setTimeout(() => {
console.log("\n🕒 Time’s up!");
console.log(`Final Score: ${score}/${questions.length}`);
process.exit();
}, 60000); // 60 seconds

function startGame() {
console.log("🦇 Welcome to Batfamily Trivia Challenge!");
console.log("Prove you belong in the Batcave...\n");

questions.forEach((question, index) => {
askQuestion(question, index);
});

endGame();
}

function askQuestion(question, index) {
console.log(`${index + 1}. ${question.question}`);

question.options.forEach(option => {
console.log(option);
});

let answer = prompt("Your answer: ").toUpperCase();

if (answer === question.answer) {
console.log("Correct!\n");
score++;
} else {
console.log("Wrong!\n");
}
}

function endGame() {
console.log(`🦇 Game Over! Your score: ${score}/${questions.length}`);

if (score === questions.length) {
console.log("🦇 Perfect score… Batman approves.");
} else if (score >= 3) {
console.log("🦇 Not bad… you’re Batfamily material.");
} else {
console.log("🦇 Alfred is disappointed in you.");
}
}

startGame();
