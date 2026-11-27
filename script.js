// Portfolio Renderer - Dynamically builds the portfolio from config.js

// Initialize portfolio on page load
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderPortfolio();
    setupSmoothScrolling();
    setupScrollAnimations();
    setupThemeToggle();
});

// Initialize theme from localStorage or default to dark mode
function initTheme() {
    const savedTheme = localStorage.getItem('portfolioTheme') || 'dark';
    setTheme(savedTheme);
}

// Set theme
function setTheme(theme) {
    const html = document.documentElement;
    if (theme === 'light') {
        html.classList.add('theme-light');
        localStorage.setItem('portfolioTheme', 'light');
        document.getElementById('themeToggle').querySelector('.theme-icon').textContent = '☀️';
    } else {
        html.classList.remove('theme-light');
        localStorage.setItem('portfolioTheme', 'dark');
        document.getElementById('themeToggle').querySelector('.theme-icon').textContent = '🌙';
    }
    currentTheme = theme;
}

let currentTheme = 'dark';

// Setup theme toggle
function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.addEventListener('click', () => {
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });
}

// Main function to render all portfolio sections
function renderPortfolio() {
    renderHero();
    renderSkills();
    renderExperience();
    renderProjects();
    renderAwardsCerts();
    renderIndependent();
    renderContact();
    renderFooter();
}

// Render hero section
function renderHero() {
    document.getElementById('heroName').textContent = portfolioConfig.name;
    const professionEl = document.getElementById('heroProfession');
    if (portfolioConfig.profession) {
        professionEl.textContent = portfolioConfig.profession;
        professionEl.style.display = '';
    } else {
        professionEl.style.display = 'none';
    }
    document.getElementById('heroTagline').textContent = portfolioConfig.tagline;
}

// Render skills section - Project Card Style (like Projects tab), all visible
function renderSkills() {
    const skillsContainer = document.getElementById('skillsContainer');
    skillsContainer.innerHTML = '';

    // PROFICIENCY GROUPS CONTAINER - horizontal layout
    const groupsContainer = document.createElement('div');
    groupsContainer.className = 'proficiency-groups-container';
    skillsContainer.appendChild(groupsContainer);

    // PROFICIENCY GROUPS - Each category as a PROJECT-STYLE CARD (always visible)
    const proficiencyGroups = [
        { key: 'expert', label: 'Expert / Advanced', color: 'var(--accent-primary)' },
        { key: 'proficient', label: 'Proficient', color: 'var(--text-secondary)' },
        { key: 'familiar', label: 'Familiar / Exploring', color: 'var(--text-secondary)' }
    ];

    proficiencyGroups.forEach(group => {
        const data = portfolioConfig.skills[group.key];
        if (!data || data.length === 0) return;

        const groupSection = document.createElement('div');
        groupSection.className = 'proficiency-group';

        const groupHeader = document.createElement('h3');
        groupHeader.className = 'proficiency-group-title';
        groupHeader.style.borderLeftColor = group.color;
        groupHeader.textContent = group.label;
        groupSection.appendChild(groupHeader);

        // PROJECT-STYLE GRID - each skill category = one card (like project cards)
        const groupGrid = document.createElement('div');
        groupGrid.className = 'skills-grid';
        groupSection.appendChild(groupGrid);

        data.forEach(skillGroup => {
            // Create a PROJECT-STYLE CARD for each skill category
            const skillCard = document.createElement('div');
            skillCard.className = 'skill-card project-style-card';

            // Card header with category title
            const cardHeader = document.createElement('div');
            cardHeader.className = 'skill-card-header';

            const title = document.createElement('h4');
            title.textContent = skillGroup.category;
            cardHeader.appendChild(title);

            skillCard.appendChild(cardHeader);

            // Tech tags section (like project cards)
            const tagsContainer = document.createElement('div');
            tagsContainer.className = 'tech-tags';

            skillGroup.items.forEach(skillName => {
                const tag = document.createElement('span');
                tag.className = 'tag';
                tag.textContent = skillName;
                tagsContainer.appendChild(tag);
            });

            skillCard.appendChild(tagsContainer);

            groupGrid.appendChild(skillCard);
        });

        groupsContainer.appendChild(groupSection);
    });
}

// Render Professional Experience
function renderExperience() {
    const container = document.getElementById('experienceContainer');
    container.innerHTML = '';

    portfolioConfig.experience.forEach(exp => {
        const expCard = document.createElement('div');
        expCard.className = 'experience-card';

        const header = document.createElement('div');
        header.className = 'experience-header';

        const title = document.createElement('h3');
        title.textContent = exp.role;
        header.appendChild(title);

        const meta = document.createElement('span');
        meta.className = 'experience-meta';
        meta.textContent = `${exp.company} ${exp.client ? `· ${exp.client}` : ''} · ${exp.period}`;
        header.appendChild(meta);

        expCard.appendChild(header);

        // Client & Domain info
        if (exp.client || exp.domain) {
            const meta2 = document.createElement('p');
            meta2.className = 'experience-submeta';
            meta2.style.cssText = 'color: var(--text-secondary); font-size: 0.85em; margin: 0.3em 0 0.8em;';
            meta2.textContent = `${exp.domain || ''} ${exp.location ? `· ${exp.location}` : ''}`;
            expCard.appendChild(meta2);
        }

        const list = document.createElement('ul');
        exp.highlights.forEach(point => {
            const li = document.createElement('li');
            li.textContent = point;
            list.appendChild(li);
        });

        expCard.appendChild(list);
        container.appendChild(expCard);
    });
}

// Render Professional Projects
function renderProjects() {
    const container = document.getElementById('projectsContainer');
    container.innerHTML = '';

    portfolioConfig.projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';

        const title = document.createElement('h3');
        title.textContent = project.title;
        projectCard.appendChild(title);

        const tags = document.createElement('div');
        tags.className = 'tech-tags';
        project.technologies.forEach(tech => {
            const tag = document.createElement('span');
            tag.className = 'tag';
            tag.textContent = tech;
            tags.appendChild(tag);
        });
        projectCard.appendChild(tags);

        const description = document.createElement('p');
        description.textContent = project.description;
        projectCard.appendChild(description);

        if (project.link && project.link !== '#') {
            const link = document.createElement('a');
            link.href = project.link;
            link.className = 'project-link';
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = 'View Project →';
            projectCard.appendChild(link);
        }

        container.appendChild(projectCard);
    });
}

// Render Awards & Certifications
function renderAwardsCerts() {
    const container = document.getElementById('awardsContainer');
    container.innerHTML = '';

    portfolioConfig.awardsCerts.forEach(item => {
        const card = document.createElement('div');
        card.className = 'award-card';
        card.style.cssText = 'background: var(--card-bg); padding: 1.2em; border-radius: 4px; border: 1px solid var(--border-color); margin-bottom: 0.8em;';

        const title = document.createElement('h4');
        title.style.cssText = 'margin: 0 0 0.3em; color: var(--text-primary); font-size: 1em;';
        title.textContent = item.title;
        card.appendChild(title);

        const issuer = document.createElement('p');
        issuer.style.cssText = 'margin: 0 0 0.6em; color: var(--accent-primary); font-size: 0.85em; font-weight: 500;';
        issuer.textContent = item.issuer;
        card.appendChild(issuer);

        if (item.details && item.details.length > 0) {
            const list = document.createElement('ul');
            list.style.cssText = 'margin: 0; padding-left: 1.2em; color: var(--text-secondary); font-size: 0.9em;';
            item.details.forEach(detail => {
                const li = document.createElement('li');
                li.style.cssText = 'margin: 0.2em 0;';
                li.textContent = detail;
                list.appendChild(li);
            });
            card.appendChild(list);
        }

        container.appendChild(card);
    });
}

// Render Independent Projects Section
function renderIndependent() {
    const intro = document.getElementById('breadthIntro');
    if (intro && portfolioConfig.breadthIntro) {
        intro.textContent = portfolioConfig.breadthIntro;
    }

    // Render Lab & Experiments
    const expContainer = document.getElementById('breadthExperienceContainer');
    expContainer.innerHTML = '';

    portfolioConfig.breadthExperience.forEach(exp => {
        const expCard = document.createElement('div');
        expCard.className = 'experience-card';

        const header = document.createElement('div');
        header.className = 'experience-header';

        const title = document.createElement('h3');
        title.textContent = exp.role;
        header.appendChild(title);

        const meta = document.createElement('span');
        meta.className = 'experience-meta';
        meta.textContent = `${exp.company} · ${exp.period}`;
        header.appendChild(meta);

        expCard.appendChild(header);

        if (exp.location) {
            const meta2 = document.createElement('p');
            meta2.className = 'experience-submeta';
            meta2.style.cssText = 'color: var(--text-secondary); font-size: 0.85em; margin: 0.3em 0 0.8em;';
            meta2.textContent = exp.location;
            expCard.appendChild(meta2);
        }

        const list = document.createElement('ul');
        exp.highlights.forEach(point => {
            const li = document.createElement('li');
            li.textContent = point;
            list.appendChild(li);
        });
        expCard.appendChild(list);
        expContainer.appendChild(expCard);
    });

    // Render Showcase Projects
    const projContainer = document.getElementById('breadthProjectsContainer');
    projContainer.innerHTML = '';

    portfolioConfig.breadthProjects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';

        const title = document.createElement('h3');
        title.textContent = project.title;
        projectCard.appendChild(title);

        const tags = document.createElement('div');
        tags.className = 'tech-tags';
        project.technologies.forEach(tech => {
            const tag = document.createElement('span');
            tag.className = 'tag';
            tag.textContent = tech;
            tags.appendChild(tag);
        });
        projectCard.appendChild(tags);

        const description = document.createElement('p');
        description.textContent = project.description;
        projectCard.appendChild(description);

        if (project.link) {
            const link = document.createElement('a');
            link.href = project.link;
            link.className = 'project-link';
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = 'View Project →';
            projectCard.appendChild(link);
        }

        projContainer.appendChild(projectCard);
    });
}

// Render contact section
function renderContact() {
    const contactLinksContainer = document.getElementById('contactLinksContainer');
    contactLinksContainer.innerHTML = '';

    const emailLink = document.createElement('a');
    emailLink.href = `mailto:${portfolioConfig.contact.email}`;
    emailLink.className = 'contact-btn';
    emailLink.textContent = 'Email Me';
    contactLinksContainer.appendChild(emailLink);

    if (portfolioConfig.contact.phone) {
        const phoneLink = document.createElement('a');
        phoneLink.href = `tel:${portfolioConfig.contact.phone.replace(/\s+/g, '')}`;
        phoneLink.className = 'contact-btn secondary';
        phoneLink.textContent = 'Call';
        contactLinksContainer.appendChild(phoneLink);
    }

    if (portfolioConfig.contact.github) {
        const githubLink = document.createElement('a');
        githubLink.href = portfolioConfig.contact.github;
        githubLink.className = 'contact-btn secondary';
        githubLink.target = '_blank';
        githubLink.rel = 'noopener noreferrer';
        githubLink.textContent = 'GitHub';
        contactLinksContainer.appendChild(githubLink);
    }

    if (portfolioConfig.contact.linkedin) {
        const linkedinLink = document.createElement('a');
        linkedinLink.href = portfolioConfig.contact.linkedin;
        linkedinLink.className = 'contact-btn secondary';
        linkedinLink.target = '_blank';
        linkedinLink.rel = 'noopener noreferrer';
        linkedinLink.textContent = 'LinkedIn';
        contactLinksContainer.appendChild(linkedinLink);
    }
}

// Render footer
function renderFooter() {
    const footerText = document.getElementById('footerText');
    footerText.textContent = `© ${portfolioConfig.year} ${portfolioConfig.name}. All rights reserved.`;
}

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add scroll animation for cards
function setupScrollAnimations() {
    // Scroll animations disabled for minimalist portfolio design
}