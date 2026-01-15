import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// React Icons
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaWordpress,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiPostman,
  SiFirebase,
  SiVite,
  SiWoocommerce,
} from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "HTML5", icon: <FaHtml5 /> },
    { name: "CSS3", icon: <FaCss3Alt /> },
    { name: "JavaScript (ES6+)", icon: <FaJs /> },
    { name: "React", icon: <FaReact /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss /> },
    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "Express.js", icon: <SiExpress /> },
    { name: "MongoDB", icon: <SiMongodb /> },
    { name: "Git & GitHub", icon: <FaGitAlt /> },
    { name: "WordPress", icon: <FaWordpress /> },
    { name: "WooCommerce", icon: <SiWoocommerce /> },
    { name: "Postman", icon: <SiPostman /> },
    { name: "Firebase", icon: <SiFirebase /> },
    { name: "Vite", icon: <SiVite /> },
  ];

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <section id="skills" className="py-20 bg-gray-900">
      {/* Heading */}
      <h3
        className="text-3xl font-bold text-center mb-4"
        data-aos="fade-up"
      >
        Skills
      </h3>
      <p
        className="text-gray-400 text-center max-w-2xl mx-auto mb-12"
        data-aos="fade-up"
        data-aos-delay="150"
      >
        Technologies and tools I use to build modern, scalable, and
        high-performance web applications.
      </p>

      {/* Skills Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 px-6">
        {skills.map((skill, index) => (
          <div
            key={index}
            data-aos="zoom-in"
            data-aos-delay={index * 50}
            className="
              bg-gray-950 
              p-6 
              rounded-xl 
              flex 
              flex-col 
              items-center 
              gap-3
              cursor-pointer
              transition-all 
              duration-300
              hover:scale-110
              hover:bg-indigo-600
              hover:text-white
              hover:shadow-2xl
            "
          >
            <span className="text-4xl text-indigo-400">
              {skill.icon}
            </span>
            <span className="text-sm font-medium text-center">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
