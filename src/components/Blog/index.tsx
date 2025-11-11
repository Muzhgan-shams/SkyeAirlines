import { Calendar, User } from "lucide-react";

import Image from "../../assets/blog1.jpg";
import Image2 from "../../assets/blog2.jpg";
import Image3 from "../../assets/blog3.jpg";

const Blog = () => {
  const posts = [
    {
      image: Image,
      author: "Elzabeth",
      date: "Nov 15, 2023",
      title: "Top Travel Destinations of the Decade",
      description:
        "Explore the most visited countries and what makes them irresistible to global travelers year after year.",
    },
    {
      image: Image2,
      author: "Veronica",
      date: "Dec 20, 2023",
      title: "Hidden Gems for Your Next Getaway",
      description:
        "Discover underrated destinations that offer breathtaking views, rich culture, and peaceful escapes.",
    },
    {
      image: Image3,
      author: "Lili ",
      date: "Aug 10, 2023",
      title: "Travel Trends Shaping 2025",
      description:
        "From eco-tourism to digital nomad hubs — here’s what’s redefining how we explore the world.",
    },
  ];

  return (
    <div className="flex w-full pb-20 px-8 md:px-20 flex-col gap-16 justify-center items-center bg-[#fff] ">
      {/* Header */}
      <div className="flex flex-col w-full items-center text-center">
        <span className="font-semibold text-[#5ccfe6] text-[22px]">
          Our Blog
        </span>
        <h2 className="font-bold text-[#0a2e36] text-3xl mt-2">
          Latest Travel Insights
        </h2>
        <p className="max-w-[500px] text-[#334155] mt-4 text-[16px] leading-6">
          Stay inspired with stories, tips, and trends from the world of
          aviation and global travel.
        </p>
      </div>

      {/* Blog Cards */}
      <div className="flex w-full items-center justify-center md:flex-row flex-col gap-8">
        {posts.map((post) => (
          <div
            key={post.title}
            className="bg-white p-4 rounded-xl shadow-md transition-all duration-300 hover:scale-[1.03]"
          >
            <img
              src={post.image}
              className="w-[400px] h-[270px] rounded-xl object-cover"
              alt={post.title}
            />
            <div className="flex w-full items-center gap-10 mt-3 px-4">
              <div className="flex items-center gap-2">
                <User color="#5ccfe6" size={22} />
                <span className="text-[#0a2e36] text-[15px] font-medium">
                  {post.author}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar color="#5ccfe6" size={22} />
                <span className="text-[#0a2e36] text-[15px] font-medium">
                  {post.date}
                </span>
              </div>
            </div>
            <div className="px-4 py-4 text-[20px] font-semibold text-[#0a2e36]">
              {post.title}
            </div>
            <p className="px-4 leading-7 text-gray-700 max-w-[400px] text-[15px]">
              {post.description}
            </p>
            <div className="font-medium text-[#5ccfe6] px-4 py-3 cursor-pointer hover:underline">
              Read More
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
