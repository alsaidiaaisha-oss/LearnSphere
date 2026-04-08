// ======= course-details.js (Updated) =======

// احصل على id من URL
const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get("id");

// عناصر DOM
const titleEl = document.getElementById("title");
const instructorEl = document.getElementById("instructor");
const categoryEl = document.getElementById("category");
const levelEl = document.getElementById("level");
const ratingEl = document.getElementById("rating");
const durationEl = document.getElementById("duration");
const studentsEl = document.getElementById("students");
const topicsEl = document.getElementById("topics");
const enrollBtn = document.getElementById("enrollBtn");

const quizEl = document.getElementById("quiz");
const submitQuizBtn = document.getElementById("submitQuiz");
const scoreEl = document.getElementById("score");
const progressContainer = document.getElementById("progressContainer");
const progressBar = document.getElementById("progressBar");

// بيانات الكورسات
const allCourses = [
  { id: "1", title: "HTML Basics", category: "Web", instructor: "Ali", level: "Beginner", rating: 4.5, duration: "3h", students: 120, topics: ["HTML tags","Forms","Links"] },
  { id: "2", title: "JavaScript", category: "Web", instructor: "Sara", level: "Intermediate", rating: 4.7, duration: "5h", students: 200, topics: ["Variables","Functions","DOM"] },
  { id: "3", title: "CSS", category: "Web", instructor: "Omar", level: "Beginner", rating: 4.6, duration: "4h", students: 150, topics: ["Selectors","Flexbox","Grid"] }
];

// أسئلة الكويز (5 أسئلة لكل كورس بالإنجليزية)
const quizzes = {
  "1":[
    { q:"What does HTML stand for?", options:["Hyper Text Markup Language","Home Tool Markup Language","High Text Machine Language"], answer:0 },
    { q:"Which tag is used for a paragraph?", options:["<p>","<para>","<text>"], answer:0 },
    { q:"Which tag is used to create a link?", options:["<a>","<link>","<href>"], answer:0 },
    { q:"Which tag is used for images?", options:["<img>","<image>","<pic>"], answer:0 },
    { q:"Which element contains metadata about the document?", options:["<head>","<header>","<meta>"], answer:0 }
  ],
  "2":[
    { q:"JavaScript is mainly used for?", options:["Backend only","Frontend only","Frontend + Backend"], answer:2 },
    { q:"Correct syntax for logging to console?", options:["console.write()","console.log()","print()"], answer:1 },
    { q:"Which keyword declares a variable?", options:["let","var","Both"], answer:2 },
    { q:"Which method selects an element by ID?", options:["getElementById()","querySelectorAll()","getElementByClass()"], answer:0 },
    { q:"Which operator is used for strict equality?", options:["==","===","!="], answer:1 }
  ],
  "3":[
    { q:"CSS is used for?", options:["Page styling","Server programming","Data analysis"], answer:0 },
    { q:"Which property changes the background color?", options:["background-color","color-bg","bg-color"], answer:0 },
    { q:"Which property sets text color?", options:["text-color","color","font-color"], answer:1 },
    { q:"Which layout model uses rows and columns?", options:["Flexbox","Grid","Block"], answer:1 },
    { q:"How do you make text bold?", options:["font-weight:bold","text-style:bold","font-style:bold"], answer:0 }
  ]
};

// تحميل الكورس
function loadCourse() {
  const course = allCourses.find(c => c.id === id);
  if(!course) return;

  titleEl.textContent = course.title;
  instructorEl.textContent = `Instructor: ${course.instructor}`;
  categoryEl.textContent = course.category;
  levelEl.textContent = course.level;
  ratingEl.textContent = `Rating: ${course.rating}`;
  durationEl.textContent = `Duration: ${course.duration}`;
  studentsEl.textContent = `Students: ${course.students}`;

  topicsEl.innerHTML = "";
  course.topics.forEach(t=>{
    const li = document.createElement("li");
    li.textContent = t;
    topicsEl.appendChild(li);
  });

  let enrolled = JSON.parse(localStorage.getItem("enrolled")) || {};
  if(enrolled[id]){
    enrollBtn.textContent = "Enrolled";
    enrollBtn.disabled = true;
    if(enrolled[id].score !== undefined) {
      scoreEl.textContent = `Score: ${enrolled[id].score} / ${quizzes[id].length}`;
    }
  } else {
    enrollBtn.textContent = "Enroll";
    enrollBtn.disabled = false;
    enrollBtn.onclick = () => enrollCourse(id);
  }
}

// تسجيل الكورس
function enrollCourse(courseId) {
  let enrolled = JSON.parse(localStorage.getItem("enrolled")) || {};
  if(!enrolled[courseId]) {
    enrolled[courseId] = { score: 0, completed: false };
    localStorage.setItem("enrolled", JSON.stringify(enrolled));
  }
  loadCourse();
}

// كويز ديناميكي مع Dark/Light Mode Friendly
function startQuiz() {
  let enrolled = JSON.parse(localStorage.getItem("enrolled")) || {};
  if(!enrolled[id]) { alert("Enroll first!"); return; }

  const quiz = quizzes[id];
  if(!quiz) return;

  let current=0, score=0;
  quizEl.innerHTML="";
  progressContainer.classList.remove("d-none");
  progressBar.style.width="0%"; 
  progressBar.textContent="0%";

  const showQuestion = () => {
    quizEl.innerHTML="";
    const q = quiz[current];

    const div = document.createElement("div");
    div.style.color = getComputedStyle(document.body).color; // يدعم Dark Mode
    div.innerHTML = `<p><strong>${current+1}. ${q.q}</strong></p>`;

    q.options.forEach((opt, idx)=>{
      const optDiv = document.createElement("div");
      optDiv.classList.add("form-check");
      optDiv.innerHTML = `
        <input class="form-check-input" type="radio" name="option" id="opt${idx}" value="${idx}">
        <label class="form-check-label" for="opt${idx}" style="color:${getComputedStyle(document.body).color}">${opt}</label>
      `;
      div.appendChild(optDiv);
    });

    const nextBtn = document.createElement("button");
    nextBtn.textContent = current===quiz.length-1?"Submit Quiz":"Next";
    nextBtn.classList.add("btn","btn-primary","mt-2");
    nextBtn.onclick = () => {
      const selected = document.querySelector('input[name="option"]:checked');
      if(selected && Number(selected.value) === q.answer) score++;
      current++;
      progressBar.style.width=`${Math.floor(current/quiz.length*100)}%`;
      progressBar.textContent=`${Math.floor(current/quiz.length*100)}%`;

      if(current<quiz.length) showQuestion();
      else{
        enrolled[id] = { score: score, completed: score===quiz.length };
        localStorage.setItem("enrolled", JSON.stringify(enrolled));
        scoreEl.textContent = `Score: ${score} / ${quiz.length}`;
        alert("🎉 Quiz Completed!");
      }
    };

    div.appendChild(nextBtn);
    quizEl.appendChild(div);
  };

  showQuestion();
}

// ربط زر الكويز
submitQuizBtn.addEventListener("click", startQuiz);

// تشغيل عند التحميل
window.onload = loadCourse;