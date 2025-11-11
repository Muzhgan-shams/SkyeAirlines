import { Menu } from "lucide-react";

const Navbar = () => {
  const navLinks = [
    { title: "Home", path: "#home" },
    { title: "About", path: "#about" },
    { title: "Features", path: "#features" },
    { title: "Planes", path: "#planes" },
    { title: "Blog", path: "#blog" },
    { title: "Contact", path: "#footer" },
  ];

  return (
    <div className="fixed top-0 w-full h-20 px-8 md:px-20 py-6 flex items-center justify-between bg-[#0a2e36]/90 backdrop-blur-md shadow-md z-[50]">
      {/* Logo */}
      <span className="text-[#5ccfe6] font-bold text-[28px] tracking-wide">
        Skye✈️
      </span>

      {/* Desktop Navigation */}
      <div className="md:flex hidden items-center gap-8">
        {navLinks.map((navLink) => (
          <a href={navLink.path} key={navLink.title}>
            <span className="font-medium text-white hover:text-[#5ccfe6] transition">
              {navLink.title}
            </span>
          </a>
        ))}
        <a href="#booking">
          <button className="bg-[#5ccfe6] text-[#0a2e36] rounded-full px-6 py-2 font-semibold hover:bg-[#7de3f7] transition">
            Book Now
          </button>
        </a>
      </div>

      {/* Mobile Menu Icon */}
      <div className="block md:hidden cursor-pointer">
        <Menu color="#5ccfe6" size={28} />
      </div>
    </div>
  );
};

export default Navbar;
