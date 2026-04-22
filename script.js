// script.js

// Project Data Array
const projects = [
    {
        title: "BooksHelp App",
        description: "A web-based application that helps users explore and manage books easily",
        image: "Bookshelp.png",
        link: "https://ciciejxx.github.io/bookshelp.app/"
    },
    {
        id: 2,
        title: "Notes App",
        description: "A simple web-based notes application to create, manage, and delete notes.",
        image: "Notes App.png",
        shortDesc: "A simple web-based notes application to create, manage, and delete notes.",
        link: "https://ciciejxx.github.io/notes/"
    },
    {
        id: 3,
        title: "Ayam Geprek Website",
        description: "Website sederhana untuk menu dan pemesanan ayam geprek.",
        image: "Ayam Geprek Website.png",
        shortDesc: "Website sederhana untuk menu dan pemesanan ayam geprek.",
        link: "https://ciciejxx.github.io/ayamgeprek/"
    },
    {
        title: "Personal Website",
        description: "A simple personal website",
        image: "personal.png",
        link: "https://ciciejxx.github.io/siti_123/"
    },
    {
        title: "Profile Website",
        description: "A personal profile website",
        image: "profileweb.png",
        link: "https://ciciejxx.github.io/profile/"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const portfolioGrid = document.getElementById('portfolio-grid');
    const mainContent = document.getElementById('main-content');
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const themeIcon = document.getElementById('theme-icon');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Theme Toggle Logic
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        if (document.body.classList.contains('light-mode')) {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'dark');
        }
    });

    // Mobile Menu Toggle
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.querySelector('i').classList.toggle('fa-bars');
        hamburger.querySelector('i').classList.toggle('fa-times');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.querySelector('i').classList.add('fa-bars');
            hamburger.querySelector('i').classList.remove('fa-times');
        });
    });


    // Render Projects
    function renderProjects() {
        portfolioGrid.innerHTML = '';
        projects.forEach(project => {
            const card = document.createElement('div');
            card.className = 'portfolio-card';
            card.innerHTML = `
                <div class="portfolio-img-container">
                    <img src="${project.image}" alt="${project.title}" class="portfolio-img">
                </div>
                <div class="portfolio-info">
                    <h3>${project.title}</h3>
                    <p>${project.shortDesc}</p>
                    ${project.link ? `<span class="live-demo-badge"><i class="fas fa-external-link-alt"></i> Live Demo</span>` : ''}
                </div>
            `;

            // Add click event to open link in new tab
            card.addEventListener('click', () => {
                if (project.link) {
                    window.open(project.link, '_blank');
                }
            });

            portfolioGrid.appendChild(card);
        });
    }



    // Initial render
    renderProjects();
});
