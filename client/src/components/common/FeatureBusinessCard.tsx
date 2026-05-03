"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Business } from "@/interfaces/common.interface";

interface BusinessSwiperProps {
  // businesses: Business[];
  businesses: any;

  slidesPerView?: number | { [key: string]: number };
  centeredSlides?: boolean;
  autoplay?:
    | boolean
    | {
        delay: number;
        disableOnInteraction: boolean;
      };
  loop?: boolean;
  spaceBetween?: number;
  breakpoints?: { [key: number]: { slidesPerView: number } };
}

const FeatureBusinessCard: React.FC<BusinessSwiperProps> = ({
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
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  console.log("businesses", businesses);
  return (
    <Swiper
      slidesPerView={typeof slidesPerView === "number" ? slidesPerView : 1}
      centeredSlides={centeredSlides}
      autoplay={autoplay}
      loop={loop}
      spaceBetween={spaceBetween}
      pagination={false}
      breakpoints={breakpoints}
      modules={[Autoplay, Navigation, Pagination]}
      onInit={(swiper: any) => {
        swiper.params.navigation.prevEl = prevRef.current;
        swiper.params.navigation.nextEl = nextRef.current;
        swiper.navigation.init();
        swiper.navigation.update();
      }}
      onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
      onSwiper={(swiper) => setActiveIndex(swiper.realIndex)}
      className="w-full h-[75vh] lg:h-[85vh]"
    >
      {Array.isArray(businesses) && businesses.length > 0 ? (
        businesses.map((business: any, index: number) => (
          <SwiperSlide key={index}>
            <div className="flex flex-col items-center justify-center h-full w-full">
              <div
                className={`w-full border rounded-[9px] bg-white relative ${
                  activeIndex === index ? "shadow-combined pb-5" : ""
                }`}
              >
                <div className="text-[12px] font-medium text-white bg-[#FF8267CC] rounded-tl-[9px] rounded-tr-[2px] rounded-br-[2px] rounded-bl-[0px]  absolute top-0 left-0 px-5 py-1 ">
                  Featured
                </div>
                <div className="w-full  relative flex flex-col justify-center items-center gap-4 shadow-black  px-3 py-10 sm:px-5">
                  <div className="w-[120px] md:w-[160px] lg:w-[200px] h-[120px] md:h-[160px] lg:h-[200px] mx-auto flex justify-center items-center rounded-full overflow-hidden">
                    <Link href={`/business/${business._id}`} passHref>
                      <img
                        src={business?.logo}
                        className="w-full h-full object-contain"
                        alt={business?.business_name}
                      />
                    </Link>
                  </div>

                  {activeIndex === index && (
                    <Link href={`/business/${business._id}`} passHref>
                      <h4 className="font-figtree text-center text-[25px] sm:text-[20px] md:text-[24px] cmd:text-[28px] lg:text-[30px] leading-tight whitespace-nowrap text-theme font-bold overflow-hidden text-ellipsis line-clamp-z">
                        {business?.business_name}
                      </h4>
                    </Link>
                  )}
                  {activeIndex === index && (
                    <div className="capitalize service-box mx-auto bg-[#F2F4F8] text-theme font-medium text-[13px] sm:text-[12px] cmd:text-[14px] lg:text-[20px] mt-0 lg:mt-0.5 mb-6 md:mb-8 px-4 py-[1px] table rounded-md">
                      {/* {Array.isArray(business?.business_tag) && business.business_tag.length > 0
      ? business.business_tag.map((tag: any) => tag.name).join(", ")
      : "No Tag Available"} */}
                      {business.category_id.name || "Category"}{" "}
                      {/* Dynamic Category */}
                    </div>
                  )}

                  {activeIndex === index && (
                    <div className="location-text -mt-5 lg:-mt-5 pb-1 flex items-center justify-center gap-2 px-2">
                      <span className="w-[12px] cmd:w-[16px] h-[12px] cmd:h-[16px] flex items-center justify-center">
                        <svg
                          width="19"
                          height="22"
                          viewBox="0 0 19 22"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M2.77489 3.42302C4.55152 1.73395 6.96116 0.785034 9.47371 0.785034C11.9863 0.785034 14.3959 1.73395 16.1725 3.42302C17.9492 5.1121 18.9473 7.40298 18.9473 9.79169C18.9473 12.1804 17.9492 14.4713 16.1725 16.1604L14.8811 17.3747C13.9294 18.2622 12.6942 19.4042 11.1753 20.8006C10.7188 21.2202 10.1087 21.4548 9.47371 21.4548C8.83872 21.4548 8.22857 21.2202 7.77208 20.8006L3.97386 17.2878C3.49587 16.8424 3.09621 16.4665 2.77489 16.1604C1.89514 15.324 1.19729 14.3312 0.721172 13.2384C0.245055 12.1457 0 10.9745 0 9.79169C0 8.60891 0.245055 7.43771 0.721172 6.34497C1.19729 5.25223 1.89514 4.25935 2.77489 3.42302ZM15.0182 4.51946C14.2899 3.82717 13.4254 3.27803 12.4739 2.90339C11.5224 2.52875 10.5026 2.33595 9.47278 2.336C8.44293 2.33605 7.42317 2.52894 6.47173 2.90367C5.52029 3.2784 4.6558 3.82762 3.92762 4.51998C3.19944 5.21234 2.62183 6.03428 2.22777 6.93886C1.83371 7.84344 1.63092 8.81296 1.63097 9.79206C1.63102 10.7712 1.83391 11.7407 2.22807 12.6452C2.62222 13.5497 3.19992 14.3716 3.92817 15.0639L5.54711 16.5824C6.43782 17.4106 7.55774 18.445 8.90686 19.6855C9.05899 19.8252 9.26222 19.9033 9.47371 19.9033C9.6852 19.9033 9.88843 19.8252 10.0406 19.6855L13.7343 16.2721C14.2457 15.7956 14.6736 15.3928 15.0182 15.0639C16.4886 13.6659 17.3147 11.7698 17.3147 9.79273C17.3147 7.81566 16.4886 5.91956 15.0182 4.52153M9.47371 6.97197C9.90263 6.97197 10.3274 7.05229 10.7236 7.20834C11.1199 7.3644 11.48 7.59312 11.7832 7.88147C12.0865 8.16981 12.3271 8.51213 12.4913 8.88887C12.6554 9.26561 12.7399 9.6694 12.7399 10.0772C12.7399 10.485 12.6554 10.8887 12.4913 11.2655C12.3271 11.6422 12.0865 11.9845 11.7832 12.2729C11.48 12.5612 11.1199 12.79 10.7236 12.946C10.3274 13.1021 9.90263 13.1824 9.47371 13.1824C8.61793 13.1675 7.80248 12.8339 7.2028 12.2533C6.60312 11.6727 6.26714 10.8914 6.26714 10.0777C6.26714 9.26396 6.60312 8.48274 7.2028 7.90211C7.80248 7.32149 8.61793 6.98786 9.47371 6.97301M9.47371 8.52458C9.0403 8.52458 8.62464 8.68826 8.31817 8.97963C8.0117 9.27099 7.83953 9.66616 7.83953 10.0782C7.83953 10.4903 8.0117 10.8854 8.31817 11.1768C8.62464 11.4682 9.0403 11.6319 9.47371 11.6319C9.89968 11.6214 10.3045 11.4532 10.6019 11.1631C10.8993 10.8729 11.0657 10.4838 11.0657 10.0787C11.0657 9.67362 10.8993 9.28454 10.6019 8.99441C10.3045 8.70428 9.89968 8.53606 9.47371 8.52561"
                            fill="#FF8267"
                          />
                        </svg>
                      </span>
                      <p className="font-medium capitalize text-[13.5px] sm:text-[10px] md:text-[11px] cmd:text-[14px] lg:text-[16px] text-[#51595C] px-1 sm:px-0">
                        {`${business?.city?.name || "Location not specified"}${
                          business?.state?.name
                            ? `, ${business.state.name}`
                            : ""
                        }${
                          business?.country?.name
                            ? `, ${business.country.name}`
                            : ""
                        }`}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))
      ) : (
        <p>No businesses available</p>
      )}

      {/* {Array.isArray(businesses) &&
  businesses.map((business: any, index: number) => ( 
        <SwiperSlide key={index}>
          <div className="flex flex-col items-center justify-center h-full w-full">
            <div
              className={`w-full border rounded-[9px] bg-white relative ${
                activeIndex === index ? "shadow-combined pb-5" : ""
              }`}
            >
              <div className="text-[12px] font-medium text-white bg-[#FF8267CC] rounded-tl-[9px] rounded-tr-[2px] rounded-br-[2px] rounded-bl-[0px]  absolute top-0 left-0 px-5 py-1 ">
                Featured
              </div>
              <div className="w-full  relative flex flex-col justify-center items-center gap-4 shadow-black  px-3 py-10 sm:px-5">
                <div className="w-[120px] md:w-[160px] lg:w-[200px] h-[120px] md:h-[160px] lg:h-[200px] mx-auto flex justify-center items-center rounded-full overflow-hidden">
                  <Link href={`/business/test-business`} passHref>
                    <img
                      src={business?.logo}
                      className="w-full h-full object-contain"
                      alt={business?.name}
                    />
                  </Link>
                </div>

                {activeIndex === index && (
                  <Link href={`/business/test-business`} passHref>
                    <h4 className="font-figtree text-center text-[25px] sm:text-[20px] md:text-[24px] cmd:text-[28px] lg:text-[30px]  leading-tight text-theme font-bold overflow-hidden text-ellipsis line-clamp-2">
                      {business?.name}
                    </h4>
                  </Link>
                )}
                {activeIndex === index && (
                  <div className="capitalize service-box mx-auto bg-[#F2F4F8] text-theme font-medium text-[13px] sm:text-[12px]  cmd:text-[14px] lg:text-[20px] mt-0 lg:mt-0.5 mb-6 md:mb-8 px-4 py-[1px] table rounded-md ">
                    {business?.business_tag}
                  </div>
                )}
                {activeIndex === index && (
                  <div className="location-text -mt-5 lg:-mt-5 pb-1 flex items-center justify-center gap-2 px-2">
                    <span className="w-[12px] cmd:w-[16px] h-[12px] cmd:h-[16px] flex items-center justify-center">
                      <svg
                        width="19"
                        height="22"
                        viewBox="0 0 19 22"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M2.77489 3.42302C4.55152 1.73395 6.96116 0.785034 9.47371 0.785034C11.9863 0.785034 14.3959 1.73395 16.1725 3.42302C17.9492 5.1121 18.9473 7.40298 18.9473 9.79169C18.9473 12.1804 17.9492 14.4713 16.1725 16.1604L14.8811 17.3747C13.9294 18.2622 12.6942 19.4042 11.1753 20.8006C10.7188 21.2202 10.1087 21.4548 9.47371 21.4548C8.83872 21.4548 8.22857 21.2202 7.77208 20.8006L3.97386 17.2878C3.49587 16.8424 3.09621 16.4665 2.77489 16.1604C1.89514 15.324 1.19729 14.3312 0.721172 13.2384C0.245055 12.1457 0 10.9745 0 9.79169C0 8.60891 0.245055 7.43771 0.721172 6.34497C1.19729 5.25223 1.89514 4.25935 2.77489 3.42302ZM15.0182 4.51946C14.2899 3.82717 13.4254 3.27803 12.4739 2.90339C11.5224 2.52875 10.5026 2.33595 9.47278 2.336C8.44293 2.33605 7.42317 2.52894 6.47173 2.90367C5.52029 3.2784 4.6558 3.82762 3.92762 4.51998C3.19944 5.21234 2.62183 6.03428 2.22777 6.93886C1.83371 7.84344 1.63092 8.81296 1.63097 9.79206C1.63102 10.7712 1.83391 11.7407 2.22807 12.6452C2.62222 13.5497 3.19992 14.3716 3.92817 15.0639L5.54711 16.5824C6.43782 17.4106 7.55774 18.445 8.90686 19.6855C9.05899 19.8252 9.26222 19.9033 9.47371 19.9033C9.6852 19.9033 9.88843 19.8252 10.0406 19.6855L13.7343 16.2721C14.2457 15.7956 14.6736 15.3928 15.0182 15.0639C16.4886 13.6659 17.3147 11.7698 17.3147 9.79273C17.3147 7.81566 16.4886 5.91956 15.0182 4.52153M9.47371 6.97197C9.90263 6.97197 10.3274 7.05229 10.7236 7.20834C11.1199 7.3644 11.48 7.59312 11.7832 7.88147C12.0865 8.16981 12.3271 8.51213 12.4913 8.88887C12.6554 9.26561 12.7399 9.6694 12.7399 10.0772C12.7399 10.485 12.6554 10.8887 12.4913 11.2655C12.3271 11.6422 12.0865 11.9845 11.7832 12.2729C11.48 12.5612 11.1199 12.79 10.7236 12.946C10.3274 13.1021 9.90263 13.1824 9.47371 13.1824C8.61793 13.1675 7.80248 12.8339 7.2028 12.2533C6.60312 11.6727 6.26714 10.8914 6.26714 10.0777C6.26714 9.26396 6.60312 8.48274 7.2028 7.90211C7.80248 7.32149 8.61793 6.98786 9.47371 6.97301M9.47371 8.52458C9.0403 8.52458 8.62464 8.68826 8.31817 8.97963C8.0117 9.27099 7.83953 9.66616 7.83953 10.0782C7.83953 10.4903 8.0117 10.8854 8.31817 11.1768C8.62464 11.4682 9.0403 11.6319 9.47371 11.6319C9.89968 11.6214 10.3045 11.4532 10.6019 11.1631C10.8993 10.8729 11.0657 10.4838 11.0657 10.0787C11.0657 9.67362 10.8993 9.28454 10.6019 8.99441C10.3045 8.70428 9.89968 8.53606 9.47371 8.52561"
                          fill="#FF8267"
                        />
                      </svg>
                    </span>
                    <p className="font-medium capitalize text-[13.5px] sm:text-[10px] md:text-[11px] cmd:text-[14px] lg:text-[16px] text-[#51595C] px-1 sm:px-0">
                    {`${business?.city?.name || "Location not specified"}${
                    business?.state?.name ? `, ${business.state.name}` : ""
                  }${business?.country?.name ? `, ${business.country.name}` : ""}`}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))} */}
    </Swiper>
  );
};

export default FeatureBusinessCard;
