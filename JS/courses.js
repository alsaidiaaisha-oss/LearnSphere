let allCourses = [];
let enrolledCourses = Object.keys(JSON.parse(localStorage.getItem("enrolled")) || {});

const container = document.getElementById("courses-container");

// Dark Mode
const darkModeToggle = document.getElementById("dark-mode-toggle");
if(localStorage.getItem("theme") === "dark") document.body.classList.add("dark");

darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

// تحميل البيانات
fetch("data.json")
  .then(res => res.json())
  .then(data => {
    allCourses = data.courses;
    renderCourses(allCourses);
  });

// عرض الكورسات
function renderCourses(courses) {
  container.innerHTML = "";
  courses.forEach(course => {
    const isEnrolled = enrolledCourses.includes(course.id);
    const div = document.createElement("div");
    div.classList.add("col-md-4","mb-4");
    div.innerHTML = `
      <div class="card p-3 h-100">
        <h5>${course.title}</h5>
        <p>${course.instructor}</p>
        <span class="badge bg-primary">${course.category}</span>
        <span class="badge bg-success">${course.level}</span>
        <p>${"⭐".repeat(Math.round(course.rating))}</p>
        <p>${course.duration}</p>
        <p>${course.studentsCount} students</p>
        <p><b>$${course.price}</b></p>
        <button class="btn btn-primary enroll-btn" data-id="${course.id}" ${isEnrolled?"disabled":""}>${isEnrolled?"Enrolled":"Enroll"}</button>
      </div>
    `;
    container.appendChild(div);
  });
}

// Enroll
document.addEventListener("click", e=>{
  if(e.target.classList.contains("enroll-btn")){
    const id = e.target.dataset.id;
    let enrolled = JSON.parse(localStorage.getItem("enrolled")) || {};
    if(!enrolled[id]) enrolled[id] = {score:0, completed:false};
    localStorage.setItem("enrolled", JSON.stringify(enrolled));
    e.target.innerText = "Enrolled"; e.target.disabled = true;
    enrolledCourses = Object.keys(enrolled);
    window.location.href = `course-details.html?id=${id}`;
  }
});