import React, { useState, useEffect } from "react";

const dataArray = [
  {
    id: 1,
    name: "Benefits",
    description:
      "AdPostman is India’s Own Local Classified Online Advertising Portal AdPostman is India’s Own Local Classified Online Advertising Portal",
    image: "/images/why_need.png",
  },
  {
    id: 2,
    name: "Benefits",
    description:
      "AdPostman is India’s Own Local Classified Online Advertising Portal AdPostman is India’s Own Local Classified Online Advertising Portal",
    image: "/images/why_need.png",
  },
  {
    id: 3,
    name: "Benefits",
    description:
      "AdPostman is India’s Own Local Classified Online Advertising Portal AdPostman is India’s Own Local Classified Online Advertising Portal",
    image: "/images/why_need.png",
  },
  {
    id: 4,
    name: "Benefits",
    description:
      "AdPostman is India’s Own Local Classified Online Advertising Portal AdPostman is India’s Own Local Classified Online Advertising Portal",
    image: "/images/why_need.png",
  },
  {
    id: 5,
    name: "Benefits",
    description:
      "AdPostman is India’s Own Local Classified Online Advertising Portal AdPostman is India’s Own Local Classified Online Advertising Portal",
    image: "/images/why_need.png",
  },
  {
    id: 6,
    name: "Benefits",
    description:
      "AdPostman is India’s Own Local Classified Online Advertising Portal AdPostman is India’s Own Local Classified Online Advertising Portal",
    image: "/images/why_need.png",
  },
];


const WhyNeedCards= () => {
  const cardArray = dataArray;

  return (
    <div className="px-4 mx-auto max-w-screen-xl">
      <div className="grid grid-cols-1 cxs:grid-cols-2 cmd:grid-cols-3 gap-y-10 lg:gap-y-14 gap-x-3 lg:gap-x-8">
        {/* <!-- Pricing Card --> */}
        {cardArray.map((card, index) => (
          <div key={index} className="w-full max-w-[350px] rounded-[20px] overflow-hidden shadow-softElevation bg-white dark:border-gray-700 dark:bg-gray-800">
            <div className="h-[280px] w-full overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src={card.image}
                alt=""
              />
            </div>
            <div className="px-2 lg:px-6 pt-5 pb-8 sm:pb-12 bg-white">
              <h3 className="text-[20px] font-semibold leading-tight text-theme text-center">
                {card.name}
              </h3>
              <p className="text-sm text-sub-theme text-center mt-2 px-3 font-medium">
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyNeedCards;
