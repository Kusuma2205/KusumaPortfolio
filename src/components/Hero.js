import { AiFillEye, AiOutlineFileText } from "react-icons/ai";
import { BiPhoneCall } from "react-icons/bi";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6"
      style={{
        background: "linear-gradient(to bottom right, #e3f2fd, #f3e5f5)",
      }}
    >
      {/* Title */}
      <h2 className="text-5xl sm:text-6xl lg:text-7xl font-normal text-black mb-6 leading-tight">
        Hello, I'm <span className="text-blue-600 font-medium">Kusuma</span>
      </h2>

      {/* Subtitle */}
      <p className="text-lg sm:text-xl font-normal text-gray-700 leading-relaxed mb-10 max-w-3xl">
        IT Undergraduate specializing in{" "}
        <span className="text-blue-600 font-medium">software development</span>{" "}
        and{" "}
        <span className="text-purple-600 font-medium">cloud security</span>
      </p>

      {/* Action Buttons */}
      <div className="flex gap-6 flex-wrap justify-center">
        {/* View My Work */}
        <a
          href="#projects"
          className="flex items-center gap-3 px-9 py-3 rounded-full text-white text-base font-medium shadow-md transition hover:scale-105"
          style={{ backgroundColor: "#2667ff" }}
        >
          <AiFillEye size={20} />
          View My Work
        </a>

        {/* Get in Touch */}
        <a
          href="#contact"
          className="flex items-center gap-3 px-9 py-3 rounded-full text-base font-medium shadow-md transition hover:bg-blue-50"
          style={{
            backgroundColor: "#ffffff",
            color: "#2667ff",
            border: "1.5px solid #cfd6e3",
          }}
        >
          <BiPhoneCall size={20} />
          Get in Touch
        </a>

        {/* View My Resume */}
        <a
          href="https://drive.google.com/file/d/1yUHoHgj07q_68tKDiuiX6ApxgkUuiX5d/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-9 py-3 rounded-full text-white text-base font-medium shadow-md transition hover:scale-105"
          style={{ backgroundColor: "#2e9e44" }}
        >
          <AiOutlineFileText size={20} />
          View My Resume
        </a>
      </div>
    </section>
  );
}
