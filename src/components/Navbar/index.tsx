import { useEffect, useState } from "react";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "Solution", href: "#solution" },
  { label: "Process", href: "#process" },
  { label: "Industries", href: "#industries" },
  { label: "Platform", href: "#platform" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.6,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);
  return (
    <header className="fixed -top-4 left-0 right-0 z-[9999] lg:bg-[#f9f9f9]/80 backdrop-blur-xl ">
      <div className="px-2 py-4 lg:px-10 lg:py-5"></div>
      <nav
        aria-label="Primary navigation"
        className="  mx-auto   flex  items-center  justify-between  w-full  max-w-6xl px-0 py-2 lg:grid lg:grid-cols-[1fr_auto_1fr]  lg:rounded-full lg:bg-white lg:px-12 lg:py-3 lg:shadow-sm "
      >
        <a aria-label="Home" className="w-fit" href="#home">
          <img
            alt=""
            className=" h-10 w-10 object-contain ml-2"
            src="/assets/images/logo.png"
          />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navigationLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                aria-current={label === "Home" ? "page" : undefined}
                className={`text-[17px] font-medium transition-colors duration-200
                ${
                  activeSection === href.replace("#", "")
                    ? "text-[#ef9700]"
                    : "text-[#8b8b8b] hover:text-[#ef9700]"
                }

                `}
                href={href}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center">
          <a
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-[#0A192F] to-[#002966] px-[14px] py-[10px] text-sm font-medium text-white transition-all duration-200 hover:brightness-110 lg:mr-2 lg:inline-flex"
            href="#sign-in"
          >
            Sign In
            <span aria-hidden="true" className="text-lg leading-none">
              ↗
            </span>
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Open navigation menu"
            className="grid h-10 w-10 place-items-center rounded-full text-[#071c3e] lg:hidden mr-2 "
            type="button"
          >
            <svg
              aria-hidden="true"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
            </svg>
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div className=" mt-3  rounded-4xl bg-white shadow-xl lg:hidden m-5 ">
          {navigationLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className=" flex justify-center border-b border-gray-100 px-10  py-4 text-[#292929] last:border-none"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
