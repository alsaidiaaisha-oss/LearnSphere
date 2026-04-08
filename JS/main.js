document.addEventListener("DOMContentLoaded", () => {
  const enrolledCountEl = document.getElementById("enrolled-count");
  const totalCoursesEl = document.getElementById("total-courses");
  const studentsEnrolledEl = document.getElementById("students-enrolled");
  const totalInstructorsEl = document.getElementById("total-instructors");
  const featuredCoursesContainer = document.getElementById("featured-courses-container");

  // ===== Dark Mode =====
  const darkModeToggle = document.getElementById("dark-mode-toggle");
  const currentTheme = localStorage.getItem("theme") || "light";
  if (currentTheme === "dark") document.body.classList.add("dark");

  darkModeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem(
      "theme",
      document.body.classList.contains("dark") ? "dark" : "light"
    );
  });

  // ===== Enrolled Counter =====
  let enrolledCourses = JSON.parse(localStorage.getItem("enrolled")) || [];
  enrolledCountEl.textContent = enrolledCourses.length;

  // ===== Fetch JSON Data =====
  fetch("data.json")
    .then(response => response.json())
    .then(data => {
      // Stats
      totalCoursesEl.textContent = data.stats.totalCourses;
      studentsEnrolledEl.textContent = data.stats.studentsEnrolled;
      totalInstructorsEl.textContent = data.stats.instructors;

      // Featured Courses (first 3)
      const featured = data.courses.slice(0, 3);
      featured.forEach(course => {
        const card = document.createElement("div");
        card.classList.add("col-md-4", "mb-4");

        card.innerHTML = `
          <div class="card h-100">
            <div class="card-body">
              <span class="badge bg-primary mb-2">${course.category}</span>
              <h5 class="card-title">${course.title}</h5>
              <p>Instructor: ${course.instructor}</p>
              <p>Rating: ${"⭐".repeat(Math.round(course.rating))}</p>
              <p>Duration: ${course.duration}</p>
              <span class="badge bg-success">${course.level}</span>
              <button class="btn btn-primary mt-2 enroll-btn" data-id="${course.id}">
                Enroll Now
              </button>
            </div>
          </div>
        `;

        featuredCoursesContainer.appendChild(card);
      });
    })
    .catch(err => console.error("Error loading data.json:", err));
});

// ===== Enroll Button Logic =====
document.addEventListener("click", function(e) {
  if (e.target.classList.contains("enroll-btn")) {
    const courseId = Number(e.target.getAttribute("data-id"));
    let enrolledCourses = JSON.parse(localStorage.getItem("enrolled")) || [];

    if (!enrolledCourses.includes(courseId)) {
      enrolledCourses.push(courseId);
      localStorage.setItem("enrolled", JSON.stringify(enrolledCourses));
      document.getElementById("enrolled-count").textContent = enrolledCourses.length;
      alert("Enrolled Successfully!");
    } else {
      alert("Already Enrolled");
    }
  }
});