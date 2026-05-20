// Loader

window.addEventListener("load", () => {

  document.querySelector(".loader-wrapper").style.display = "none";

});

// Typing Effect

const words = [
  "Full Stack Developer",
  "Frontend Developer",
  "UI Designer"
];

let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let deleting = false;

function typeEffect(){

  currentWord = words[wordIndex];

  if(!deleting){

    document.querySelector(".typing").textContent =
    currentWord.substring(0,charIndex++);

    if(charIndex > currentWord.length){

      deleting = true;

      setTimeout(typeEffect,1000);

      return;
    }

  }else{

    document.querySelector(".typing").textContent =
    currentWord.substring(0,charIndex--);

    if(charIndex < 0){

      deleting = false;

      wordIndex = (wordIndex + 1) % words.length;

    }

  }

  setTimeout(typeEffect,deleting ? 60 : 120);

}

typeEffect();

// Reveal Animation

function reveal(){

  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((element)=>{

    const windowHeight = window.innerHeight;

    const elementTop =
    element.getBoundingClientRect().top;

    if(elementTop < windowHeight - 100){

      element.classList.add("active");

    }

  });

}

window.addEventListener("scroll",reveal);

reveal();

// Navbar Active Link

const sections = document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

  let current = "";

  sections.forEach(section=>{

    const sectionTop = section.offsetTop;

    if(pageYOffset >= sectionTop - 200){

      current = section.getAttribute("id");

    }

  });

  navLinks.forEach(link=>{

    link.classList.remove("active");

    if(link.getAttribute("href").includes(current)){

      link.classList.add("active");

    }

  });

});

// Mobile Menu

const menuBtn =
document.getElementById("menuBtn");

const navMenu =
document.getElementById("navLinks");

menuBtn.addEventListener("click",()=>{

  navMenu.classList.toggle("active");

});

// Scroll Top Button

const scrollTopBtn =
document.getElementById("scrollTop");

window.addEventListener("scroll",()=>{

  if(window.scrollY > 400){

    scrollTopBtn.style.display = "block";

  }else{

    scrollTopBtn.style.display = "none";

  }

});

scrollTopBtn.addEventListener("click",()=>{

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });

});