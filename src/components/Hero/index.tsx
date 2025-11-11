import plane from "../../assets/airplane.jpg";

const Hero = () => {
  return (
    <div className="hero z-[1] w-full h-[100vh] grid place-items-center bg-[#0a2e36] py-2 relative">
      <div className="flex md:flex-row flex-col items-center justify-center w-full px-8 gap-20">
        {/* Text Section */}
        <div className="flex flex-col gap-5 left-animation max-w-[500px] mt-20">
          {/* <span className="text-[#5ccfe6] text-[28px] font-medium">
            Your Journey Begins Here
          </span> */}
          <h1 className="text-white font-bold md:text-[58px] text-[42px] leading-tight">
            Fly With Comfort, <br /> Arrive With Confidence
          </h1>
          <p className="text-white leading-7 text-[16px] text-justify">
            Discover seamless travel experiences with our world-class airline.
            Whether you're planning a vacation, business trip, or spontaneous
            getaway — we’re here to elevate every mile.
          </p>
          <div className="flex items-center gap-6 mt-6">
            <button className="bg-[#5ccfe6] px-6 py-3 text-[#0a2e36] font-semibold rounded-full hover:bg-[#7de3f7] transition">
              Book a Flight
            </button>
            <button className="border-[2px] border-[#5ccfe6] px-6 py-3 text-white font-semibold rounded-full hover:bg-[#5ccfe6] hover:text-[#0a2e36] transition">
              Explore Destinations
            </button>
          </div>
        </div>

        {/* Image Section */}
        <img
          src={plane}
          className="md:max-w-[500px] w-full right-animation rounded-xl shadow-lg"
          alt="Airplane flying through clouds"
        />
      </div>
    </div>
  );
};

export default Hero;
