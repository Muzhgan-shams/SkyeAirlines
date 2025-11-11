import banner from "../../assets/sky1.jpg";

const Banner = () => {
  return (
    <div
      className="w-full md:h-[400px] h-[460px] my-20 bg-fixed bg-cover relative z-[1]"
      style={{
        backgroundImage: `url(${banner})`,
        backgroundPosition: "bottom",
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a2e36]/80 via-[#0a2e36]/60 to-transparent z-[1]" />

      {/* Content */}
      <div className="w-full h-full relative z-[2] flex md:flex-row flex-col items-center justify-between px-10 md:py-0 py-6 text-center text-white">
        <h2 className="md:text-[50px] text-[36px] font-bold leading-tight max-w-[600px]">
          Ready to Take Off Into Freedom?
        </h2>
        <div className="flex md:flex-row flex-col items-center gap-6 md:mb-0 mb-4">
          <input
            type="text"
            placeholder="Enter your email"
            className="md:w-[400px] w-[300px] border border-slate-300 outline-none px-4 py-3 rounded-lg text-[#0a2e36]"
          />
          <button className="bg-[#5ccfe6] px-6 py-3 text-[#0a2e36] font-semibold shadow-md rounded-lg hover:bg-[#7de3f7] transition">
            Subscribe to Newsletter
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
