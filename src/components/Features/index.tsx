import { ShieldCheck, Globe, Bed } from "lucide-react";

const Features = () => {
  const featuresList = [
    {
      icon: <Bed color="#5ccfe6" style={{ width: 60, height: 60 }} />,
      title: "Complimentary Hotel Stays",
      description:
        "Enjoy exclusive overnight accommodations with select flight packages — perfect for layovers and long-haul journeys.",
    },
    {
      icon: <ShieldCheck color="#5ccfe6" style={{ width: 60, height: 60 }} />,
      title: "Trusted Safety Standards",
      description:
        "We prioritize your safety with certified aircraft, trained crew, and global compliance protocols you can rely on.",
    },
    {
      icon: <Globe color="#5ccfe6" style={{ width: 60, height: 60 }} />,
      title: "Global Reach",
      description:
        "Serving millions of travelers across continents — our network connects you to over 120 destinations worldwide.",
    },
  ];

  return (
    <div className="flex w-full py-20 px-8 md:px-20 flex-col gap-16 justify-center items-center bg-[#fff]">
      {/* Header */}
      <div className="flex flex-col w-full items-center text-center">
        <span className="font-semibold text-[#5ccfe6] text-[22px]">
          Why Fly With Us
        </span>
        <h2 className="font-bold text-white text-3xl mt-2">
          Premium Perks for Every Passenger
        </h2>
        <p className="max-w-[500px] text-[#333] mt-4 text-[16px] leading-6">
          From comfort to connectivity, our airline offers thoughtful features
          designed to elevate your travel experience.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="flex md:flex-row flex-col w-full items-center justify-between gap-8">
        {featuresList.map((feature) => (
          <div
            key={feature.title}
            className="bg-white py-6 px-10 flex flex-col items-center justify-center gap-5 rounded-xl transition-all duration-300 cursor-pointer hover:scale-[1.05]"
            style={{ boxShadow: "0 0 40px 5px rgb(0 0 0 / 5%)" }}
          >
            {feature.icon}
            <h3 className="font-semibold text-[#0a2e36] text-[20px] text-center">
              {feature.title}
            </h3>
            <p className="max-w-[360px] text-center text-gray-700 leading-7 text-[15px]">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
