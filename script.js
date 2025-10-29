/* =========================
   دعم اللغة تلقائي + يدوي
=========================== */
let savedLang = localStorage.getItem("language");

if (savedLang) {
  applyLanguage(savedLang);
} else {
  const userLang = navigator.language || navigator.userLanguage;
  applyLanguage(userLang.startsWith('en') ? 'en' : 'ar');
}

function switchLang(lang) {
  localStorage.setItem("language", lang);
  applyLanguage(lang);
}

function applyLanguage(lang) {
  if (lang === 'en') {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
    setEnglishContent();
  } else {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    setArabicContent();
  }
}

function setArabicContent() {
  document.querySelector("h1").textContent = "المهندس محمد ظافر الشعلان";
  document.querySelector("p").textContent = "هندسة البرمجة وتطوير الويب ";
  document.querySelector("#skills h2").textContent = "المهارات";
  document.querySelector("#projects h2").textContent = "المشاريع";
  document.querySelector("#education h2").textContent = "الإنجازات التعليمية";
  document.querySelector("footer p").textContent = "تواصل معي عبر:";
}

function setEnglishContent() {
  document.querySelector("h1").textContent = "Eng. Mohammad D. Alshaalan";
  document.querySelector("p").textContent = "programming and web Development Engineering";
  document.querySelector("#skills h2").textContent = "Skills";
  document.querySelector("#projects h2").textContent = "Projects";
  document.querySelector("#education h2").textContent = "Education";
  document.querySelector("footer p").textContent = "Contact me:";
}

/* =========================
   المودال لعرض تفاصيل المشروع
=========================== */
const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDescription");
const closeBtn = document.querySelector(".close-btn");

function showDetails(projectId) {
  if (projectId === 'cv') {
    modalTitle.textContent = "مشروع السيرة التفاعلية";
    modalDesc.textContent = "صفحة ويب تفاعلية لعرض المهارات والمشاريع بطريقة حديثة باستخدام HTML, CSS, وJavaScript. تتضمن تأثيرات وحركات جذابة وتبديل لغة تلقائي/يدوي.";
  }
  modal.style.display = "block";
}

closeBtn.onclick = function() {
  modal.style.display = "none";
}

window.onclick = function(event) {
  if (event.target === modal) {
    modal.style.display = "none";
  }
}

/* =========================
   تأثيرات Scroll للعناصر
=========================== */
const elements = document.querySelectorAll('.skill-card, .project-card, #education li');

elements.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(50px)';
  el.style.transition = 'all 0.6s ease-out';
});

function checkPosition() {
  const windowBottom = window.innerHeight;

  elements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowBottom - 50) {
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    }
  });
}

window.addEventListener('scroll', checkPosition);
window.addEventListener('load', checkPosition);
