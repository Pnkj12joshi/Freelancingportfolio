import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// Icons
import { FaWordpress, FaExternalLinkAlt } from "react-icons/fa";
import { SiTailwindcss, SiHtml5, SiCss3 } from "react-icons/si";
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
        Client Projects
      </h3>

      <p
        className="text-gray-400 text-center max-w-2xl mx-auto mb-12"
        data-aos="fade-up"
        data-aos-delay="150"
      >
        Real-world business websites built using WordPress and custom coding,
        focused on performance, SEO, responsiveness, and conversion optimization.
      </p>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Project
          title="Lotus Fabrication"
          desc="A professional business and product showcase website for a fabrication company, designed to improve online presence, branding, and customer inquiries."
          tech={[
            { name: "WordPress", icon: <FaWordpress /> },
            { name: "Custom HTML", icon: <SiHtml5 /> },
            { name: "CSS", icon: <SiCss3 /> },
            { name: "SEO", icon: <RiSeoFill /> },
          ]}
          delay={0}
          link="https://lotusfabrication.com/"
        />

        <Project
          title="MummaLife"
          desc="A lifestyle and wellness website built with a clean, user-friendly design and optimized for mobile users and search engines."
          tech={[
            { name: "WordPress", icon: <FaWordpress /> },
            { name: "Custom Styling", icon: <SiTailwindcss /> },
            { name: "SEO", icon: <RiSeoFill /> },
          ]}
          delay={150}
          link="https://mummalife.com/"
        />

        <Project
          title="Karigar Creations"
          desc="An e-commerce-focused website showcasing handcrafted products with a smooth browsing experience and strong visual branding."
          tech={[
            { name: "WordPress", icon: <FaWordpress /> },
            { name: "HTML/CSS", icon: <SiHtml5 /> },
            { name: "SEO", icon: <RiSeoFill /> },
          ]}
          delay={300}
          link="https://karigarcreations.com/"
        />

        <Project
          title="Chhavi Shop"
          desc="A modern online store designed for product display, conversions, and mobile-first shopping experience."
          tech={[
            { name: "WordPress", icon: <FaWordpress /> },
            { name: "Custom CSS", icon: <SiCss3 /> },
            { name: "SEO", icon: <RiSeoFill /> },
          ]}
          delay={450}
          link="https://chhavi.shop/"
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
      <div>
        <h4 className="text-xl font-semibold mb-3 text-white">
          {title}
        </h4>

        <p className="text-gray-400 mb-5 leading-relaxed">
          {desc}
        </p>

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
        Visit Website <FaExternalLinkAlt className="text-sm" />
      </a>
    </div>
  );
}
