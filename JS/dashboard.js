// عناصر الصفحة
const summaryContainer = document.getElementById("dashboard-summary");
const cardsContainer = document.getElementById("dashboard-cards");
const emptyState = document.getElementById("empty-state");

// بيانات الكورسات
const allCourses = [
  { id: "1", title: "HTML Basics", category: "Web", instructor: "Ali", level: "Beginner" },
  { id: "2", title: "JavaScript", category: "Web", instructor: "Sara", level: "Intermediate" },
  { id: "3", title: "CSS", category: "Web", instructor: "Omar", level: "Beginner" }
];

// أسئلة الكويز
const quizzes = {
  "1":[ { q:"HTML هو اختصار لـ؟", options:["Hyper Text Markup Language","Home Tool Markup Language","High Text Machine Language"], answer:0 },
        { q:"علامة الفقرة في HTML؟", options:["<p>","<para>","<text>"], answer:0 }],
  "2":[ { q:"JS تستخدم لـ؟", options:["Backend only","Frontend only","Frontend + Backend"], answer:2 },
        { q:"كتابة console log صحيحة؟", options:["console.write()","console.log()","print()"], answer:1 }],
  "3":[ { q:"CSS تستخدم لـ؟", options:["تصميم الصفحات","برمجة الخوادم","تحليل البيانات"], answer:0 },
        { q:"لون الخلفية في CSS", options:["background-color","color-bg","bg-color"], answer:0 }]
};

// تحميل Dashboard
function loadDashboard() {
  const enrolled = JSON.parse(localStorage.getItem("enrolled")) || {};
  if(Object.keys(enrolled).length===0){ emptyState.classList.remove("d-none"); cardsContainer.innerHTML=""; summaryContainer.innerHTML=""; return;}
  emptyState.classList.add("d-none");
  cardsContainer.innerHTML = "";

  let scores = [];
  Object.keys(enrolled).forEach(id=>{
    const course = allCourses.find(c=>c.id===id); if(!course) return;
    const score = enrolled[id].score || 0;
    scores.push(score);
    const percent = Math.floor((score/quizzes[id].length)*100);
    let color = percent>=80?"bg-success":percent>=40?"bg-warning":"bg-danger";

    cardsContainer.innerHTML+=`
      <div class="col-md-4 mb-3">
        <div class="card shadow p-3">
          <h5>${course.title}</h5>
          <p>${course.category}</p>
          <p>Instructor: ${course.instructor}</p>
          <p>Level: ${course.level}</p>
          <div class="progress mb-2">
            <div class="progress-bar ${color}" style="width:${percent}%">${percent}%</div>
          </div>
          <button class="btn btn-success btn-sm" onclick="startQuiz('${id}')">حل الكويز</button>
          <button class="btn btn-danger btn-sm" onclick="unenroll('${id}')">Unenroll</button>
        </div>
      </div>
    `;
  });

  // تحديث summary
  const total = scores.length;
  const completed = scores.filter(s=>s===5).length;
  const avg = total?Math.round(scores.reduce((a,b)=>a+b,0)/total*10)/10:0;
  summaryContainer.innerHTML=`
    <div class="col-md-4 text-center"><div class="card p-3 shadow"><h6>Total Enrolled</h6><h4>${total}</h4></div></div>
    <div class="col-md-4 text-center"><div class="card p-3 shadow"><h6>Completed</h6><h4>${completed}</h4></div></div>
    <div class="col-md-4 text-center"><div class="card p-3 shadow"><h6>Average Score</h6><h4>${avg}</h4></div></div>
  `;
}

// إلغاء التسجيل
function unenroll(id){
  let enrolled = JSON.parse(localStorage.getItem("enrolled"))||{};
  delete enrolled[id]; localStorage.setItem("enrolled",JSON.stringify(enrolled));
  loadDashboard();
}

// تشغيل الكويز من Dashboard
function startQuiz(id){
  const quiz = quizzes[id]; if(!quiz) return;
  let enrolled = JSON.parse(localStorage.getItem("enrolled")) || {};
  let current=0,score=0;

  const nextQuestion = ()=>{
    if(current>=quiz.length){
      enrolled[id]={score:score,completed:score===quiz.length};
      localStorage.setItem("enrolled",JSON.stringify(enrolled));
      loadDashboard();
      alert(`Quiz finished! Score: ${score}/${quiz.length}`);
      return;
    }

    const q=quiz[current];
    const ans = prompt(`${current+1}. ${q.q}\nOptions:\n${q.options.map((o,i)=>`${i+1}. ${o}`).join("\n")}`);
    if(Number(ans)-1===q.answer) score++;
    current++; nextQuestion();
  };

  nextQuestion();
}

// تشغيل Dashboard عند التحميل
window.onload=loadDashboard;
window.unenroll=unenroll;
window.startQuiz=startQuiz;