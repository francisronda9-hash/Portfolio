(() => {
  const groups = window.PORTFOLIO_DATA?.skills;
  const spotlight = document.getElementById('skill-spotlight');

  if (!groups) return;

  const groupNames = {
    languages: 'Programming Languages',
    frameworks: 'Frameworks & Libraries',
    databases: 'Databases & Services',
    tools: 'Tools & Platforms'
  };

  // Introductory descriptions, not a claim of professional skill levels.
  const descriptions = {
    HTML: 'Structure and organize responsive web interfaces using semantic markup.',
    CSS: 'Design layouts, visual styles, and animations for responsive websites.',
    JavaScript: 'Build interactive websites with dynamic content and user interactions.',
    Python: 'Work with scripting and backend application logic.',
    Java: 'Work with object-oriented programming concepts and application logic.',
    PHP: 'Develop server-side features for web applications.',
    Swift: 'Create iOS applications in the Apple development ecosystem.',
    'C++': 'Practice general programming, data structures, and problem solving.',
    Flutter: 'Build cross-platform interfaces using Dart and reusable widgets.',
    Django: 'Develop backend services, APIs, and application logic in Python.',
    Laravel: 'Build structured server-side web applications with PHP.',
    SwiftUI: 'Design declarative interfaces for native Apple apps.',
    'React Native': 'Explore cross-platform mobile UI development.',
    MySQL: 'Store and query structured data in relational databases.',
    PostgreSQL: 'Use a relational database for application data and queries.',
    Firebase: 'Work with authentication and cloud-backed app data.',
    SQLite: 'Manage lightweight local relational databases.',
    SwiftData: 'Persist and query local data in Swift applications.',
    Git: 'Track changes to source code and collaborate across versions.',
    GitHub: 'Share repositories and collaborate on development projects.',
    'VS Code': 'Edit, debug, and manage web development projects.',
    Figma: 'Plan interfaces, layouts, and UI prototypes.',
    Postman: 'Explore and test HTTP APIs.',
    Xcode: 'Build and test native Apple applications.',
    Canva: 'Prepare simple graphics and presentation assets.'
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const skillButtons = [];

  Object.entries(groups).forEach(([group, skills]) => {
    const list = document.getElementById(`${group}-list`);
    if (!list) return;

    skills.forEach((skill) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'tech-item';
      button.title = `Explore ${skill.name}`;
      button.setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-label', `Explore ${skill.name}`);

      const mark = document.createElement('span');
      mark.className = 'tech-mark';
      mark.textContent = skill.mark;
      mark.style.setProperty('--tech-color', skill.color);
      mark.style.setProperty('--tech-bg', skill.bg);

      const label = document.createElement('span');
      label.className = 'tech-label';
      label.textContent = skill.name;
      button.append(mark, label);
      list.appendChild(button);
      skillButtons.push(button);

      button.addEventListener('click', () => {
        skillButtons.forEach((item) => {
          const isSelected = item === button;
          item.classList.toggle('is-selected', isSelected);
          item.setAttribute('aria-pressed', String(isSelected));
        });

        document.getElementById('skill-spotlight-mark').textContent = skill.mark;
        document.getElementById('skill-spotlight-name').textContent = skill.name;
        document.getElementById('skill-spotlight-category').textContent = groupNames[group];
        document.getElementById('skill-spotlight-description').textContent =
          descriptions[skill.name] || 'A technology I am exploring as part of my development toolkit.';

        spotlight.classList.remove('is-changing');
        void spotlight.offsetWidth;
        spotlight.classList.add('is-changing');

        // Use the same visible, easing-based scroll as the top navigation.
        // Fall back to native scrolling if navigation.js has not loaded.
        if (typeof window.portfolioScrollToElement === 'function') {
          window.portfolioScrollToElement(spotlight, { align: 'center' });
        } else {
          spotlight.scrollIntoView({
            behavior: reduceMotion ? 'instant' : 'smooth',
            block: 'center'
          });
        }
      });
    });
  });

  // Header buttons expand/collapse category tiles.
  document.querySelectorAll('.skill-group-title').forEach((button) => {
    button.addEventListener('click', () => {
      const card = button.closest('.skill-group');
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!isExpanded));
      card.classList.toggle('is-collapsed', isExpanded);
    });
  });
})();
