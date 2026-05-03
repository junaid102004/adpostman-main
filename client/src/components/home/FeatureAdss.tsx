"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Autoplay } from "swiper/modules";
import SubHeading from "./SubHeading";
import CallToAction from "./CallToAction";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import AxiosHelper from "@/helper/AxiosHelper";
import moment from "moment";
import { Ad } from "@/interfaces/common.interface";
import Skeleton from "react-loading-skeleton";
import Image from "next/image";
import useFetchApiData from "@/hooks/useFetchApiData";
import { pageAPI } from "@/constant/common";
import { useAppSelector } from "@/lib/hooks";

const FeatureAds = () => {
  const { user } = useAppSelector((store) => store?.user);

  const {
    data: adsData,
    loading: adsLoading,
    error: adsError,
    isActive: adsIsActive,
  } = useFetchApiData<any>({
    url: "advertisement-datatable?query&limit=10&is_feature=featured",
    params: { userId: user?._id },
  });

  const [featureAds, setFeatureAds] = useState<Ad[]>([]);
  const [selectedAd, setSelectedAd] = useState<Ad | null>(
    adsData?.record?.[0] || null,
  );

  useEffect(() => {
    if (!adsLoading && adsData?.record?.length) {
      setFeatureAds(adsData.record);
      setSelectedAd(adsData.record[0]);
    }
  }, [adsLoading, adsData?.record]);

  console.log("Selected Ad:", selectedAd);

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  // console.log("FeatureAds Data:", adsData);

  // return(
  //   <h1>rtest</h1>
  // )
  return (
    <div className="section-gap custom-container mx-auto  relative  ">
      <div className="heading-gap-bottom px-4 xl:px-0">
        <div className="mx-auto sm:mx-0 mb-4 table">
          <SubHeading
            text={"How it works"}
            backgroundColor={"#f2f4f8"}
            textColor={"#93979a"}
          />
        </div>
        <h3 className="text-center sm:text-left text-4xl sm:text-5xl lg:text-[44.81px] font-figtree font-extrabold text-theme">
          Featured <span className="text-theme-orange"> Ads </span>
        </h3>
        <p className="subHeading-gap-top text-center sm:text-left font-medium text-[20px] text-[#898B96] font-lexend">
          Lorem Ipsum is simply dummy text
        </p>
      </div>

      <div className="relative mt-20 md:mt-0">
        {adsLoading ? (
          <div className="flex flex-col items-center justify-center h-[390px]">
            <div className="loader" />
            <p className="text-center text-gray-500 mt-3">Loading ads...</p>
          </div>
        ) : adsError ? (
          <div
            className="text-center text-red-500 my-10"
            aria-live="assertive"
            role="alert"
          >
            {adsError}
          </div>
        ) : selectedAd ? (
          <div className="px-4 xl:px-0 ">
            <div className="relative mb-5 shadow-combined rounded-[24.50px] overflow-hidden  gap-3 mx-auto max-w-full w-full lg:grid lg:grid-cols-12 block">
              {selectedAd ? (
                <>
                  <div
                    className="absolute top-5 left-4 px-4 py-[5.50px] rounded bg-[#FF8267CC] text-[#fff] text-[12px] font-medium font-lexend z-10
"
                  >
                    Featured
                  </div>
                  <Link
                    className="block relative w-full h-[350px] md:h-[400px] lg:col-span-7"
                    href={`/ads/${selectedAd?._id}`}
                    passHref
                  >
                    <img src={selectedAd.image[0]} alt="feature ads" />
                  </Link>
                  <div className="pb-4 lg:pb-5 pt-8 lg:pt-12 px-[20px] sm:px-[29px] flex flex-col justify-start items-start gap-3 lg:col-span-5">
                    <Link href={`/ads/${selectedAd?._id}`} passHref>
                      <h3 className="font-figtree text-theme line-clamp-2 tracking-[-1%] font-extrabold text-[18px] xs:text-[24px] sm:text-[28px] lg:text-2xl xl:text-[28px] min-h-[65px]">
                        {selectedAd?.title}
                      </h3>
                    </Link>
                    <span className="mt-0.5 text-[12px] sm:text-[22.24px] text-theme bg-[#F2F4F8] min-w-[100px] max-w-[200px] sm:max-w-[228.62px] px-4 py-0.5 overflow-hidden text-ellipsis whitespace-nowrap text-center rounded-md">
                      {selectedAd?.advertisement_tag
                        ?.map((tag: any) => tag.name)
                        .join(", ")}
                    </span>

                    <div className="flex flex-col gap-3 mt-1.5">
                      <div className="flex items-center gap-[13px]">
                        <span className="w-[18px] h-[18px] sm:w-[25px] sm:h-[25px] flex items-center justify-center">
                          {/* SVG Icon for location */}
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
                        <p className="text-sm cxs:text-lg sm:text-[21.38px] text-[#6F6D6D]">
                          {selectedAd?.city?.name}, {selectedAd?.state?.name},{" "}
                          {selectedAd?.country?.name}
                        </p>
                      </div>
                      <div className="flex items-center gap-[13px]">
                        <span className="w-[18px] h-[18px] sm:w-[25px] sm:h-[25px] flex items-center justify-center">
                          {/* SVG Icon for time */}
                          <svg
                            width="21"
                            height="21"
                            viewBox="0 0 23 23"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M11.3349 1.36023C5.62917 1.36023 1 5.98939 1 11.6951C1 17.4008 5.62917 22.03 11.3349 22.03C17.0406 22.03 21.6698 17.4008 21.6698 11.6951C21.6698 5.98939 17.0406 1.36023 11.3349 1.36023Z"
                              stroke="#FF8267"
                              strokeWidth="1.72248"
                              strokeMiterlimit="10"
                            />
                            <path
                              d="M11.335 4.80505V12.5562H16.5024"
                              stroke="#FF8267"
                              strokeWidth="1.72248"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <p className="text-sm cxs:text-lg sm:text-[21.38px] text-[#6F6D6D]">
                          {moment(selectedAd?.createdAt).fromNow()}
                        </p>
                      </div>
                    </div>
                    <h4 className="mt-4 font-medium text-[22px] sm:text-[26.26px] text-theme-orange">
                      {selectedAd.pricing == "range"
                        ? `$ ${selectedAd.minPrice} - $ ${selectedAd.maxPrice}`
                        : `$  ${selectedAd.price}`}
                      {selectedAd.price_type === 1 ? "(Fixed)" : "(Percentage)"}
                    </h4>
                  </div>
                </>
              ) : (
                // Loading State
                <div className="flex flex-col items-center justify-center h-[390px] lg:col-span-12">
                  <div className="loader" />
                  <p className="text-center text-gray-500 mt-3">
                    Loading ad details...
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-500 my-10">
            No ads available
          </div>
        )}
        <div className="px-1 lg:px-4 xl:px-0  overflow-hidden hidden md:block">
          <div className="flex justify-around items-start mb-24 rounded-[7.88px] mx-3">
            <Swiper
              slidesPerView={1}
              loop={true}
              // spaceBetween={20}
              centeredSlides={true}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                640: {
                  slidesPerView: 1,
                },
                768: {
                  slidesPerView: 3,
                },
                1024: {
                  slidesPerView: 3,
                },
              }}
              modules={[Autoplay, Navigation]}
              onInit={(swiper: any) => {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
                swiper.navigation.init();
                swiper.navigation.update();
              }}
              onSlideChange={(swiper) => {
                const activeAd = featureAds[swiper?.realIndex];
                setSelectedAd(activeAd);
              }}
              className="w-full"
            >
              {featureAds?.length != 0 && Array.isArray(featureAds) ? (
                featureAds?.map((ad, index) => {
                  return (
                    <SwiperSlide
                      onClick={() => setSelectedAd(ad)}
                      key={ad?.id}
                      className="py-4 px-2"
                    >
                      <AdsCard ad={ad} index={index} />
                    </SwiperSlide>
                  );
                })
              ) : (
                <div className="flex flex-col gap-2 p-4">
                  <Skeleton height={200} width={300} />
                  <Skeleton height={20} width={150} />
                  <Skeleton height={15} width={100} />
                  <Skeleton height={15} width={200} />
                  <Skeleton height={15} width={150} />
                </div>
              )}
            </Swiper>
          </div>
        </div>
        <button
          ref={prevRef}
          className=" flex sm:hidden justify-center items-center absolute bottom-[101%] right-[100px] z-10 w-[46px] h-[46px] duration-300 hover:bg-theme rounded-lg  border-[1px] border-[#ECECEC] group"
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
          className=" flex sm:hidden justify-center items-center absolute bottom-[101%] right-[30px] sm:right-[50px] z-10 w-[46px] h-[46px] duration-300 hover:bg-theme rounded-lg  border-[1px] border-[#ECECEC] group"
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
      <button
        ref={prevRef}
        className="hidden sm:flex justify-center items-center absolute  top-[50px] right-[130px] z-10 w-[46px] h-[46px] duration-300 hover:bg-theme rounded-lg  border-[1px] border-[#ECECEC] group"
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
        className="hidden sm:flex justify-center items-center absolute  top-[50px] right-[50px] z-10 w-[46px] h-[46px] duration-300 hover:bg-theme rounded-lg  border-[1px] border-[#ECECEC] group"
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
      <div className="px-4 xl:px-0  relative lg:after:absolute after:z-0 after:rotate-[-4deg] after:bottom-[10%] 2xl:after:bottom-[0%] after:right-[95%] xl:after:right-[98%] after:bg-[url('/images/arrow.png')] after:bg-cover after:bg-no-repeat after:w-[131.64px] after:h-[397.36px]">
        <CallToAction />
      </div>
    </div>
  );
};

export const AdsCard = ({ ad, index }: { ad: any; index: number }) => {
  return (
    <div
      key={index}
      className="w-full cursor-pointer rounded-[7.88px] shadow-allside overflow-hidden relative bg-white z-40"
    >
      <div className="relative rounded-[7.88px] overflow-hidden flex flex-col lg:flex-row gap-3 mx-auto">
        {/* "Featured" Tag */}
        <div className="absolute top-2 left-1.5 px-1.5 py-[2px] rounded-[1.2px] bg-[#FF8267CC] text-[#fff] text-[3.86px] font-medium z-50">
          Featured
        </div>
        <div className="relative lg:w-[60%] h-[150px]">
          <Image
            layout="fill"
            src={ad?.image[0]}
            objectFit="cover"
            alt="feature ads"
          />
        </div>
        <div className="w-full lg:w-[40%] flex flex-col justify-start items-start pb-2 lg:pt-4 lg:pb-4 pl-2 lg:pl-0.5 pr-1 xl:pr-4">
          <Link href={`/ads/${ad?._id}`} passHref>
            <h3 className="font-figtree text-theme line-clamp-2 tracking-[-1%] font-extrabold text-[10px] xs:text-[8px] sm:text-[12px]  min-h-[25px]">
              {ad?.title}
            </h3>
          </Link>
          <h3 className="font-figtree text-[#2f3b45] tracking-[-1%] font-extrabold text-[10px] w-full whitespace-nowrap lg:whitespace-normal line-clamp-2 overflow-hidden text-ellipsis">
            {ad?.label}
          </h3>
          <div className="mt-1 mb-1 text-[7px] text-theme bg-[#F2F4F8] max-w-[100px] py-0.5 px-2 text-center rounded overflow-hidden text-ellipsis whitespace-nowrap">
            {ad?.advertisement_tag?.map((tag: any) => tag.name).join(", ")}
          </div>
          <div className="flex flex-col gap-[5px] mt-1">
            <div className="flex items-center gap-[5px]">
              <span className="w-[10px] h-[10px] flex items-center justify-center">
                <svg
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
              <p className="text-[8px] xl:text-[7px] text-[#6F6D6D] line-clamp-1 overflow-hidden text-ellipsis">
                {ad?.city?.name ?? "Unknown City"},
                {ad?.state?.name ?? "Unknown State"},
                {ad?.country?.name ?? "Unknown Country"}
              </p>
            </div>
            <div className="flex items-center gap-[5px]">
              <span className="w-[10px] h-[10px] flex items-center justify-center">
                <svg
                  width="23"
                  height="23"
                  viewBox="0 0 23 23"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.3349 1.36023C5.62917 1.36023 1 5.98939 1 11.6951C1 17.4008 5.62917 22.03 11.3349 22.03C17.0406 22.03 21.6698 17.4008 21.6698 11.6951C21.6698 5.98939 17.0406 1.36023 11.3349 1.36023Z"
                    stroke="#FF8267"
                    strokeWidth="1.72248"
                    strokeMiterlimit="10"
                  />
                  <path
                    d="M11.335 4.80505V12.5562H16.5024"
                    stroke="#FF8267"
                    strokeWidth="1.72248"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <p className="text-[8px] xl:text-[7px] text-[#6F6D6D]">
                {moment(ad?.createdAt).fromNow()}
              </p>
            </div>
          </div>
          <h4 className="mt-2.5 font-medium text-[9px] xl:text-[8px] text-theme-orange ">
            {ad.pricing == "range"
              ? `$ ${ad.minPrice} - $ ${ad.maxPrice}`
              : `$  ${ad.price}`}{" "}
            {ad?.price_type === 1 ? "(Fixed)" : "(Percentage)"}
          </h4>
        </div>
      </div>
    </div>
  );
};
export default FeatureAds;
