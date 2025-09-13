var typed= new Typed('.text',{
    strings: ['Abu bakar siddik','Frontend Developer', 'Web Developer','Designer','Freelancer'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop:true
});

 const sideMenu = document.getElementById('sideMenu');
  function openMenu() {
    sideMenu.classList.remove('-right-64');
    sideMenu.classList.add('right-0');
  }
  function closeMenu() {
    sideMenu.classList.add('-right-64');
    sideMenu.classList.remove('right-0');
  }



    let scrollbar = document.querySelector('.gallery');
    let backBtn = document.getElementById('backBtn');
    let nextBtn = document.getElementById('nextBtn');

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
// =========================
// Typed.js (text animation)
// =========================
// var typed = new Typed(".text", {
//     strings: ["Frontend Developer", "Backend Developer", "Full Stack Developer", "UI/UX Designer"],
//     typeSpeed: 100,
//     backSpeed: 60,
//     backDelay: 1000,
//     loop: true
// });

// =========================
// Scroll Top Button
// // =========================
const scrollTopBtn = document.querySelector(".top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        scrollTopBtn.style.display = "flex";
    } else {
        scrollTopBtn.style.display = "none";
    }
});

scrollTopBtn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// =========================
// Navbar Active Link on Scroll
// =========================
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