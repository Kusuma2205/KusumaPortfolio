import React from 'react';
import careerImg from '../assets/icons/career.png';
import portfolioImg from '../assets/icons/portfolio.png';
import chatbotImg from '../assets/icons/chatbot.png';
import retentionImg from '../assets/icons/retention.png';

function Projects() {
  const projects = [
    {
      title: "Career Guidance Platform",
      description: "Platform that helps students explore career paths based on interests and needs.",
      tags: ["Web Application"],
      github: "https://github.com/Kusuma2205/CareerGuidancePlatform.git",
      color: "blue",
      image: careerImg,
    },
    {
      title: "Portfolio Website",
      description: "A responsive personal portfolio to showcase skills and projects using modern web technologies.",
      tags: ["HTML", "Tailwind CSS"],
      github: "https://github.com/Kusuma2205/Portfolio.git",
      color: "green",
      image: portfolioImg,
    },
    {
      title: "Health Chat Bot",
      description: "Interactive chatbot using React, Django, and MySQL. Integrated NLP for symptom-based guidance, reducing manual querying effort by 40%.",
      tags: ["Full Stack", "React", "Django", "MySQL"],
      github: "https://github.com/Kusuma2205/Health-ChatBot.git",
      color: "yellow",
      image: chatbotImg,
    },
    {
      title: "Customer Retention Dashboard",
      description: "AI-powered dashboard using Random Forest to predict real-time customer churn, designed to improve retention strategies by identifying high-risk segments.",
      tags: ["Machine Learning", "Flask", "Python", "React"],
      github: "https://github.com/Kusuma2205/customer-segmentation-retention.git",
      color: "purple",
      image: retentionImg,
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-black mb-12">
          <span className="text-blue-600">Featured</span> Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div key={index} className="bg-white shadow-lg rounded-lg p-6 flex flex-col justify-between">
              <div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover rounded mb-4"
                />
                <h3 className={`text-xl font-semibold text-${project.color}-700 mb-2`}>
                  {project.title}
                </h3>
                <p className="text-gray-700 text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className={`bg-${project.color}-100 text-${project.color}-700 text-xs px-2 py-1 rounded`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex justify-center mt-auto">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-blue-600 hover:underline"
                >
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
