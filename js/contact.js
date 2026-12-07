(() => {
  const config = window.PORTFOLIO_CONFIG || {};
  const email = document.querySelector('[data-contact-email]');
  const github = document.querySelector('[data-contact-github]');
  const linkedin = document.querySelector('[data-contact-linkedin]');

  if (email && config.contactEmail) {
    email.textContent = config.contactEmail;
    email.href = `mailto:${config.contactEmail}`;
  }

  if (github && config.githubUrl) {
    github.textContent = config.githubUrl.replace(/^https?:\/\//, '');
    github.href = config.githubUrl;
  }

  if (linkedin && config.linkedinUrl) {
    linkedin.textContent = config.linkedinUrl.replace(/^https?:\/\//, '');
    linkedin.href = config.linkedinUrl;
  }

  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!config.contactEmail || !validEmail.test(config.contactEmail)) {
      window.showPortfolioToast?.('Set your real contactEmail in js/config.js before enabling email.');
      return;
    }

    const name = document.getElementById('contact-name').value.trim();
    const sender = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${sender}\n\n${message}`);

    window.location.href = `mailto:${config.contactEmail}?subject=${subject}&body=${body}`;
    window.showPortfolioToast?.('Your email app should open with the message ready to send.');
  });
})();
