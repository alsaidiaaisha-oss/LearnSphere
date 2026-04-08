// ======= Dark Mode لكل الصفحات =======
const toggleBtn = document.getElementById("dark-mode-toggle");

if (toggleBtn) {
  // قراءة الحالة من localStorage
  let isDark = localStorage.getItem("darkMode") === "enabled";

  // تطبيق الوضع عند التحميل
  if (isDark) {
    document.body.classList.add("dark-mode");
  }

  // تحديث الأيقونة
  function updateIcon() {
    toggleBtn.textContent = isDark ? "☀️" : "🌙";
  }

  updateIcon();

  // عند الضغط على الزر
  toggleBtn.addEventListener("click", () => {
    isDark = !isDark;
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");
    updateIcon();
  });
}