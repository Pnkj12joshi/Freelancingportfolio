import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";
import profilepic from "../assets/portfolio.png";


export default function Hero() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <section className="relative pt-36 pb-36 bg-gradient-to-b from-gray-900 to-gray-950 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 flex justify-center items-center">
        <div className="w-[520px] h-[520px] bg-indigo-600/20 blur-3xl rounded-full"></div>
      </div>

      {/* Main Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* LEFT – Content */}
        <div className="text-center lg:text-left space-y-12">
       <h2
  data-aos="fade-right"
  className="text-4xl md:text-6xl font-extrabold text-white leading-tight"
>
  <span className="block">PANKAJ JOSHI</span>
  <span className="block text-indigo-500 text-2xl md:text-4xl mt-2">
    Full Stack Developer
  </span>
</h2>

<p
  data-aos="fade-right"
  data-aos-delay="150"
  className="text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed text-justify"
>
  I build modern, scalable, and secure web applications and websites using the MERN stack, WordPress, and other technologies. 
  I specialize in responsive, SEO-friendly front-end interfaces with React and Tailwind CSS, robust back-end development with Node.js, Express, and MongoDB, 
  and creating engaging UI/UX experiences. I focus on clean architecture, performance, and solutions that help businesses grow online.
</p>

          {/* Highlights */}
          <div
            data-aos="fade-right"
            data-aos-delay="250"
            className="flex flex-wrap gap-x-8 gap-y-4 justify-center lg:justify-start"
          >
            {[
              "Full-Stack MERN Development",
              "Responsive & SEO-Friendly UI",
              "Secure Authentication & APIs",
              "Freelance & Remote Projects",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-gray-300 text-sm md:text-base"
              >
                <FaCheckCircle className="text-indigo-500" />
                {item}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div
            data-aos="fade-right"
            data-aos-delay="350"
            className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start"
          >
            <a
              href="#contact"
              className="
                group
                inline-flex 
                items-center 
                gap-3
                bg-indigo-600 
                hover:bg-indigo-700
                text-white 
                px-12 
                py-4 
                rounded-xl 
                font-semibold
                transition-all
                duration-300
                hover:scale-105
                hover:shadow-2xl
              "
            >
              Hire Me
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#projects"
              className="
                inline-flex 
                items-center 
                px-12 
                py-4 
                rounded-xl 
                font-semibold
                border 
                border-gray-700
                text-gray-300
                hover:text-white
                hover:border-indigo-500
                hover:bg-gray-900
                transition-all
                duration-300
              "
            >
              View Projects
            </a>
          </div>
        </div>

    {/* RIGHT – Professional Photo Section */}
<div
  data-aos="fade-left"
  className="flex justify-center"
>
  <div className="relative group">
    
    {/* Yellow Glow */}
    <div
      className="
        absolute 
        inset-0 
        rounded-full 
        bg-yellow-400/40
        blur-3xl 
        scale-110
        opacity-80 
        group-hover:opacity-100 
        transition-all 
        duration-500
      "
    ></div>

    {/* Profile Image */}
    <img
      src={profilepic}
      alt="Pankaj Joshi - MERN Stack Developer"
      className="
        relative
        w-72
        h-72
        md:w-96
        md:h-96
        rounded-full
        object-contain
        object-top
        bg-gradient-to-b from-yellow-100 to-yellow-300
        border-8 border-black
        shadow-2xl
        transition-all
        duration-500
        group-hover:scale-105
        p-4
      "
    />
  </div>
</div>

      </div>
    </section>
  );
}
