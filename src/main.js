var typed= new Typed('.text',{
    strings: ['Abu bakar siddik','Frontend Developer', 'Web Developer','Designer','Freelancer'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop:true
});

    let scrollbar = document.querySelector('.gallery');
    let backBtn = document.getElementById('backBtn');
    let nextBtn = document.getElementById('nextBtn');


const sideMenu = document.getElementById('sideMenu');
  function openMenu() {
    sideMenu.classList.remove('-right-64');
    sideMenu.classList.add('right-0');
  }
  function closeMenu() {
    sideMenu.classList.add('-right-64');
    sideMenu.classList.remove('right-0');
  }

    const menuBtn = document.querySelector('.menu-icon');
const closeBtn = document.querySelector('.close-icon');
const navbar = document.querySelector('.navbar');

menuBtn.addEventListener('click', () => {
  navbar.classList.add('open');
});
closeBtn.addEventListener('click', () => {
  navbar.classList.remove('open');
});








const body = document.body;
const darkBtn = document.getElementById("dark");
const lightBtn = document.getElementById("light");
function toggleTheme() {
  if (body.classList.contains("dark")) {
      body.classList.remove("dark");
      lightBtn.classList.add("hidden");
      darkBtn.classList.remove("hidden");
  } else {
      body.classList.add("dark");
      darkBtn.classList.add("hidden");
      lightBtn.classList.remove("hidden");
  }
}
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll(".navbar a");
window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");
        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove("active");
                document.querySelector(".navbar a[href*=" + id + "]").classList.add("active");
            });
        }
    });
};