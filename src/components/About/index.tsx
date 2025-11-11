import { CheckCircle } from "lucide-react";
import mask from "../../assets/sky1.jpg";

const About = () => {
  return (
    <div className="w-full bg-[#0a2e36] text-white py-20 px-8 md:px-20 flex md:flex-row flex-col items-center justify-between gap-16">
      {/* Image Section */}
      <div
        className="md:w-[600px] md:h-[600px] w-[350px] h-[350px] bg-no-repeat bg-cover rounded-xl shadow-lg"
        style={{ backgroundImage: `url(${mask})` }}
      />

      {/* Text Section */}
      <div className="flex flex-col md:w-[48%] w-full">
        <span className="text-[16px] text-[#5ccfe6] font-semibold tracking-wide">
          ABOUT SKYE AIRLINES
        </span>
        <h2 className="text-[32px] font-bold mt-2 leading-tight">
          Elevating Travel with Comfort <br /> and Confidence
        </h2>
        <p className="max-w-[650px] text-[#cbd5e1] leading-7 mt-5 text-[15px]">
          At Skye Airlines, we believe every journey should feel effortless.
          From seamless check-ins to in-flight comfort, our mission is to make
          air travel more human, more connected, and more enjoyable.
        </p>

        {/* Highlights */}
        <div className="flex flex-col gap-4 mt-6">
          <div className="flex items-start gap-3">
            <CheckCircle color="#5ccfe6" size={24} />
            <span>
              Complimentary hotel stays on select international routes
            </span>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle color="#5ccfe6" size={24} />
            <span>24/7 multilingual support and real-time flight tracking</span>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle color="#5ccfe6" size={24} />
            <span>Eco-conscious fleet with reduced carbon emissions</span>
          </div>
        </div>

        {/* CTA Button */}
        <button className="bg-[#5ccfe6] text-[#0a2e36] font-semibold rounded-full px-6 py-3 w-[200px] mt-10 hover:bg-[#7de3f7] transition">
          Discover More
        </button>
      </div>
    </div>
  );
};

export default About;
