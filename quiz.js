let quiz = [
  {
    question: "What does HTML stand for?",
    ans: [
      "Hyper Text Preprocessor",
      "Hyper Text Markup Language",
      "Hyper Text Multiple Language",
      "Hyper Tool Multi Language"
    ],
    correct: 1
  },
  {
    question: "One Piece Episodes?",
    ans: ["720", "1145", "1146", "550"],
    correct: 1
  },
  {
    question: "What Does CSS Stand For?",
    ans: [
      "Cascading Standard System",
      "Cascading Style Sheet",
      "Computer Style Sheet",
      "CSS"
    ],
    correct: 1
  },
  {
    question: "Use of VS Code?",
    ans: [
      "Makes code easier to read and debug.",
      "Write a code",
      "Erase the Code",
      "Create The Website"
    ],
    correct: 0
  },
  {
    question: "Name of the Sun God?",
    ans: ["Nika", "Luffy", "Sanji", "Robin"],
    correct: 0
  }
];

// Setup body
const body = document.getElementById("body");
body.style.backgroundColor = "aqua";
body.style.display = "flex";
body.style.justifyContent = "center";
body.style.alignItems = "center";

// Welcome screen
const div0 = document.createElement("div");
div0.style.width = "750px";
div0.style.height = "100px";
// div0.style.backgroundImage = "url('zoro.jpg')";
div0.style.backgroundColor = "black"
div0.style.backgroundSize = "cover";
div0.style.marginTop = "80px";
div0.style.borderRadius = "250px"
div0.style.paddingTop = "20px"

body.appendChild(div0);

const awe = document.createElement("span");
awe.innerText = "Welcome to Awesome Quiz ";
// awe.innerText = "Here it comes"
awe.style.color = "white";
awe.style.fontSize = "35px";
awe.style.marginLeft = "200px";

div0.appendChild(awe);

const button0 = document.createElement("button");
button0.innerText = "Start";
button0.style.marginLeft = "345px";
button0.style.borderRadius = "8px";
button0.style.marginTop = "15px";
div0.appendChild(button0);

// Quiz logic
let q1 = 0;
let score = 0;
let timer;
let times = 10;

button0.addEventListener("click", function () {
  body.removeChild(div0);

  const div = document.createElement("div");
  div.style.backgroundColor = "transparent";
  div.style.width = "600px";
  div.style.height = "450px";
  div.style.marginTop = "80px";
  div.style.borderRadius = "30px";
  div.style.boxShadow = "18px white";
  div.style.paddingLeft = "25px"
  div.style.paddingRight = "25px"
  div.style.border = "3px solid black"
  body.appendChild(div); 

  const minid = document.createElement("div");
  minid.style.display = "flex";
  div.appendChild(minid);

  const minid1 = document.createElement("div");
  minid1.innerText = "Awesome Quiz Application";
  minid1.style.fontFamily = "Times New Roman";
  minid1.style.color = "white";
  minid1.style.fontSize = "20px";
  minid1.style.fontWeight = "bold";
  minid1.style.paddingLeft = "20px";
  minid1.style.paddingTop = "20px";
  minid1.style.marginBottom = "20px";
  minid.appendChild(minid1);

  const minid2 = document.createElement("div");
  minid2.style.width = "140px";
  minid2.style.height = "35px";
  minid2.style.backgroundColor = "aliceblue";
  minid2.style.marginTop = "20px";
  minid2.style.marginLeft = "200px";
  minid2.innerText = "Time left : ";
  minid2.style.fontWeight = "bold";
  minid2.style.display = "flex";
  minid2.style.gap = "9px";
  minid2.style.justifyContent = "center";
  minid2.style.alignItems = "center";
  minid2.style.borderRadius = "8px";
  minid.appendChild(minid2);

  const time = document.createElement("span");
  time.style.width = "33px";
  time.style.height = "25px";
  time.style.backgroundColor = "black";
  time.style.paddingLeft = "8px";
  time.style.paddingTop = "5px";
  time.style.color = "white";
  time.innerText = "10";
  time.style.borderRadius = "8px";
  minid2.appendChild(time);

  div.appendChild(document.createElement("hr"));

  const question1 = document.createElement("h3");
  question1.style.marginBottom = "18px";
  question1.style.color = "white";
  div.appendChild(question1);

  const opts = document.createElement("div");
  div.appendChild(opts);

  div.appendChild(document.createElement("hr"));

  const bottom = document.createElement("div");
  bottom.style.marginLeft = "25px";
  bottom.style.marginTop = "15px";
  bottom.style.display = "flex"
  div.appendChild(bottom);

  const minid4 = document.createElement("p");
  minid4.style.color = "white";
  bottom.appendChild(minid4);

  const btn1 = document.createElement("button");
  btn1.innerText = "Next";
  btn1.style.marginLeft = "400px";
  btn1.style.padding = "10px 15px";
  btn1.style.backgroundColor = "blue";
  btn1.style.borderRadius = "15px";
  btn1.style.cursor = "pointer";
  bottom.appendChild(btn1);

  btn1.onclick = () => {
    q1++;
    opt();
  };

  function opt() {
    clearInterval(timer);
    times = 10;
    time.innerHTML = times;

    if (q1 < quiz.length) {
      const a = quiz[q1];
      question1.innerHTML = `${q1 + 1}. ${a.question}`;
      opts.innerHTML = "";

      a.ans.forEach((Optio, index) => {
        const opbtn = document.createElement("button");
        opbtn.textContent = Optio;
        opbtn.style.display = "block";
        opbtn.style.margin = "10px";
        opbtn.style.padding = "10px";
        opbtn.style.borderRadius = "8px";
        opbtn.style.cursor = "pointer";
        opbtn.style.width = "450px";
        opbtn.style.backgroundColor = "white";

        opbtn.onclick = () => {
          const crt = a.correct;
          // opts.querySelectorAll("button").forEach(btn => btn.disabled = true);
          if (index === crt) {
            opbtn.style.backgroundColor = "green";
            opbtn.style.color = "white";
            score++;
          } else {
            opbtn.style.backgroundColor = "red";
            opbtn.style.color = "white";
            
          }
          clearInterval(timer);
        };

        opts.appendChild(opbtn);
      });

      minid4.innerHTML = `${q1 + 1} of ${quiz.length} questions`;
      stimes();
    } else {
      Result();
    }
  }

  function stimes() {
    timer = setInterval(() => {
      times--;
      time.innerHTML = times;
      if (times <= 0) {
        clearInterval(timer);
        q1++;
        opt();
      }
    }, 1000);
  }

  function Result() {
    div.innerHTML = `<h1> ${score} / ${quiz.length} </h1> `;
    div.style.color = "white"
    div.style.paddingLeft = "170px"
    div.style.backgroundColor = "white"
    div.style.width = "250px"
    div.style.height = "180px"
    // div.style.backgroundImage = "url('luffy moon.jpg')";
    div.style.backgroundColor = "black"
    div.style.backgroundSize = "cover";

    const z = document.createElement("h5")
    div.appendChild(z)
    
    if(score >= 4){
      z.innerHTML = "Excellent"
    }
    if(score ==3){
      z.innerHTML = "Good"
    }
    if(score <=2){
      z.innerHTML = "Better Luck Next Time"
    }

    const restartBtn = document.createElement("button");
    restartBtn.innerText = "Restart";
    restartBtn.style.marginTop = "5px";
    restartBtn.style.padding = "10px";
    restartBtn.style.borderRadius = "8px";
    restartBtn.style.cursor = "pointer";    
    restartBtn.onclick = () => {
      q1 = 0;
      score = 0;
      body.removeChild(div);
      body.appendChild(div0);
    };
    div.appendChild(restartBtn);

  }

  opt();
});














