import React from "react";
import SwiperCore from "swiper";
import { Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { MaterialSymbolsVisibilityOutline } from "@/icons/MaterialSymbolsVisibilityOutline";
import {
  MaterialSymbolsFavoriteOutline,
  MaterialSymbolsLocationOnOutline,
  MaterialSymbolsNestClockFarsightAnalogOutline,
} from "@/icons/MaterialSymbolsCalendarToday";
import "swiper/css";
import "swiper/css/pagination";

SwiperCore.use([Pagination]);

const SponsoredAds = () => {
  return (
    <div className="relative">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={25}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }} // Optional: this enables pagination dots
      >
        <SwiperSlide>
          <div className="bg-white border rounded-xl grid grid-cols-1 overflow-hidden relative">
            <div className="w-full h-[190px]">
              <img
                className="w-full h-full object-cover"
                src="/images/posts.png"
                alt="Crispy Rice Salad with Cucumbers and Herbs"
              />
            </div>
            <div className="p-2">
              <h4 className="font-bold mb-2 text-[18px] text-theme text-wrap overflow-hidden text-ellipsis max-h-[42px] leading-tight line-clamp-2">
                Crispy Rice Salad with Cucumbers and Herbs
              </h4>
            </div>
            <div className="flex items-center mb-1 px-2 gap-2">
              <div className="w-[24px] h-[24px]">
                <MaterialSymbolsLocationOnOutline color="#FF8267" />
              </div>
              <p className="text-[13px] text-[#6E6D6D] font-lexend">
                Haridwar City, Uttarakhand, India
              </p>
            </div>
            <div className="flex items-center gap-2 mb-1 px-2">
              <div className="w-[24px] h-[24px]">
                <MaterialSymbolsNestClockFarsightAnalogOutline color="#FF8267" />
              </div>
              <p className="text-[13px] text-[#6E6D6D] font-lexend">
                29 Minutes Ago
              </p>
            </div>
            <div className="flex flex-row items-center justify-between p-2">
              <div className="font-semibold text-[14px] text-[#6E6D6D] bg-[#F5F5F5] w-[95px] h-[27px] py-0.5 text-center rounded">
                Cafe
              </div>
            </div>
            <div className="p-2 flex flex-row items-center justify-between">
              <p className="text-[14px] text-theme-orange font-lexend font-semibold">
                $100 (Fixed)
              </p>
            </div>
            <hr className="mx-4 border-[#ECECEC]" />
            <div className="p-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex gap-2">
                  <div className="w-[40px] h-[40px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
                    <MaterialSymbolsFavoriteOutline size={16} />
                  </div>
                  <div className="w-[40px] h-[40px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
                    <MaterialSymbolsVisibilityOutline size={16} />
                  </div>
                </div>
                <div className="text-[14px] text-[#6E6D6D] font-lexend">
                  25 views
                </div>
              </div>
            </div>
            <div className="absolute top-2 left-0">
              <div className="grid grid-cols-4 items-center justify-end text-white text-[14px] w-[100px] overflow-hidden">
                <div className="col-span-3 h-[30px] bg-theme-orange flex items-center justify-center">
                  <span>Featured</span>
                </div>
                <div className="col-span-1 flex justify-end bg-transparent">
                  <div className="w-0 h-0 border-b-[15px] border-b-theme-orange border-t-[15px] border-t-theme-orange border-r-[25px] border-r-transparent "></div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
        {/* Additional SwiperSlides can go here */}
      </Swiper>
    </div>
  );
};

export default SponsoredAds;
