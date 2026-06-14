import paragraphs from './paragraphs.js';

const words = document.querySelector(".words");
const inputField = document.querySelector(".inputField");
const timerDisplay = document.querySelector(".timer-display span");
const mistakes = document.querySelector(".mistakes");
const wpm = document.querySelector(".wpm");
const cpm = document.querySelector(".cpm");
const accuracy = document.querySelector(".accuracy");
const rawWpm = document.querySelector(".raw-wpm");
const time = document.querySelector(".time");
const selectTime = document.querySelector("#selectTime");
const restart = document.querySelector(".restart");

let currentIdx = 0;
let totalCharacters = 0;
let tagMistakes = 0;
let timerInterval;
let timiLimit = 15;
let isTyping = false;

const startTimer = () => {
  let copyTimeLimit = timiLimit;
  timerInterval = setInterval(() => {
    let mins = Math.floor(copyTimeLimit / 60);
    let secs = copyTimeLimit % 60 > 9 ? copyTimeLimit % 60 : `0${copyTimeLimit % 60}`;
    copyTimeLimit--;
    timerDisplay.innerText = `${mins}:${secs}`;
    if (copyTimeLimit < 0) clearInterval(timerInterval);
  }, 1000);
};


const getRandomParagraph = () => {
  words.innerHTML = "";
  const randomIdx = Math.floor(Math.random() * paragraphs.length);
  const randomParagraph = paragraphs[randomIdx].split("");

  randomParagraph.forEach((elem) => {
    const spanTag = `<span>${elem}</span>`;
    words.innerHTML += spanTag;
  });

  words.querySelectorAll("span")[0].classList.add("current");

  document.addEventListener("keydown", () => inputField.focus());
  words.addEventListener("click", () => inputField.focus());
};

const initTyping = () => {
  const characters = words.querySelectorAll("span");
  let typedChar = inputField.value.split("")[currentIdx];
  totalCharacters = characters.length;

  if (!isTyping) {
    startTimer();
    isTyping = true;
  }

  if (typedChar == undefined) {
    currentIdx--;
    if (characters[currentIdx].classList.contains("incorrect")) {
      tagMistakes--;
      mistakes.innerText = tagMistakes;
    };
    characters[currentIdx].classList.remove("correct", "incorrect");
    characters.forEach((span) => span.classList.remove("current"));
    characters[currentIdx].classList.add("current");

  } else {
    if (characters[currentIdx].innerText === typedChar) {
      characters[currentIdx].classList.add("correct");
    } else {
      characters[currentIdx].classList.add("incorrect");
      tagMistakes++;
      mistakes.innerText = tagMistakes;
    }
    currentIdx++;
    characters.forEach((span) => span.classList.remove("current"));
    characters[currentIdx].classList.add("current");
  }
  stats();
};

const stats = () => {
  let typedCharacters = currentIdx;
  let correctCharacters = typedCharacters - tagMistakes;
  let timeMinutes = timiLimit / 60;

  let wordsPerMinute = (correctCharacters / 5) / timeMinutes;
  let charactersPerMinute = correctCharacters / timeMinutes;
  let rawWordsPerMinute = (typedCharacters / 5) / timeMinutes;
  let findAccuracy = typedCharacters > 0
    ? (correctCharacters / typedCharacters) * 100
    : 0;

  wpm.innerText = Math.round(wordsPerMinute);
  cpm.innerText = Math.round(charactersPerMinute);
  mistakes.innerText = tagMistakes;
  accuracy.innerText = `${Math.round(findAccuracy)}%`;
  rawWpm.innerText = Math.round(rawWordsPerMinute);
  time.innerText = `${timiLimit}s`;
};

inputField.addEventListener("input", initTyping);

selectTime.addEventListener("click", (event) => {
  if (event.target.id === "selectTime") return;
  timiLimit = event.target.innerText;
  selectTime.querySelectorAll(".active").forEach((span) => span.classList.remove("active"));
  event.target.classList.add("active");
});

puncNumbers.addEventListener("click", (event) => {
  if (event.target.id === "puncNumbers") return;
  puncNumbers.querySelectorAll(".active").forEach((span) => span.classList.remove("active"));
  event.target.classList.add("active");
  category = event.target.innerText;
  getRandomParagraph();
});

restart.addEventListener("click", getRandomParagraph);

getRandomParagraph();
stats();