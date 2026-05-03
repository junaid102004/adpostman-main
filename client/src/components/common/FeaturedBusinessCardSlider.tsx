import React, { useEffect, useRef, useState } from "react";
import Skeleton from "react-loading-skeleton";
import OrangeButton from "./OrangeButton";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { Business } from "@/interfaces/common.interface";
import AxiosHelper from "@/helper/AxiosHelper";
import { chunkData } from "@/helper/StringHelper";
import { Card } from "../home/LatestBusiness";
import useFetchApiData from "@/hooks/useFetchApiData";

const FeaturedBusinessCardSlider = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [featureBusinesses, setFeatureBusinesses] = useState<Business[]>([]);
  const [loading2, setLoading2] = useState(false);

  const {
    data: FeaturedBusinessData,
    loading: FeaturedBusinessLoading,
    error: FeaturedBusinessError,
  } = useFetchApiData<any>({ url: `business-datatable` });
  //   console.log("FeaturedBusinessData", FeaturedBusinessData)

  //   const featureBusinessesChunks = chunkData(FeaturedBusinessData, 4);
  //   console.log("FeaturedBusinessDatachunkl", featureBusinessesChunks)

  return (
    <div className="md:pr-3 px-3 section-gap">
      <div className="flex items-start sm:items-center justify-between gap-4 sm:gap-0 flex-col sm:flex-row">
        <h3 className="font-figtree font-bold text-[30px] text-theme mt-5 sm:mt-[40px]">
          Featured Business
        </h3>
        <OrangeButton text="View All" />
      </div>
      <div className="relative slider-container mt-5 sm:mt-10">
        {FeaturedBusinessLoading ? (
          // Render Skeleton while loading
          <Skeleton count={1} height={180} className="mb-4" />
        ) : (
          <Swiper
            slidesPerView={3}
            effect={"Cards"}
            autoplay={false}
            speed={2000}
            loop={true}
            spaceBetween={0}
            modules={[Autoplay, EffectFade, Navigation, Pagination]}
            onInit={(swiper: any) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
              swiper.navigation.init();
              swiper.navigation.update();
            }}
            breakpoints={{
              320: {
                // If screen width is at least 630px
                slidesPerView: 1, // Show 2 items per slide
                slidesPerGroup: 1,
              },
              640: {
                // If screen width is at least 630px
                slidesPerView: 2, // Show 2 items per slide
                slidesPerGroup: 2,
              },
              1024: {
                // For larger screens (tablet and above)
                slidesPerView: 3, // Show 3 items per slide
                slidesPerGroup: 3,
              },
            }}
            className="mySwiper"
          >
            {FeaturedBusinessLoading ? (
              <div className="text-center py-10">
                Loading featured businesses...
              </div>
            ) : FeaturedBusinessError ? (
              <div className="text-center text-red-500 py-10">
                Error: {FeaturedBusinessError}
              </div>
            ) : (
              FeaturedBusinessData?.record?.map(
                (business: any, i: number) => (
                  <SwiperSlide className="px-3" key={i} >
                    <div className="w-full gap-2 shadow-allside my-4  cmd:py-3 rounded-md">
                      <Card
                        key={i}
                        image={business?.logo || "/images/default-logo.png"} // Fallback to a default logo if the logo is not available
                        heading={business?.business_name || "Business Name"} // Fallback to "Business Name" if name is missing
                        subHeading={business?.category_id?.name || "Category"} // Access category name from the category_id field
                        location={`${business?.city?.name || "City Name"}, ${
                          business?.state?.name || "State Name"
                        }`} // Corrected access to city and state names
                        businessTag={business?.tag || "Business Tag"} // Fallback to "Business Tag" if tag is missing
                        responsive={false}
                        shadow={"shadow-none"}
                        rounded={"rounded-0"}
                      />
                    </div>
                  </SwiperSlide>
                )
              )
            )}
          </Swiper>
        )}

        <div className="absolute w-full top-2/4 translate-y-[-100%] cmd:translate-y-[-80%] z-10 flex justify-between mt-4">
          <div className="relative w-full flex justify-between">
            <button
              ref={prevRef}
              className="prev-button absolute left-0 xl:translate-x-[-100%] translate-y-[-100%] sm:translate-y-[-100%] w-[46px] h-[46px] flex justify-center items-center duration-300 hover:bg-theme rounded-lg  border-[1px] border-[#ECECEC] group p-2"
            >
              <svg
                className="group-hover:stroke-[#FF8267]"
                width="12"
                height="10"
                viewBox="0 0 12 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.35414 9.85403C5.40063 9.80759 5.43751 9.75245 5.46267 9.69175C5.48784 9.63105 5.50079 9.56599 5.50079 9.50028C5.50079 9.43457 5.48784 9.36951 5.46267 9.30881C5.43751 9.24811 5.40063 9.19296 5.35414 9.14653L1.70727 5.50028L11.5004 5.50028C11.633 5.50028 11.7602 5.4476 11.8539 5.35383C11.9477 5.26006 12.0004 5.13289 12.0004 5.00028C12.0004 4.86767 11.9477 4.74049 11.8539 4.64672C11.7602 4.55296 11.633 4.50028 11.5004 4.50028L1.70727 4.50028L5.35414 0.854028C5.44796 0.760207 5.50067 0.63296 5.50067 0.500278C5.50067 0.367596 5.44796 0.240348 5.35414 0.146528C5.26032 0.0527074 5.13308 -2.23385e-07 5.00039 -2.18574e-07C4.86771 -2.13763e-07 4.74046 0.0527075 4.64664 0.146528L0.146643 4.64653C0.100155 4.69296 0.0632758 4.74811 0.0381137 4.80881C0.0129515 4.86951 2.15697e-07 4.93457 2.18569e-07 5.00028C2.21441e-07 5.06599 0.0129516 5.13105 0.0381137 5.19175C0.0632758 5.25245 0.100155 5.30759 0.146644 5.35403L4.64664 9.85403C4.69308 9.90052 4.74822 9.9374 4.80892 9.96256C4.86962 9.98772 4.93469 10.0007 5.00039 10.0007C5.0661 10.0007 5.13116 9.98772 5.19186 9.96256C5.25256 9.9374 5.30771 9.90052 5.35414 9.85403Z"
                  fill="#263238"
                />
              </svg>
            </button>
            <button
              ref={nextRef}
              className="next-button absolute right-0 xl:translate-x-[100%] translate-y-[-100%] sm:translate-y-[-100%] w-[46px] h-[46px] flex justify-center items-center duration-300  hover:bg-theme rounded-lg  border-[1px] border-[#ECECEC] group p-2"
            >
              <svg
                className="group-hover:stroke-[#FF8267]"
                width="12"
                height="10"
                viewBox="0 0 12 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.64586 9.85403C6.59937 9.80759 6.56249 9.75245 6.53733 9.69175C6.51216 9.63105 6.49921 9.56599 6.49921 9.50028C6.49921 9.43457 6.51216 9.36951 6.53733 9.30881C6.56249 9.24811 6.59937 9.19296 6.64586 9.14653L10.2927 5.50028L0.499607 5.50028C0.366998 5.50028 0.239821 5.4476 0.146053 5.35383C0.052285 5.26006 -0.000393138 5.13289 -0.000393132 5.00028C-0.000393127 4.86767 0.052285 4.74049 0.146053 4.64672C0.239821 4.55296 0.366998 4.50028 0.499607 4.50028L10.2927 4.50028L6.64586 0.854028C6.55204 0.760207 6.49933 0.63296 6.49933 0.500278C6.49933 0.367596 6.55204 0.240348 6.64586 0.146528C6.73968 0.0527074 6.86692 -2.23385e-07 6.99961 -2.18574e-07C7.13229 -2.13763e-07 7.25954 0.0527075 7.35336 0.146528L11.8534 4.64653C11.8998 4.69296 11.9367 4.74811 11.9619 4.80881C11.987 4.86951 12 4.93457 12 5.00028C12 5.06599 11.987 5.13105 11.9619 5.19175C11.9367 5.25245 11.8998 5.30759 11.8534 5.35403L7.35336 9.85403C7.30692 9.90052 7.25178 9.9374 7.19108 9.96256C7.13038 9.98772 7.06531 10.0007 6.99961 10.0007C6.9339 10.0007 6.86884 9.98772 6.80814 9.96256C6.74744 9.9374 6.69229 9.90052 6.64586 9.85403Z"
                  fill="#263238"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedBusinessCardSlider;
