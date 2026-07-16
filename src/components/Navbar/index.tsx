const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "Solution", href: "#solution" },
  { label: "Process", href: "#process" },
  { label: "Industries", href: "#industries" },
  { label: "Platform", href: "#platform" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  return (
    <header className="px-5 pt-6 lg:px-10 lg:pt-7 bg-[#f9f9f9] ">
      <nav
        aria-label="Primary navigation"
        
  className="mx-auto grid w-full max-w-6xl grid-cols-[1fr_auto_1fr] items-center rounded-full bg-white px-10 py-3 shadow-sm lg:px-12"
>
      
        <a aria-label="Home" className="w-fit" href="#home">
          <img alt="" className="ml-3 h-10 w-10 object-contain" src="/assets/images/logo.png" />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navigationLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                aria-current={label === "Home" ? "page" : undefined}
                className={`text-[17px] font-medium transition-colors duration-200 ${
                  label === "Home"
                    ? "text-[#ef9700]"
                    : "text-[#8b8b8b] hover:text-[#ef9700]"
                }`}
                href={href}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="justify-self-end">
          <a
           className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-[#0A192F] to-[#002966] px-[14px] py-[10px] text-sm font-medium text-white transition-all duration-200 hover:brightness-110 lg:mr-2 lg:inline-flex"
            href="#sign-in"
          >
            Sign In
            <span aria-hidden="true" className="text-lg leading-none">↗</span>
          </a>
          <button
            aria-label="Open navigation menu"
            className="grid h-10 w-10 place-items-center rounded-full text-[#071c3e] lg:hidden mr-2"
            type="button"
          >
            <svg aria-hidden="true" className="h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
