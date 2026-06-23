import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaArrowRight,
  FaDownload,
  FaCheckCircle,
} from "react-icons/fa";
import profilepic from "../assets/portfolio.png";

export default function Hero() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  const techs = [
    "React",
    "Node.js",
    "MongoDB",
    "Express",
    "WordPress",
  ];

  return (
   <section className="relative min-h-screen bg-[#030712] overflow-hidden flex items-center pt-36">

      {/* Background Glow */}
      <div className="absolute top-20 left-1/4 w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[120px]"></div>

      <div className="absolute bottom-10 right-20 w-[350px] h-[350px] bg-purple-600/20 rounded-full blur-[120px]"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 grid lg:grid-cols-[1.2fr_0.8fr] gap-20 items-start relative z-10">

        {/* LEFT SIDE */}
        <div className="space-y-8">

          {/* Available Badge */}


          {/* Heading */}
          <div data-aos="fade-right">
             <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] text-white">
    Hi, I'm{" "}
    <span className="text-indigo-500">
      Pankaj Joshi
    </span>
  </h1>
          </div>

          {/* Description */}
          <p
            data-aos="fade-right"
            data-aos-delay="150"
            className="text-gray-400 text-lg leading-relaxed max-w-2xl"
          >
            I help businesses and startups build modern,
            responsive, and SEO-friendly websites and web
            applications using MERN Stack and WordPress.
            I specialize in creating high-performance
            applications with clean UI/UX and scalable
            architecture.
          </p>

          {/* Tech Stack */}
          <div
            data-aos="fade-right"
            data-aos-delay="250"
            className="flex flex-wrap gap-3"
          >
            {techs.map((tech, index) => (
              <span
                key={index}
                className="
                  px-4
                  py-2
                  rounded-full
                  bg-gray-900
                  border
                  border-gray-700
                  text-gray-300
                  hover:border-indigo-500
                  hover:text-indigo-400
                  transition
                "
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Highlights */}
          <div
            data-aos="fade-right"
            data-aos-delay="300"
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {[
              "Responsive Design",
              "SEO Friendly Websites",
              "REST APIs & Authentication",
              "Freelance & Remote Projects",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-gray-300"
              >
                <FaCheckCircle className="text-indigo-500" />
                {item}
              </div>
            ))}
          </div>

          {/* Stats */}
         

          {/* Buttons */}
          <div
            data-aos="fade-right"
            data-aos-delay="450"
            className="flex flex-wrap gap-5 pt-4"
          >
            <a
              href="#contact"
              className="
                inline-flex
                items-center
                gap-3
                px-8
                py-4
                bg-indigo-600
                rounded-xl
                text-white
                font-semibold
                hover:bg-indigo-700
                hover:scale-105
                transition-all
                duration-300
                shadow-lg
              "
            >
              Hire Me
              <FaArrowRight />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="
                inline-flex
                items-center
                gap-3
                px-8
                py-4
                rounded-xl
                border
                border-gray-700
                text-gray-300
                hover:border-indigo-500
                hover:text-white
                hover:bg-gray-900
                transition-all
                duration-300
              "
            >
              <FaDownload />
              Resume
            </a>
          </div>
        </div>

        {/* RIGHT SIDE */}
<div
  data-aos="fade-left"
  className="flex justify-center lg:justify-end lg:pt-8"
>
  <div className="relative">

    {/* Main Glow */}
    <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-[100px] scale-125"></div>

    {/* Secondary Glow */}
    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl"></div>

    {/* Glass Card */}
    <div
      className="
        relative
        p-4
        rounded-[40px]
        bg-white/5
        backdrop-blur-xl
        border border-white/10
        shadow-[0_20px_60px_rgba(0,0,0,0.5)]
      "
    >
      {/* Experience Badge */}
      {/* <div
        className="
          absolute
          -top-5
          -left-5
          px-4
          py-2
          rounded-2xl
          bg-gray-900/80
          backdrop-blur-md
          border border-gray-700
          shadow-lg
        "
      >
      </div> */}

      {/* Availability Badge */}
      <div
        className="
          absolute
          -bottom-5
          -right-5
          px-4
          py-2
          rounded-2xl
          bg-gray-900/80
          backdrop-blur-md
          border border-green-500/40
          shadow-lg
        "
      >
        <p className="text-green-400 font-medium">
          🟢 Available for Freelance
        </p>
      </div>

      {/* Image */}
      <img
        src={profilepic}
        alt="Pankaj Joshi"
        className="
          w-72
          h-72
          md:w-[420px]
          md:h-[420px]
          object-contain
          rounded-[30px]
          transition-all
          duration-500
          hover:scale-105
        "
      />
    </div>
  </div>
</div>

      </div>
    </section>
  );
}