import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
   <header className="fixed w-full z-50 bg-gray-900/70 backdrop-blur-xl border-b border-white/5">
  <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
    {/* Logo / Name */}
    <a href="#hero" className="text-2xl font-extrabold tracking-wide text-white">
      Pankaj <span className="text-indigo-500">Joshi</span>
    </a>

    {/* Desktop Menu */}
    <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
      {["About", "Skills", "Projects", "Contact"].map((item) => (
        <a
          key={item}
          href={`#${item.toLowerCase()}`}
          className="
            relative 
            text-gray-300 
            hover:text-white
            transition
            after:absolute 
            after:left-0 
            after:-bottom-1 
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
      ))}

      {/* CTA */}
      <a
        href="#contact"
        className="
          ml-4
          bg-indigo-600 
          hover:bg-indigo-700
          text-white 
          px-5 
          py-2 
          rounded-lg 
          font-semibold
          transition
          shadow-md
          hover:shadow-lg
        "
      >
        Hire Me
      </a>
    </nav>

    {/* Mobile Menu Button */}
    <button
      onClick={() => setOpen(!open)}
      className="md:hidden text-2xl text-white"
    >
      {open ? <HiX /> : <HiMenuAlt3 />}
    </button>
  </div>

  {/* Mobile Menu */}
  {open && (
    <div className="md:hidden bg-gray-900/95 backdrop-blur-xl border-t border-white/5">
      <nav className="flex flex-col items-center gap-6 py-8 text-lg">
        {["About", "Skills", "Projects", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setOpen(false)}
            className="text-gray-300 hover:text-indigo-400 transition"
          >
            {item}
          </a>
        ))}
      </nav>
    </div>
  )}
</header>

  );
}
