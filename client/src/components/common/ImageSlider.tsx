import React, { useState } from "react";
import SwiperCore from "swiper";
import { Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import {
  MdiArrowLeftThin,
  MdiArrowRightThin,
} from "@/icons/MaterialSymbolsCalendarToday";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

SwiperCore.use([Pagination]);

const ImageSlider2 = ({ images = [] }) => {
  const hasMultipleImages = images.length > 1;
  const [currentImage, setCurrentImage] = useState(0);

  return (
    <div className="relative">
      <Swiper
        className="relative"
        modules={[Pagination, Autoplay]}
        spaceBetween={25}
        slidesPerView={1}
        navigation={
          hasMultipleImages && {
            prevEl: ".image-button-prev",
            nextEl: ".image-button-next",
          }
        }
        loop={hasMultipleImages}
        onSlideChange={(swiper) => setCurrentImage(swiper.realIndex)}
      >
        {images.length > 0 ? (
          images.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white border h-[500px] md:h-[560px] rounded-[20px] overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  src={img}
                  alt={`Ad Image ${index + 1}`}
                />
              </div>
            </SwiperSlide>
          ))
        ) : (
          <SwiperSlide>
            <div className="bg-white border h-[500px] md:h-[560px] rounded-[20px] overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src="/images/ad_d.png"
                alt="Default Ad"
              />
            </div>
          </SwiperSlide>
        )}
      </Swiper>

      {hasMultipleImages && (
        <>
          <div className="image-button-prev absolute left-0 top-1/2 z-10 translate-x-1/2">
            <button className="p-2 rounded-full bg-white">
              <MdiArrowLeftThin color={"#3A4E5F"} />
            </button>
          </div>

          <div className="image-button-next absolute right-0 top-1/2 z-10 -translate-x-1/2">
            <button className="p-2 rounded-full bg-white">
              <MdiArrowRightThin color={"#3A4E5F"} />
            </button>
          </div>

          <div className="absolute left-0 bottom-0 z-10 translate-x-1/2 -translate-y-1/2">
            <div className="text-sub-theme flex gap-2 justify-center items-center bg-white rounded-[7px] px-4 h-[40px]">
              <span className="text-[18px] font-bold">{currentImage + 1}</span>
              <span className="text-[18px] font-bold">/</span>
              <span className="text-[18px] font-bold">{images.length}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ImageSlider2;
