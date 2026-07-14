import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Education", id: "education" },
  { name: "Experience", id: "experience" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      navItems.forEach((item) => {
        const section = document.getElementById(item.id);

        if (!section) return;

        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (
          scrollPosition >= sectionTop &&
          scrollPosition < sectionTop + sectionHeight
        ) {
          setActiveSection(item.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className="
      fixed
      top-0
      left-0
      w-full
      z-50
      backdrop-blur-xl
      bg-black/40
      border-b
      border-white/10
      "
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        {/* LOGO */}

        <a
          href="#home"
          className="text-3xl font-bold text-[#CBB08F]"
        >
          MP
        </a>

        {/* NAV LINKS */}

        <div className="flex gap-10">

          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="
              relative
              text-lg
              font-medium
              transition-all
              duration-300
              "
            >
              <span
                className={
                  activeSection === item.id
                    ? "text-[#CBB08F]"
                    : "text-white hover:text-[#CBB08F]"
                }
              >
                {item.name}
              </span>

              {activeSection === item.id && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="
                  absolute
                  left-0
                  -bottom-3
                  h-[3px]
                  w-full
                  rounded-full
                  bg-gradient-to-r
                  from-[#5B3A29]
                  to-[#CBB08F]
                  "
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 35,
                  }}
                />
              )}
            </a>
          ))}

        </div>

      </div>
    </nav>
  );
};

export default Navbar;