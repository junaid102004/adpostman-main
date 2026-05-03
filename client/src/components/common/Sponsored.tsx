import React from "react";

const Sponsored = () => {
  return (
    <div className="rounded-[20px] overflow-hidden   my-6">
      <div className="img w-full relative">
        <img
          src="/images/sponsored.png"
          alt=""
          className="w-full object-cover"
        />
        <div className="absolute inset-0 bg-black-gradient"></div>
        <h5 className="absolute top-6 right-6 text-white font-figtree font-bold text-[18px] z-10">
          Sponsored
        </h5>
      </div>
      <div className="bg-theme-orange p-6 font-figtree text-center">
        <h4 className="text-[24px] text-white font-bold">
          Crispy Rice Salad with Cucumbers and Herbs
        </h4>
      </div>
    </div>
  );
};

export default Sponsored;
