import React from 'react';
import { FaMedal } from 'react-icons/fa'; // Medal-style certification icon

function Certifications() {
  const certifications = [
    {
      category: "Data Science",
      title: "Introduction to Data Science",
      source: "Cisco Networking Academy – 12 Mar 2026",
      description:
        "Successfully completed the Introduction to Data Science course through the Cisco Networking Academy program.",
      certificateUrl: "/cisco_cert.png",
    },
    {
      category: "Artificial Intelligence",
      title: "Claude with the Anthropic API",
      source: "Anthropic – March 5, 2026",
      description:
        "Certificate of completion for mastering the Claude AI models and the Anthropic API.",
      certificateUrl: "https://verify.skilljar.com/c/in62fngrw6yw", // Linked to the verification URL and/or image
    },
    {
      category: "Cloud Computing",
      title: "AWS Certified Cloud Practitioner",
      source: "Amazon Web Services",
      description:
        "Foundational certification validating overall understanding of the AWS Cloud platform.",
      certificateUrl: "#", // Placeholder
    },
    {
      category: "Programming",
      title: "Java Fundamentals",
      source: "Infosys Springboard",
      description:
        "Demonstrated core understanding of Java programming concepts and object-oriented principles.",
      certificateUrl: "#", // Placeholder
    },
    {
      category: "Database",
      title: "SQL (Basic)",
      source: "HackerRank",
      description:
        "Verified foundational skills in SQL querying and database management.",
      certificateUrl: "#", // Placeholder
    },
    {
      category: "CRM",
      title: "Salesforce Administrator & App Builder",
      source: "Simplilearn",
      description:
        "Certification for configuring Salesforce and building custom applications.",
      certificateUrl: "#", // Placeholder
    }
  ];

  return (
    <section id="certifications" className="py-20 px-6 bg-gradient-to-br from-purple-100 to-white">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex items-center justify-center mb-6">
          <FaMedal className="text-yellow-500 text-4xl mr-2" />
          <h2 className="text-4xl font-bold text-gray-800">Certifications</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-10">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-lg p-6 text-left flex flex-col justify-between hover:shadow-xl transition"
            >
              <div>
                <h4 className="text-sm font-semibold text-blue-600 mb-1">{cert.category}</h4>
                <h3 className="text-lg font-bold text-purple-700 mb-2">{cert.title}</h3>
                <p className="text-xs text-gray-500 mb-3">{cert.source}</p>
                <p className="text-sm text-gray-700 mb-6">{cert.description}</p>
              </div>
              <a
                href={cert.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-block text-center bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium px-4 py-2 rounded hover:from-purple-600 hover:to-pink-600 transition"
              >
                View Certificate
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
