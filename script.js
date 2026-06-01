let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active')
}

let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active')
            })
        }
    })


    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');
}

ScrollReveal({
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.home-content, .heading', {origin: 'top'});
ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', {origin: 'bottom'});
ScrollReveal().reveal('.home-content h1, .about-img', {origin: 'left'});
ScrollReveal().reveal('.home-content p, .about-content', {origin: 'right'});

const skills = [
  {
    name: "React",
    image: "assets/skills/react.svg"
  },
  {
    name: "TypeScript",
    image: "assets/skills/typescript.svg"
  },
  {
    name: "JavaScript",
    image: "assets/skills/javascript.svg"
  },
  {
    name: "HTML",
    image: "assets/skills/html5.svg"
  },
  {
    name: "CSS",
    image: "assets/skills/css.svg"
  },
  {
    name: "Git",
    image: "assets/skills/git.svg"
  },
  {
    name: "Material UI",
    image: "assets/skills/mui.svg"
  },
  {
    name: "Tailwind CSS",
    image: "assets/skills/tailwindcss.svg"
  },
  {
    name: "Figma",
    image: "assets/skills/figma.svg"
  },
  {
    name: "Docker",
    image: "assets/skills/docker.svg"
  }
];

let currentSkill = 0;

const skillName = document.getElementById("skill-name");
const skillImage = document.getElementById("skill-image");

function updateSkill() {
    skillName.textContent = skills[currentSkill].name;
    skillImage.src = skills[currentSkill].image;
    skillImage.alt = skills[currentSkill].name;
}

document.getElementById("next-skill").onclick = () => {
currentSkill = (currentSkill + 1) % skills.length;
updateSkill();
};

document.getElementById("prev-skill").onclick = () => {
currentSkill = (currentSkill - 1 + skills.length) % skills.length;
updateSkill();
};

setInterval(() => {
currentSkill = (currentSkill + 1) % skills.length;
updateSkill();
}, 1000);