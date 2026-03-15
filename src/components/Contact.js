import React from 'react';
import { MdEmail, MdPhone } from 'react-icons/md';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

function Contact() {
  return (
    <section id="contact" className="bg-[#0a192f] text-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-blue-400 mb-6">Get In Touch</h2>
        <p className="text-gray-300 text-base mb-12">
          I'm always open to new opportunities and collaborations. Feel free to connect!
        </p>

        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          {/* Email */}
          <div className="flex items-center space-x-4">
            <MdEmail className="text-blue-400 text-3xl" />
            <div className="text-left">
              <p className="text-sm text-gray-400">Email</p>
              <a
                href="mailto:bandarupallikusuma@gmail.com"
                className="text-base text-white hover:text-blue-300"
              >
                bandarupallikusuma@gmail.com
              </a>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center space-x-4">
            <MdPhone className="text-blue-400 text-3xl" />
            <div className="text-left">
              <p className="text-sm text-gray-400">Phone</p>
              <a href="tel:+916300889683" className="text-base text-white hover:text-blue-300">
                +91 6300889683
              </a>
            </div>
          </div>

          {/* GitHub */}
          <div className="flex items-center space-x-4">
            <FaGithub className="text-blue-400 text-3xl" />
            <div className="text-left">
              <p className="text-sm text-gray-400">GitHub</p>
              <a
                href="https://github.com/Kusuma2205"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base text-white hover:text-blue-300"
              >
                github.com/Kusuma2205
              </a>
            </div>
          </div>

          {/* LinkedIn */}
          <div className="flex items-center space-x-4">
            <FaLinkedin className="text-blue-400 text-3xl" />
            <div className="text-left">
              <p className="text-sm text-gray-400">LinkedIn</p>
              <a
                href="https://www.linkedin.com/in/kusumabandarupalli/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base text-white hover:text-blue-300"
              >
                linkedin.com/in/kusumabandarupalli
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;