import htmlIcon from "../assets/icons/html-5.png";
import cssIcon from "../assets/icons/css-3.png";
import jsIcon from "../assets/icons/java-script.png";
import pythonIcon from "../assets/icons/python.png";
import javaIcon from "../assets/icons/java.png";
import cIcon from "../assets/icons/letter-c.png";
import figmaIcon from "../assets/icons/figma.png";
import gitIcon from "../assets/icons/git.png";
import vscodeIcon from "../assets/icons/vscode.png";
import eclipseIcon from "../assets/icons/eclipse.png";
import postmanIcon from "../assets/icons/postman.png";
import reactIcon from "../assets/icons/react.png";
import githubIcon from "../assets/icons/github.png";
import djangoIcon from "../assets/icons/django.png";
import sqlIcon from "../assets/icons/sql.png"; // ✅ Added SQL icon
import mlIcon from "../assets/icons/ml.png";
import aiIcon from "../assets/icons/ai.png";
import dsIcon from "../assets/icons/ds.png";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 px-6"
      style={{
        background: "linear-gradient(to bottom right, #e3f2fd, #f3e5f5)",
      }}
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-black mb-12">
          <span className="text-blue-600">Skills</span> & Technologies
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Frontend */}
          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="text-2xl font-semibold text-purple-700 mb-6 text-center">
              Frontend
            </h3>
            <div className="flex justify-center gap-8 flex-wrap">
              <div className="flex flex-col items-center">
                <img src={htmlIcon} alt="HTML" className="w-12 h-12 mb-2" />
                <span className="text-sm font-medium text-gray-700">HTML</span>
              </div>
              <div className="flex flex-col items-center">
                <img src={cssIcon} alt="CSS" className="w-12 h-12 mb-2" />
                <span className="text-sm font-medium text-gray-700">CSS</span>
              </div>
              <div className="flex flex-col items-center">
                <img src={jsIcon} alt="JavaScript" className="w-12 h-12 mb-2" />
                <span className="text-sm font-medium text-gray-700">
                  JavaScript
                </span>
              </div>
              <div className="flex flex-col items-center">
                <img src={reactIcon} alt="React" className="w-12 h-12 mb-2" />
                <span className="text-sm font-medium text-gray-700">React</span>
              </div>
            </div>
          </div>

          {/* Programming Languages */}
          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="text-2xl font-semibold text-purple-700 mb-6 text-center">
              Programming Languages
            </h3>
            <div className="flex justify-center gap-8 flex-wrap">
              <div className="flex flex-col items-center">
                <img src={pythonIcon} alt="Python" className="w-12 h-12 mb-2" />
                <span className="text-sm font-medium text-gray-700">Python</span>
              </div>
              <div className="flex flex-col items-center">
                <img src={javaIcon} alt="Java" className="w-12 h-12 mb-2" />
                <span className="text-sm font-medium text-gray-700">Java</span>
              </div>
              <div className="flex flex-col items-center">
                <img src={cIcon} alt="C" className="w-12 h-12 mb-2" />
                <span className="text-sm font-medium text-gray-700">C</span>
              </div>
            </div>
          </div>

          {/* Backend Frameworks */}
          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="text-2xl font-semibold text-purple-700 mb-6 text-center">
              Backend Frameworks & Databases
            </h3>
            <div className="flex justify-center gap-8 flex-wrap">
              <div className="flex flex-col items-center">
                <img src={djangoIcon} alt="Django" className="w-12 h-12 mb-2" />
                <span className="text-sm font-medium text-gray-700">Django</span>
              </div>
              <div className="flex flex-col items-center">
                <img src={sqlIcon} alt="SQL" className="w-12 h-12 mb-2" />
                <span className="text-sm font-medium text-gray-700">SQL</span>
              </div>
            </div>
          </div>

          {/* Data Science & AI */}
          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="text-2xl font-semibold text-purple-700 mb-6 text-center">
              Data Science & AI
            </h3>
            <div className="flex justify-center gap-8 flex-wrap">
              <div className="flex flex-col items-center">
                <img src={mlIcon} alt="Machine Learning" className="w-12 h-12 mb-2" />
                <span className="text-sm font-medium text-gray-700">Machine Learning</span>
              </div>
              <div className="flex flex-col items-center">
                <img src={aiIcon} alt="Artificial Intelligence" className="w-12 h-12 mb-2" />
                <span className="text-sm font-medium text-gray-700">Artificial Intelligence</span>
              </div>
              <div className="flex flex-col items-center">
                <img src={dsIcon} alt="Data Science" className="w-12 h-12 mb-2" />
                <span className="text-sm font-medium text-gray-700">Data Science</span>
              </div>
            </div>
          </div>

          {/* Design & Version Control */}
          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="text-2xl font-semibold text-purple-700 mb-6 text-center">
              Design & Version Control
            </h3>
            <div className="flex justify-center gap-8 flex-wrap">
              <div className="flex flex-col items-center">
                <img src={figmaIcon} alt="Figma" className="w-12 h-12 mb-2" />
                <span className="text-sm font-medium text-gray-700">Figma</span>
              </div>
              <div className="flex flex-col items-center">
                <img src={gitIcon} alt="Git" className="w-12 h-12 mb-2" />
                <span className="text-sm font-medium text-gray-700">Git</span>
              </div>
              <div className="flex flex-col items-center">
                <img src={githubIcon} alt="GitHub" className="w-12 h-12 mb-2" />
                <span className="text-sm font-medium text-gray-700">
                  GitHub
                </span>
              </div>
            </div>
          </div>

          {/* Tools & IDEs */}
          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="text-2xl font-semibold text-purple-700 mb-6 text-center">
              Tools & IDEs
            </h3>
            <div className="flex justify-center gap-8 flex-wrap">
              <div className="flex flex-col items-center">
                <img
                  src={vscodeIcon}
                  alt="VS Code"
                  className="w-12 h-12 mb-2"
                />
                <span className="text-sm font-medium text-gray-700">
                  VS Code
                </span>
              </div>
              <div className="flex flex-col items-center">
                <img
                  src={eclipseIcon}
                  alt="Eclipse"
                  className="w-12 h-12 mb-2"
                />
                <span className="text-sm font-medium text-gray-700">
                  Eclipse
                </span>
              </div>
              <div className="flex flex-col items-center">
                <img
                  src={postmanIcon}
                  alt="Postman"
                  className="w-12 h-12 mb-2"
                />
                <span className="text-sm font-medium text-gray-700">
                  Postman
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
