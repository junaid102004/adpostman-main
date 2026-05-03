import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import {
  MaterialSymbolsCalendarToday,
  MdiTag,
  MdiArrowRightThin,
  MdiArrowLeftThin,
} from "@/icons/MaterialSymbolsCalendarToday";
import { MaterialSymbolsVisibilityOutline } from "@/icons/MaterialSymbolsVisibilityOutline";
import { RivetIconsMagnifyingGlass } from "@/icons/RivetIconsMagnifyingGlass";
import BlogCards from "@/app/(front)/blog/BlogCards";


const RelatedPosts = () => {
  const [isHoveredLeft, setIsHoveredLeft] = React.useState(false);
  const [isHoveredRight, setIsHoveredRight] = React.useState(false);
  const navigationPrevRef = React.useRef(null);
  const navigationNextRef = React.useRef(null);

  return (
    <div className="section-gap">
      <div className="grid grid-cols-2">
        <div className="col-span-1">
          <h4 className="text-[24px] text-[#3A4E5F] font-figtree font-bold px-1 mb-4">
            Related Posts
          </h4>
        </div>
        <div className="col-span-1">
          <div className="flex justify-end gap-3">
            <button
              ref={navigationPrevRef}
              className="border border-gray-300 hover:bg-theme hover:text-white border-solid px-2 py-1 sm:px-4 sm:py-2 text-center font-bold font-figtree text-[18px] rounded-lg"
              onMouseEnter={() => setIsHoveredLeft(true)}
              onMouseLeave={() => setIsHoveredLeft(false)}
            >
              <MdiArrowLeftThin color={isHoveredLeft ? "#FF8267" : "#000000"} />
            </button>
            <button
              ref={navigationNextRef}
              className="border border-gray-300 hover:bg-theme hover:text-white border-solid px-2 py-1 sm:px-4 sm:py-2 text-center font-bold font-figtree text-[18px] rounded-lg"
              onMouseEnter={() => setIsHoveredRight(true)}
              onMouseLeave={() => setIsHoveredRight(false)}
            >
              <MdiArrowRightThin
                color={isHoveredRight ? "#FF8267" : "#000000"}
              />
            </button>
          </div>
        </div>
      </div>
      <Swiper
        modules={[Autoplay, Navigation]}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        navigation={{
          prevEl: navigationPrevRef.current,
          nextEl: navigationNextRef.current,
        }}
        onBeforeInit={(swiper: any) => {
          swiper.params.navigation.prevEl = navigationPrevRef.current;
          swiper.params.navigation.nextEl = navigationNextRef.current;
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
        className="mt-3"
      >
        {[1, 2, 3, 4, 5, 6].map((index) => (
          <SwiperSlide key={index}>
            <div className="bg-white m-4 rounded-xl overflow-hidden grid grid-cols-1 shadow-allside">
              <BlogCards />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default RelatedPosts;

