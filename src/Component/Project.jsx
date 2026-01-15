import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// React Icons
import { FaReact, FaNodeJs, FaStripe, FaExternalLinkAlt } from "react-icons/fa";
import { SiMongodb, SiExpress, SiTailwindcss } from "react-icons/si";
import { RiSeoFill } from "react-icons/ri";

export default function Projects() {
  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <section id="projects" className="py-20 max-w-7xl mx-auto px-6">
      {/* Section Heading */}
      <h3
        className="text-3xl font-bold text-center mb-4"
        data-aos="fade-up"
      >
        My Work
      </h3>
      <p
        className="text-gray-400 text-center max-w-2xl mx-auto mb-12"
        data-aos="fade-up"
        data-aos-delay="150"
      >
        A collection of full-stack MERN applications and professional websites
        built for real-world use cases and freelance clients.
      </p>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        <Project
          title="E-Commerce Platform"
          desc="A complete MERN e-commerce solution featuring product management, authentication, cart, orders, online payments, and an admin dashboard."
          tech={[
            { name: "React", icon: <FaReact /> },
            { name: "Node.js", icon: <FaNodeJs /> },
            { name: "MongoDB", icon: <SiMongodb /> },
            { name: "Stripe", icon: <FaStripe /> },
          ]}
          delay={0}
          link="#" // placeholder
        />

        <Project
          title="Task Management System"
          desc="Role-based task management system with JWT authentication, dashboards, CRUD operations, and activity tracking."
          tech={[
            { name: "React", icon: <FaReact /> },
            { name: "Express", icon: <SiExpress /> },
            { name: "MongoDB", icon: <SiMongodb /> },
            { name: "JWT Auth", icon: <FaNodeJs /> },
          ]}
          delay={150}
          link="#" // placeholder
        />

        <Project
          title="Business Website"
          desc="High-conversion responsive business website optimized for SEO, performance, and lead generation with a modern UI."
          tech={[
            { name: "React", icon: <FaReact /> },
            { name: "Tailwind", icon: <SiTailwindcss /> },
            { name: "SEO", icon: <RiSeoFill /> },
          ]}
          delay={300}
          link="#" // placeholder
        />

        {/* New Project: Lotus Fabrication */}
        <Project
          title="Lotus Fabrication"
          desc="A professional e-commerce website for Lotus Fabrication showcasing flex banners, posters, product catalogs, and custom ordering. Built for a complete online branding experience."
          tech={[
            { name: "React", icon: <FaReact /> },
            { name: "Node.js", icon: <FaNodeJs /> },
            { name: "MongoDB", icon: <SiMongodb /> },
            { name: "Tailwind", icon: <SiTailwindcss /> },
          ]}
          delay={450}
          link="https://lotusfabrication.com/"
        />
      </div>
    </section>
  );
}

function Project({ title, desc, tech, delay, link }) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className="
        bg-gray-900 
        p-6 
        rounded-2xl 
        flex 
        flex-col 
        justify-between
        transition-all 
        duration-300
        hover:scale-105
        hover:shadow-2xl
        hover:border
        hover:border-indigo-500/40
      "
    >
      {/* Project Content */}
      <div>
        <h4 className="text-xl font-semibold mb-3 text-white">
          {title}
        </h4>
        <p className="text-gray-400 mb-5 leading-relaxed">
          {desc}
        </p>

        {/* Tech Stack with Icons */}
        <div className="flex flex-wrap gap-3 mb-6">
          {tech.map((item, index) => (
            <span
              key={index}
              className="
                flex 
                items-center 
                gap-2 
                text-xs 
                bg-gray-800 
                text-indigo-400 
                px-3 
                py-1 
                rounded-full
              "
            >
              <span className="text-sm">{item.icon}</span>
              {item.name}
            </span>
          ))}
        </div>
      </div>

      {/* Button */}
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="
          flex 
          items-center 
          justify-center 
          gap-2
          mt-auto
          bg-indigo-600 
          hover:bg-indigo-700 
          text-white 
          py-2 
          rounded-lg 
          font-medium
          transition
        "
      >
        View Project <FaExternalLinkAlt className="text-sm" />
      </a>
    </div>
  );
}
