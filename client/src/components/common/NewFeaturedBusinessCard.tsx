"use client";

import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { Business } from "@/interfaces/common.interface";
import { MaterialSymbolsLocationOnOutline, MaterialSymbolsFavoriteOutline } from "@/icons/MaterialSymbolsCalendarToday";

interface BusinessSwiperProps {
  businesses: Business[];
  slidesPerView?: number | "auto";
  centeredSlides?: boolean;
  autoplay?: boolean | {
    delay: number;
    disableOnInteraction: boolean;
  };
  loop?: boolean;
  spaceBetween?: number;
  breakpoints?: { [key: number]: { slidesPerView: number } };
}

const NewFeatureBusinessCard: React.FC<BusinessSwiperProps> = ({
  businesses,
  slidesPerView = 1,
  centeredSlides = true,
  autoplay = {
    delay: 2500,
  },
  loop = true,
  spaceBetween = 40,
  breakpoints = {
    500: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<any>(null); // Use this to reference the Swiper instance

  // Function to go to the next slide
  const goToNext = () => {
    if (swiperRef.current) {
      swiperRef.current.swiper.slideNext();
    }
  };

  // Function to go to the previous slide
  const goToPrev = () => {
    if (swiperRef.current) {
      swiperRef.current.swiper.slidePrev();
    }
  };

  return (
    <div className="business-swiper-container relative">
      <Swiper
        ref={swiperRef}
        slidesPerView={slidesPerView}
        centeredSlides={centeredSlides}
        autoplay={autoplay}
        loop={loop}
        spaceBetween={spaceBetween}
        breakpoints={breakpoints}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        modules={[Autoplay, Navigation]}
      >
        {businesses.map((business, index) => (
          <SwiperSlide key={index} className="p-3">
            <div className="bg-white  shadow-allside rounded-xl grid grid-cols-1 overflow-hidden py-4 px-2 relative">
              {/* Left Navigation Arrow */}
              <div
                onClick={goToPrev} // On click, go to the previous slide
                className="swiper-button-prev absolute top-[32%] left-0 transform -translate-y-1/2 z-10 bg-opacity-50 p-2 rounded-full cursor-pointer"
              >
                {/* Left Arrow SVG Icon */}
                <svg width="9" height="16" viewBox="0 0 9 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M0.212555 7.49716L7.84997 0.185751C7.9774 0.0636944 8.14671 -0.00439489 8.32277 -0.0043949C8.49883 -0.0043949 8.66813 0.0636944 8.79556 0.185751L8.80379 0.194012C8.86578 0.253183 8.91514 0.324405 8.94887 0.403348C8.9826 0.48229 9 0.567303 9 0.653213C9 0.739123 8.9826 0.824135 8.94887 0.903077C8.91514 0.98202 8.86578 1.05324 8.80379 1.11241L1.61176 7.99698L8.80379 14.8788C8.86578 14.938 8.91514 15.0092 8.94887 15.0881C8.9826 15.1671 9 15.2521 9 15.338C9 15.4239 8.9826 15.5089 8.94887 15.5879C8.91514 15.6668 8.86578 15.738 8.80379 15.7972L8.79557 15.8055C8.66813 15.9275 8.49883 15.9956 8.32277 15.9956C8.14671 15.9956 7.9774 15.9275 7.84997 15.8055L0.212555 8.49405C0.145387 8.42975 0.0919137 8.35242 0.0553769 8.26674C0.0188402 8.18106 3.53766e-07 8.08882 3.49691e-07 7.9956C3.45617e-07 7.90239 0.0188402 7.81015 0.0553769 7.72447C0.0919136 7.63879 0.145387 7.56146 0.212555 7.49716Z"
                    fill="#3A4E5F"
                  />
                </svg>
              </div>

              {/* Image and content layout */}
              <div className="flex justify-center items-center p-2 relative">
                <div className="w-[185px] h-[185px] p-auto m-auto  mt-4">
                  <img
                    className="w-full h-full object-contain"
                    src={business?.logo}
                    alt="Business Logo"
                  />
                </div>
              </div>

              {/* Right Navigation Arrow */}
              <div
                onClick={goToNext} // On click, go to the next slide
                className="swiper-button-next absolute top-[32%] right-0 transform -translate-y-1/2 z-10 bg-opacity-50 p-2 rounded-full cursor-pointer"
              >
                {/* Right Arrow SVG Icon */}
                <svg width="9" height="16" viewBox="0 0 9 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M8.78745 7.49716L1.15003 0.185751C1.0226 0.0636944 0.853293 -0.00439489 0.677234 -0.0043949C0.501173 -0.0043949 0.33187 0.0636944 0.204435 0.185751L0.196213 0.194012C0.134221 0.253183 0.0848589 0.324405 0.0511274 0.403348C0.017396 0.48229 9.28685e-07 0.567303 9.24929e-07 0.653213C9.21174e-07 0.739123 0.0173959 0.824135 0.0511274 0.903077C0.0848589 0.98202 0.134221 1.05324 0.196213 1.11241L7.38824 7.99698L0.196212 14.8788C0.13422 14.938 0.0848582 15.0092 0.0511268 15.0881C0.0173953 15.1671 2.86792e-07 15.2521 2.83037e-07 15.338C2.79282e-07 15.4239 0.0173953 15.5089 0.0511268 15.5879C0.0848582 15.6668 0.13422 15.738 0.196212 15.7972L0.204435 15.8055C0.331869 15.9275 0.501172 15.9956 0.677233 15.9956C0.853293 15.9956 1.0226 15.9275 1.15003 15.8055L8.78745 8.49405C8.85461 8.42975 8.90809 8.35242 8.94462 8.26674C8.98116 8.18106 9 8.08882 9 7.9956C9 7.90239 8.98116 7.81015 8.94462 7.72447C8.90809 7.63879 8.85461 7.56146 8.78745 7.49716Z"
                    fill="#3A4E5F"
                  />
                </svg>
              </div>

              {/* Business Details */}
              <div className="px-2  text-center">
                <h4 className="font-bold font-figtree text-theme text-wrap overflow-hidden text-ellipsis text-[30px] max-h-[42px] leading-tight line-clamp-2 mb-5">
                  {business?.name}
                </h4>
              </div>
              <div className="flex flex-row items-center justify-center  px-2">
                <div className="text-[18px] text-theme bg-[#F5F5F5] h-[27px] py-0.5 px-2 text-center rounded font-normal font-lexend mb-6">
                  {business?.category_name}
                </div>
              </div>
              <div className="flex justify-center items-center mb-4 px-2  gap-0.5">
                <div className="w-[24px] h-[24px]">
                  <MaterialSymbolsLocationOnOutline color="#FF8267" />
                </div>
                <p className="text-[16px] text-[#6E6D6D] font-lexend font-normal">
                  {business.city_name}, {business.state_name}, {business.country_name}
                </p>
              </div>
              <div className="flex items-center justify-center gap-3 pb-4">
                <div className="w-[30px] h-[30px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
                  <MaterialSymbolsFavoriteOutline size={16} />
                </div>
                <div className="text-[19px] text-sub-theme font-lexend font-medium ">
                  {business?.views} views
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default NewFeatureBusinessCard;
