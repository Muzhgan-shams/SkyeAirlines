const Footer = () => {
  return (
    <div className="w-full bg-[#0a2e36] flex md:flex-row flex-col md:gap-0 gap-6 items-center justify-between py-8 px-10 border-t border-[#5ccfe6]/30 border-dashed">
      <span className="font-medium text-[#cbd5e1] text-center md:text-left text-[14px]">
        © {new Date().getFullYear()} Skye Airlines. All rights reserved.
      </span>
      <div className="flex items-center gap-6 flex-wrap justify-center md:justify-end">
        <a
          href="#"
          className="font-medium text-[13.5px] text-[#94a3b8] hover:text-[#5ccfe6] transition"
        >
          Terms & Conditions
        </a>
        <a
          href="#"
          className="font-medium text-[13.5px] text-[#94a3b8] hover:text-[#5ccfe6] transition"
        >
          Long-Term Contracts
        </a>
        <a
          href="#"
          className="font-medium text-[13.5px] text-[#94a3b8] hover:text-[#5ccfe6] transition"
        >
          Copyright Policy
        </a>
        <a
          href="#"
          className="font-medium text-[13.5px] text-[#94a3b8] hover:text-[#5ccfe6] transition"
        >
          Customer Support
        </a>
      </div>
    </div>
  );
};

export default Footer;
