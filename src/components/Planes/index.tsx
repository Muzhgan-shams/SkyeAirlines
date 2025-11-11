import { Navigation, Star } from "lucide-react";

import Plane1 from "../../assets/Plane1.jpg";
import Plane2 from "../../assets/Plane2.jpg";
import Plane3 from "../../assets/Plane3.jpg";

const Planes = () => {
  const PlanesList = [
    {
      title: "Skye Executive Jet",
      image: Plane1,
      code: "SK-EXJ 1732",
      price: "270",
      description:
        "Experience luxury in the skies with our executive jet — perfect for business travel and private charters.",
    },
    {
      title: "Skye Rescue Chopper",
      image: Plane2,
      code: "SK-MED 1732",
      price: "270",
      description:
        "Equipped for emergency transport and medical missions, our chopper ensures rapid response and safety.",
    },
    {
      title: "Skye Horizon Cruiser",
      image: Plane3,
      code: "SK-HZN 1732",
      price: "270",
      description:
        "Designed for scenic travel and short-haul comfort, the Horizon Cruiser offers a smooth and stylish ride.",
    },
  ];

  return (
    <div className="flex w-full pt-10 pb-20 px-8 md:px-20 flex-col gap-16 justify-center items-center bg-[#fff]">
      {/* Header */}
      <div className="flex flex-col w-full items-center text-center">
        <span className="font-semibold text-[#333] text-[22px]">Our Fleet</span>
        <h2 className="font-bold text-gray-800 text-3xl mt-2">
          Aircraft Tailored to Your Needs
        </h2>
        <p className="max-w-[500px] text-[#333] mt-4 text-[16px] leading-6">
          From private jets to rescue choppers, Skye Airlines offers a versatile
          fleet for every journey.
        </p>
      </div>

      {/* Plane Cards */}
      <div className="flex w-full items-center justify-center md:flex-row flex-col gap-8">
        {PlanesList.map((plane) => (
          <div
            key={plane.title}
            className="bg-white p-4 rounded-xl shadow-md transition-all duration-300 hover:scale-[1.03]"
          >
            <img
              src={plane.image}
              className="w-[400px] h-[270px] rounded-xl object-cover"
              alt={plane.title}
            />
            <div className="flex w-full items-center justify-between mt-4 px-4">
              <span className="text-[18px] font-semibold text-[#0a2e36]">
                {plane.title}
              </span>
              <div className="flex items-center gap-[2px]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} color="#5ccfe6" size={18} />
                ))}
              </div>
            </div>
            <div className="text-gray-400 text-[15px] mt-[2px] font-medium px-4">
              {plane.code}
            </div>
            <p className="px-4 pt-4 leading-7 text-slate-700 max-w-[400px] text-[15px]">
              {plane.description}
            </p>
            <div className="text-[#0a2e36] mt-8 font-medium px-4">
              <span className="text-[#5ccfe6] font-semibold text-[25px]">
                ${plane.price}
              </span>{" "}
              / Hour
            </div>
            <div className="w-[92%] mt-5 mx-auto border border-dashed border-slate-300" />
            <div className="w-full px-4">
              <button className="mt-5 mb-3 flex gap-3 bg-[#5ccfe6] px-5 py-2 text-[#0a2e36] font-semibold rounded-full hover:bg-[#7de3f7] transition">
                <Navigation color="#0a2e36" />
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Planes;
