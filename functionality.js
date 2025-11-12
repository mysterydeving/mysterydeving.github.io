const navLinks = document.querySelectorAll('.nav-link');
let selectedLink = null;
const sections = document.querySelectorAll(".section");

function setInitialSelectedLink() {
  const currentPage = window.location.pathname.split('/').pop();
  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.style.color = 'white';
      selectedLink = link;
    }
  });
}

setInitialSelectedLink();

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    if (link.id !== 'aboutgame') return;
    if (link === selectedLink) return;
    if (selectedLink) {
      selectedLink.style.color = '';
    }
    link.style.color = 'white';
    selectedLink = link;
  });
});

function checkScroll() {
  const triggerBottom = window.innerHeight * 0.8;
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    const sectionBottom = section.getBoundingClientRect().bottom;
    if (sectionTop < triggerBottom && sectionBottom > 0) {
      section.classList.add("show");
    } else {
      section.classList.remove("show");
    }
  });
}

window.addEventListener("scroll", () => {
  checkScroll();
});

document.getElementById("up").addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
   });
});

document.getElementById("aboutgame").addEventListener("click", function () {
  const target = document.getElementById("section2");
  target.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("aboutgamebtn").addEventListener("click", function () {
  const target = document.getElementById("section2");
  target.scrollIntoView({ behavior: "smooth" });
});

checkScroll();
