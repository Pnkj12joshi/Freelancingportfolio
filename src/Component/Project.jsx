import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import chavi from "../assets/chavishop.png";
import kaarigar from "../assets/Kaarigar creation.png";
import mamas from "../assets/mamas.png";

import {
  FaExternalLinkAlt,
  FaWordpress,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiHtml5,
  SiCss3,
} from "react-icons/si";

import { RiSeoFill } from "react-icons/ri";

export default function Projects() {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  const projects = [
    {
      title: "MummaLife",
      image: mamas,
      desc: "Modern lifestyle and wellness platform with clean UI, responsive layouts, and SEO-focused structure.",
      tech: [
        { name: "WordPress", icon: <FaWordpress /> },
        { name: "Tailwind", icon: <SiTailwindcss /> },
        { name: "SEO", icon: <RiSeoFill /> },
      ],
      link: "https://mummalife.com/",
    },

    {
      title: "Karigar Creations",
      image: kaarigar,
      desc: "Elegant handcrafted products website designed for conversions and premium shopping experience.",
      tech: [
        { name: "WordPress", icon: <FaWordpress /> },
        { name: "HTML", icon: <SiHtml5 /> },
        { name: "SEO", icon: <RiSeoFill /> },
      ],
      link: "https://karigarcreations.com/",
    },

    {
      title: "Chhavi Shop",
      image: chavi,
      desc: "Mobile-first online store with modern animations, optimized performance, and smooth navigation.",
      tech: [
        { name: "WordPress", icon: <FaWordpress /> },
        { name: "CSS", icon: <SiCss3 /> },
        { name: "SEO", icon: <RiSeoFill /> },
      ],
      link: "https://chhavi.shop/",
    },
  ];

  return (
    <section
      id="projects"
      className="
        relative
        py-32
        px-6
        overflow-hidden
        bg-gradient-to-b
        from-black
        via-[#050816]
        to-black
      "
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-500/20 blur-[150px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-pink-500/20 blur-[150px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <div
          className="text-center mb-24"
          data-aos="fade-up"
        >
          <span
            className="
              px-5
              py-2
              rounded-full
              border
              border-indigo-500/30
              bg-indigo-500/10
              text-indigo-400
              text-sm
              tracking-[4px]
              uppercase
            "
          >
            My Portfolio
          </span>

          <h2
            className="
              text-5xl
              md:text-7xl
              font-black
              text-white
              mt-6
              leading-tight
            "
          >
            Featured
            <span
              className="
                bg-gradient-to-r
                from-indigo-400
                via-purple-400
                to-pink-400
                bg-clip-text
                text-transparent
              "
            >
              {" "}Projects
            </span>
          </h2>

          <p
            className="
              text-gray-400
              max-w-3xl
              mx-auto
              mt-6
              text-lg
              leading-relaxed
            "
          >
            Professional websites crafted with modern UI,
            smooth interactions, responsive layouts,
            and conversion-focused design.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <div
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 150}
              className="
                group
                relative
                rounded-[32px]
                overflow-hidden
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-xl
                hover:border-indigo-500/30
                transition-all
                duration-500
                hover:-translate-y-3
              "
            >
              {/* Glow */}
              <div
                className="
                  absolute
                  -inset-1
                  bg-gradient-to-r
                  from-indigo-500/20
                  to-pink-500/20
                  blur-2xl
                  opacity-0
                  group-hover:opacity-100
                  transition
                  duration-700
                "
              ></div>

              {/* Image Section */}
              <div className="relative p-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    w-full
                    h-[320px]
                    object-contain
                    transition-all
                    duration-700
                    group-hover:scale-105
                    group-hover:-translate-y-2
                  "
                />
              </div>

              {/* Content */}
              <div className="px-8 pb-8 relative z-10">
                <h3
                  className="
                    text-3xl
                    font-bold
                    text-white
                    mb-4
                  "
                >
                  {project.title}
                </h3>

                <p
                  className="
                    text-gray-400
                    leading-relaxed
                    mb-6
                  "
                >
                  {project.desc}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-3 mb-8">
                  {project.tech.map((item, i) => (
                    <div
                      key={i}
                      className="
                        flex
                        items-center
                        gap-2
                        px-4
                        py-2
                        rounded-full
                        bg-white/5
                        border
                        border-white/10
                        text-sm
                        text-gray-300
                      "
                    >
                      <span className="text-indigo-400">
                        {item.icon}
                      </span>

                      {item.name}
                    </div>
                  ))}
                </div>

                {/* Button */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex
                    items-center
                    gap-3
                    px-7
                    py-4
                    rounded-2xl
                    bg-gradient-to-r
                    from-indigo-600
                    to-pink-600
                    text-white
                    font-semibold
                    hover:scale-105
                    transition-all
                    duration-300
                  "
                >
                  View Live Project
                  <FaExternalLinkAlt />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}