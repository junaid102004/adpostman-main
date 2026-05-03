import React from "react";
import VideoPlayer from "@/components/common/VideoPlayer";
import SubHeading from "@/components/home/SubHeading";
import {
  RightTick,
  GridiconsCross,
  MdiArrowLeftThin,
} from "@/icons/MaterialSymbolsCalendarToday";

const HowPromotionWork = () => {
  return (
    <>
      <div className="section-gap flex flex-col-reverse md:flex-row-reverse md:justify-center gap-5 md:gap-10 mb-5">
        <div className="w-full max-w-full md:max-w-[400px] lg:max-w-[482px] h-[300px] cxs:h-[350px] md:h-[275px] overflow-hidden rounded-[20px] flex flex-col items-center justify-center">
          <img
            className="w-full h-full object-cover overflow-hidden"
            src="/images/promotion_work.png"
            alt=""
          />
        </div>
        <div className="flex h-full items-center">
          <div className="flex flex-col justify-center">
            <div className="">
              <SubHeading
                text={"How it works"}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="mt-[15px] text-start text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme">
              <span className="text-theme-orange">Featured</span> Ad
            </h3>
            <p className="mt-[15px] w-full max-w-[570px] font-medium leading-relaxed text-sm cmd:text-[16px] text-sub-theme text-start px-0.5 md:px-0">
              AdPostman is India’s Own Local Classified Online Advertising
              Portal, Which is Made for Local Indians. AdPostman.com is
              committed to helping Individuals and Small Businesses who want to
              Advertise Online in their Local Areas.
            </p>
          </div>
        </div>
      </div>
      <div className="section-gap flex flex-col-reverse md:flex-row md:justify-center gap-5 md:gap-10 mb-5">
        <div className="w-full max-w-full md:max-w-[400px] lg:max-w-[482px] h-[300px] cxs:h-[350px] md:h-[275px] overflow-hidden rounded-[20px] flex flex-col items-center justify-center">
          <img
            className="w-full h-full object-cover overflow-hidden"
            src="/images/promotion_work.png"
            alt=""
          />
        </div>
        <div className="flex h-full items-center">
          <div className="flex flex-col justify-center">
            <div className="">
              <SubHeading
                text={"How it works"}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="mt-[15px] text-start text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme">
              <span className="text-theme-orange">Top</span> Ad
            </h3>
            <p className="mt-[15px] w-full max-w-[570px] font-medium leading-relaxed text-sm cmd:text-[16px] text-sub-theme text-start px-0.5 md:px-0">
              AdPostman is India’s Own Local Classified Online Advertising
              Portal, Which is Made for Local Indians. AdPostman.com is
              committed to helping Individuals and Small Businesses who want to
              Advertise Online in their Local Areas.
            </p>
          </div>
        </div>
      </div>
      <div className="section-gap flex flex-col-reverse md:flex-row-reverse md:justify-center gap-5 md:gap-10 mb-5">
        <div className="w-full max-w-full md:max-w-[400px] lg:max-w-[482px] h-[300px] cxs:h-[350px] md:h-[275px] overflow-hidden rounded-[20px] flex flex-col items-center justify-center">
          <img
            className="w-full h-full object-cover overflow-hidden"
            src="/images/promotion_work.png"
            alt=""
          />
        </div>
        <div className="flex h-full items-center">
          <div className="flex flex-col justify-center">
            <div className="">
              <SubHeading
                text={"How it works"}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="mt-[15px] text-start text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme">
              <span className="text-theme-orange">Bump Up</span> Ad
            </h3>
            <p className="mt-[15px] w-full max-w-[570px] font-medium leading-relaxed text-sm cmd:text-[16px] text-sub-theme text-start px-0.5 md:px-0">
              AdPostman is India’s Own Local Classified Online Advertising
              Portal, Which is Made for Local Indians. AdPostman.com is
              committed to helping Individuals and Small Businesses who want to
              Advertise Online in their Local Areas.
            </p>
          </div>
        </div>
      </div>
      <div className="section-gap flex flex-col-reverse md:flex-row md:justify-center gap-5 md:gap-10">
        <div className="w-full max-w-full md:max-w-[400px] lg:max-w-[482px] h-[300px] cxs:h-[350px] md:h-[275px] overflow-hidden rounded-[20px] flex flex-col items-center justify-center">
          <img
            className="w-full h-full object-cover overflow-hidden"
            src="/images/promotion_work.png"
            alt=""
          />
        </div>
        <div className="flex h-full items-center">
          <div className="flex flex-col justify-center">
            <div className="">
              <SubHeading
                text={"How it works"}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="mt-[15px] text-start text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme">
              <span className="text-theme-orange">Similar</span> Ad
            </h3>
            <p className="mt-[15px] w-full max-w-[570px] font-medium leading-relaxed text-sm cmd:text-[16px] text-sub-theme text-start px-0.5 md:px-0">
              AdPostman is India’s Own Local Classified Online Advertising
              Portal, Which is Made for Local Indians. AdPostman.com is
              committed to helping Individuals and Small Businesses who want to
              Advertise Online in their Local Areas.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default HowPromotionWork;
