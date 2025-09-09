// The Start Postion
document.querySelector(".control-buttons").onclick = function () {
  let userName = prompt("Please Enter Your Name");
  if (userName === "") {
    userName = "Uk";
  }
  document.querySelector(".game-name .named").innerHTML = userName;
  document.getElementById("enter").play();
  document.querySelector(".control-buttons").remove();
};

let letters = "abcdefghijklmnopqrstuvwxyz";

let letterArray = Array.from(letters);

//Loop on the Each Letter + Put Class + appent leeters to span + append Span To The Letters Div

//main div
let lettersDiv = document.querySelector(".letters");

letterArray.forEach((letter) => {
  //Creat Span
  let span = document.createElement("span");
  span.className = "letter-box";
  span.appendChild(document.createTextNode(letter));
  lettersDiv.appendChild(span);
});

let words = {
  Programing: ["cplusplus", "JavaScript", "Python", "Php", "Html", "Css"],
  Movies: ["Need For Speed", "How To Be Single", "Fast and furies", "Everest"],
  FamousPeople: [
    "Ahmed Zaki",
    "Messi",
    "Mark Zuckerburg",
    "Elon Musk",
    "Ronaldo",
  ],
  Cuntries: ["Roma", "Los Angles", "California", "New yourk", "Miami Florida"],
};

let objKeysArray = Object.keys(words);

let objKeysArrayrand = Math.floor(Math.random() * objKeysArray.length);

let randomChooseKeyObj = objKeysArray[objKeysArrayrand];

let valuesArray = words[randomChooseKeyObj];

let RandomIndexOfvaluesArrar = Math.floor(Math.random() * valuesArray.length);

let finalWord = valuesArray[RandomIndexOfvaluesArrar];

let finalWordArray = Array.from(finalWord.toLowerCase());

//Edit On Content Part On Html
document.querySelector(".catigory .sp").innerHTML = randomChooseKeyObj;

let lettersGuessContainer = document.querySelector(".letters-guess");
finalWordArray.forEach((letter) => {
  let span = document.createElement("span");
  if (letter === " ") {
    span.className = "has-space";
  }
  lettersGuessContainer.append(span);
});

let guessSpans = document.querySelectorAll(".letters-guess span");
let wrongAttemps = 0;
let theDarw = document.querySelector(".hangman-draw");
let gameOver = document.querySelector(".control-buttonsover");
let winNotification = document.querySelector(".control-buttonswin");

document.addEventListener("click", (e) => {
  //Set Status
  let status = false;
  if (e.target.className === "letter-box") {
    e.target.classList.add("clicked");

    let clickedLetter = e.target.innerHTML.toLowerCase();

    finalWordArray.forEach((wordLetter, letterIdex) => {
      if (clickedLetter === wordLetter) {
        let empArray = [];
        empArray.push(wordLetter);
        status = true;
        document.getElementById("good").play();
        guessSpans.forEach((span, spanIndex) => {
          if (letterIdex === spanIndex) {
            span.innerHTML = clickedLetter;
            span.classList.add("aiwa-ana");
          }
        });
      }
    });

    let filterTheFinal = document.querySelectorAll(".letters-guess span");
    let guessedWord = Array.from(filterTheFinal)
      .map((span) => {
        if (span.classList.contains("has-space")) {
          return " ";
        }
        return span.innerHTML.trim();
      })
      .join("");
    let finalWordtoPut = finalWordArray.join("");
    if (finalWordtoPut === guessedWord) {
      document.getElementById("win").play();
      winNotification.style.display = "block";
      winNotification.onclick = function () {
        window.location.reload();
      };
    }

    if (status === false) {
      document.getElementById("faild").play();
      wrongAttemps++;
      theDarw.classList.add(`wrong-${wrongAttemps}`);
      if (wrongAttemps === 8) {
        lettersDiv.classList.add("blocked");
        document.getElementById("killed").play();
        gameOver.style.display = "block";
        document.querySelector(".control-buttonsover span").onclick =
          function () {
            window.location.reload();
          };
      }
    }
  }
});
// Consoles Part To Test
// console.log(letterArray);
// console.log(objKeysArray);
// console.log(objKeysArrayrand);
// console.log(randomChooseKeyObj);
// console.log(valuesArray);
// console.log(RandomIndexOfvaluesArrar);
// console.log(finalWordArray);

// The Solution
console.log(finalWord);
