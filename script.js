document.addEventListener('DOMContentLoaded', () => {
    // 1. Data Source (Simulating a local JSON file)
    const portfolioData = {
        skills: [
            { name: "HTML5 & CSS3", level: 90 },
            { name: "JavaScript", level: 85 },
            { name: "Responsive Design", level: 95 },
            { name: "GSAP/Animations", level: 70 }
        ],
        projects: [
            { title: "Smart Study Planner", description: "Task management using Local Storage.", link: "#" },
            { title: "E-Commerce Showcase", description: "Product filtering and modal views.", link: "#" },
            { title: "Dynamic Weather Dashboard", description: "API calls for real-time weather data.", link: "#" }
        ]
    };

    const skillsContainer = document.getElementById('skills-container');
    const projectsGrid = document.getElementById('projects-grid');

    // 2. Function to Dynamically Render Skills
    function renderSkills() {
        portfolioData.skills.forEach(skill => {
            const skillCard = document.createElement('div');
            skillCard.className = 'skill-card';
            skillCard.innerHTML = `
                <h3>${skill.name}</h3>
                <div class="skill-bar">
                    <div class="skill-level" style="width: ${skill.level}%;"></div>
                </div>
                <p>${skill.level}% Proficiency</p>
            `;
            skillsContainer.appendChild(skillCard);
        });
    }

    // 3. Function to Dynamically Render Projects
    function renderProjects() {
        portfolioData.projects.forEach(project => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            projectCard.innerHTML = `
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <a href="${project.link}" target="_blank">View Project &rarr;</a>
            `;
            projectsGrid.appendChild(projectCard);
        });
    }

    // Initialize content rendering
    renderSkills();
    renderProjects();

    // 4. Smooth Scrolling for Navigation Links (Interactivity)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Offset by navbar height
                    behavior: 'smooth'
                });
            }
        });
    });

});