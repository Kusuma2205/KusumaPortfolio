export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start gap-10">
        {/* Text Section - Left Side */}
        <div className="md:w-2/3 text-left">
          <h3 className="text-4xl font-bold text-purple-700 mb-6">About Me</h3>
          <p className="text-gray-800 text-xl leading-loose mb-6">
            An enthusiastic IT undergraduate with strong technical skills in <span className="text-purple-600 font-semibold">Python, Java and SQL</span>, along with effective communication, teamwork, and time management abilities. Looking for an opportunity to apply my knowledge, grow professionally, and contribute to meaningful projects.
          </p>
          <p className="text-gray-800 text-xl leading-loose mb-6">
            I recently completed an <span className="text-purple-600 font-semibold">AWS Data Engineering Virtual Internship</span> (Jan-March 2024), gaining hands-on experience in building and managing cloud-based data pipelines, and earned certifications from AICTE and EduSkills upon successful completion. I am currently pursuing my B.Tech in Information Technology at Vasireddy Venkatadri Institute of Technology (2022-2026) with strong foundational coursework in Data Structures, SQL, and Machine Learning.
          </p>
        </div>

        {/* Image Section - Right Side, slightly lowered */}
        <div className="md:w-1/3 flex justify-center md:justify-end md:items-start mt-16">
          <div className="w-72 h-72 rounded-full border-4 border-purple-500 overflow-hidden shadow-lg">
            <img
              src="/pic.jpg" // works if inside public folder
              alt="Kusuma"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
