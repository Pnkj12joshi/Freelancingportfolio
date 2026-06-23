import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
<header className="fixed top-0 left-0 w-full z-50">
  <div className="max-w-7xl mx-auto px-6 pt-4">
    <div
      className="
        flex
        items-center
        justify-between
        px-6
        py-4
        rounded-2xl
        bg-gray-900/60
        backdrop-blur-2xl
        border border-white/10
        shadow-[0_8px_30px_rgba(0,0,0,0.35)]
      "
    >
      {/* Logo */}
      <a
        href="#hero"
        className="flex items-center gap-3"
      >
        <div>
          <h1 className="text-3xl font-extrabold text-white">
            Pankaj{" "}
            <span className="text-indigo-500">
              Joshi
            </span>
          </h1>

          <div className="flex items-center gap-2 mt-1">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>

            <span className="text-xs text-gray-400">
              Available for Work
            </span>
          </div>
        </div>
      </a>

      {/* Desktop Menu */}
      <nav className="hidden md:flex items-center gap-10">
        {["About", "Skills", "Projects", "Contact"].map(
          (item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="
                relative
                text-gray-300
                font-medium
                transition-all
                duration-300
                hover:text-white
                after:absolute
                after:left-0
                after:-bottom-2
                after:h-[2px]
                after:w-0
                after:bg-indigo-500
                after:transition-all
                after:duration-300
                hover:after:w-full
              "
            >
              {item}
            </a>
          )
        )}

        {/* CTA */}
        <a
          href="#contact"
          className="
            group
            inline-flex
            items-center
            gap-2
            px-6
            py-3
            rounded-xl
            bg-gradient-to-r
            from-indigo-600
            to-purple-600
            text-white
            font-semibold
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-[0_0_30px_rgba(99,102,241,0.45)]
          "
        >
          Hire Me
          <span className="group-hover:translate-x-1 transition-transform">
            →
          </span>
        </a>
      </nav>

      {/* Mobile Button */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden text-white text-3xl"
      >
        {open ? <HiX /> : <HiMenuAlt3 />}
      </button>
    </div>
  </div>

  {/* Mobile Menu */}
  {open && (
    <div className="max-w-7xl mx-auto px-6 mt-3 md:hidden">
      <div
        className="
          bg-gray-900/95
          backdrop-blur-xl
          border border-white/10
          rounded-2xl
          py-8
        "
      >
        <nav className="flex flex-col items-center gap-6 text-lg">
          {[
            "About",
            "Skills",
            "Projects",
            "Contact",
          ].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="
                text-gray-300
                hover:text-indigo-400
                transition
              "
            >
              {item}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="
              mt-2
              px-6
              py-3
              rounded-xl
              bg-indigo-600
              text-white
              font-semibold
            "
          >
            Hire Me
          </a>
        </nav>
      </div>
    </div>
  )}
</header>

  );
}
