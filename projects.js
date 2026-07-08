/* ==========================================
   PROJECT DATA
========================================== */

const projects = [
    {
        title: "Personal Portfolio",
        description:
            "A modern responsive portfolio website showcasing my skills, projects, and achievements with a clean cyber-inspired design.",

        image: "image/6.jpg",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript"
        ],

        demo: "#",

        github: "#"
    },

    {
        title: "Weather Dashboard",
        description:
            "A weather application that displays real-time weather information using a public weather API with responsive design.",

        image: "image/1.png",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "API"
        ],

        demo: "#",

        github: "#"
    },

    {
        title: "image/2.png.",
        description:
            "A productivity application that allows users to organize daily tasks with add, edit, delete, and completion features.",

        image: "https://placehold.co/600x400/050816/4D7CFF?text=Task+Manager",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "LocalStorage"
        ],

        demo: "#",

        github: "#"
    },

    {
        title: "Cyber Landing Page",
        description:
            "A futuristic landing page featuring glassmorphism, glowing neon elements, and smooth scrolling animations.",

        image: "image/3.jpg",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript"
        ],

        demo: "#",

        github: "#"
    },

    {
        title: "Calculator App",
        description:
            "A responsive calculator capable of performing standard arithmetic operations with a sleek modern interface.",

        image: "image/4.jpg",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript"
        ],

        demo: "#",

        github: "#"
    },

    {
        title: "To-Do List",
        description:
            "A lightweight task management application using Local Storage to save user data between sessions.",

        image: "image/5.jpg",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "LocalStorage"
        ],

        demo: "#",

        github: "#"
    }
];

/* ==========================================
   RENDER PROJECTS
========================================== */

const projectContainer = document.getElementById("project-container");

function displayProjects() {

    if (!projectContainer) return;

    projectContainer.innerHTML = "";

    projects.forEach(project => {

        const techTags = project.technologies
            .map(tech => `<span>${tech}</span>`)
            .join("");

        const card = `
            <div class="project-card">

                <img src="${project.image}" alt="${project.title}">

                <div class="project-content">

                    <h3>${project.title}</h3>

                    <p>${project.description}</p>

                    <div class="tech-stack">
                        ${techTags}
                    </div>

                    <div class="project-buttons">

                        <a href="${project.demo}"
                           class="demo-btn"
                           target="_blank">
                           Live Demo
                        </a>

                        <a href="${project.github}"
                           class="github-btn"
                           target="_blank">
                           GitHub
                        </a>

                    </div>

                </div>

            </div>
        `;

        projectContainer.innerHTML += card;

    });

}

/* ==========================================
   INITIALIZE
========================================== */

document.addEventListener("DOMContentLoaded", displayProjects);