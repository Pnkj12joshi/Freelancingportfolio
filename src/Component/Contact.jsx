import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaBriefcase,
} from "react-icons/fa";

export default function Contact() {
  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Heading */}
        <h3
          className="text-3xl font-bold mb-4"
          data-aos="fade-up"
        >
          Get In Touch
        </h3>

        <p
          className="text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          I’m currently available for freelance MERN stack projects, business
          websites, dashboards, and long-term collaborations. If you’re looking
          for a developer who values clean code, performance, and great user
          experience, let’s connect.
        </p>

        {/* Contact Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            {
              icon: <FaEnvelope />,
              title: "Email",
              value: "pankajjoshi3919@gmail.com",
            },
            {
              icon: <FaPhoneAlt />,
              title: "Phone",
              value: "+91 7055338548",
            },
            {
              icon: <FaMapMarkerAlt />,
              title: "Location",
              value: "India (Remote Available)",
            },
            {
              icon: <FaBriefcase />,
              title: "Availability",
              value: "Open for Freelance",
            },
          ].map((item, index) => (
            <div
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
              className="
                group
                bg-gray-950 
                p-6 
                rounded-2xl
                border
                border-transparent
                transition-all 
                duration-300
                hover:-translate-y-2
                hover:scale-105
                hover:border-indigo-500/40
                hover:shadow-2xl
              "
            >
              <div
                className="
                  text-indigo-500 
                  text-3xl 
                  mb-4 
                  flex 
                  justify-center
                  transition
                  duration-300
                  group-hover:scale-125
                  group-hover:text-indigo-400
                "
              >
                {item.icon}
              </div>

              <h4 className="font-semibold mb-1">
                {item.title}
              </h4>
              <p className="text-sm text-gray-400 group-hover:text-gray-300 transition">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className="mt-14"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <p className="text-gray-400 mb-4">
            Let’s build something impactful together 🚀
          </p>
          <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=pankajjoshi3919@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="
    inline-flex 
    items-center 
    gap-2
    bg-indigo-600 
    hover:bg-indigo-700 
    hover:scale-105
    text-white 
    px-8 
    py-3 
    rounded-full 
    font-semibold
    transition-all
    duration-300
    hover:shadow-xl
  "
>
  Email Me
</a>

        </div>
      </div>
    </section>
  );
}
