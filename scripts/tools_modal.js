document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('toolModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const closeBtn = modal.querySelector('.close-btn');

  // Tool descriptions
  const toolDescriptions = {
    "VS Code": "Visual Studio Code is a lightweight yet powerful code editor that supports multiple programming languages, extensions, and integrated debugging tools for streamlined full-stack development.",
    "Node.js": "Node.js and Express form a fast, scalable server-side JavaScript runtime and web framework used to build RESTful APIs, middleware pipelines, and full-stack MVC applications.",
    "GitHub": "Git and GitHub provide distributed version control, branch management, and collaborative workflows for tracking code changes and deploying static sites via GitHub Pages.",
    "pg Admin": "pgAdmin and MongoDB Compass/Atlas provide intuitive administration interfaces for designing schemas, running queries, and managing both relational (PostgreSQL) and NoSQL (MongoDB) databases.",
    "AWS Console": "The AWS Management Console provides centralized cloud infrastructure management across EC2, S3, Lambda, RDS, IAM, and VPC for deploying and securing cloud applications.",
    "Swagger": "Swagger (OpenAPI) and REST Clients enable interactive API documentation, schema validation, and endpoint testing to ensure reliable client-server integration.",
    "Render": "Render is a cloud hosting platform used to deploy, manage, and scale production Node.js web services, APIs, and managed databases directly from GitHub repositories.",
    ".NET / C#": ".NET and C# provide a strongly typed, object-oriented ecosystem for building structured, maintainable backend and cross-platform software applications."
  };

  // Open modal
  const learnBtns = document.querySelectorAll('.learn-btn');
  learnBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tool = btn.dataset.tool;
      modalTitle.textContent = tool;
      modalDesc.textContent = toolDescriptions[tool] || "Core development tool used in building and deploying software projects.";
      modal.classList.add('modal-show');
      document.body.style.overflow = 'hidden'; // lock scroll
    });
  });

  // Close modal
  closeBtn.addEventListener('click', () => {
    modal.classList.remove('modal-show');
    document.body.style.overflow = '';
  });

  // Close modal by clicking outside
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('modal-show');
      document.body.style.overflow = '';
    }
  });
});