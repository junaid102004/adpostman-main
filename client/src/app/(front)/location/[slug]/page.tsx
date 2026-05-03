"use client";

import React, { useEffect, useState } from "react";
import SwiperCore from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useParams } from "next/navigation";
import CommonBanner from "@/components/home/CommonBanner";
import GreyButton from "@/components/common/GreyButton";
import OrangeButton from "@/components/common/OrangeButton";
import useHover from "@/components/common/HoverEffect";
import AdsTab from "@/components/common/AdsTab";
import BusinessTab from "@/components/common/BusinessTab";
import {
  ArrowLeftButton,
  ArrowRightButton,
} from "@/components/common/ArrowLeftButton";
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
import CourseInfo from "@/components/common/CourseInfo";
import ClientFeedback from "@/components/common/ClientFeedback";
import { MaterialSymbolsVisibilityOutline } from "@/icons/MaterialSymbolsVisibilityOutline";
import {
  MaterialSymbolsFilterAltOutline,
  MaterialSymbolsGridViewOutlineRounded,
  IcBaselineTableRows,
  MdiArrowLeftThin,
  MdiArrowRightThin,
  MaterialSymbolsFavoriteOutline,
  MaterialSymbolsLocationOnOutline,
  MaterialSymbolsNestClockFarsightAnalogOutline,
} from "@/icons/MaterialSymbolsCalendarToday";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { RxDashboard } from "react-icons/rx";
// import useFetchApiData from "@/hooks/useFetchApiData";
import FeaturedBusinessCardSlider from "@/components/common/FeaturedBusinessCardSlider";
import Link from "next/link";
import { pageAPI } from "@/constant/common";
import useFetchApiData from "@/hooks/useFetchApiData";
import { useRouter } from "next/router";
import { useAppSelector } from "@/lib/hooks";
SwiperCore.use([Navigation, Pagination]);

const page = () => {
  const { user } = useAppSelector((store) => store?.user);
  const [locationTab, setLocationTab] = useState<string | undefined>();
  const [slug, setSlug] = useState<string | undefined>();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check if window is defined (to avoid issues during SSR or in environments without `window`)
    if (typeof window !== "undefined") {
      const pathname = window.location.pathname; // Get the current URL path
      const search = window.location.search; // Get the query string (e.g., ?/101)

      // console.log("pathname", pathname); // Log the pathname
      // console.log("search", search); // Log the search

      // Split the pathname by '/'
      const parts = pathname.split("/");

      // Assuming the structure is "/location/{locationTab}"
      if (parts.length >= 3) {
        setLocationTab(parts[2]); // Set locationTab (i.e., 'country' in your case)
      }

      // Correctly parse the search string for the slug value (e.g., ?/101)
      const match = search.match(/\?\/(\d+)/); // This will match numbers after ?/
      if (match && match[1]) {
        setSlug(match[1]); // Set slug value
      }

      console.log("slug", slug); // Log the slug value
    } else {
      // Set an error state to show on the UI
      setLocationTab(undefined);
      setSlug(undefined);
      setError(
        "Unable to access location data. Please reload or try again later."
      );
    }
  }, []); // Only run once when the component mounts

  const [tabs, setTabs] = useState("ads");
  const [hoveredIndex, setHoveredIndex] = useState(-1);

  const icons = [
    { component: <MaterialSymbolsFilterAltOutline />, color: "#3A4E5F" },
    { component: <RxDashboard className="text-3xl text-theme-orange" /> },
    {
      component: (
        <svg
          width="25"
          height="18"
          viewBox="0 0 25 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2.06348 1.79944H23.1416M2.06348 8.82548H23.1416M2.06348 15.8515H23.1416"
            stroke="#3A4E5F"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      ),
      color: "#3A4E5F",
    },
  ];

  const {
    data: FeaturedLocationData,
    loading: FeaturedLocationLoading,
    error: FeaturedLocationError,
  } = useFetchApiData<any>({ url: `locationDetail/${locationTab}/${slug}` });
  const apiUrl =
    locationTab === "state" && FeaturedLocationData?.country_id
      ? `state-list/${FeaturedLocationData.country_id}` // Fetch state list using country_id
      : locationTab === "city" && FeaturedLocationData?.state_id
      ? `city-list/${FeaturedLocationData.state_id}` // Fetch city list using state_id
      : "country-list"; // Default to fetching country list if tab is 'country'

  // console.log("API URL:", apiUrl); // Log the final API URL

  const {
    data: suggestedLocationData,
    loading: suggestedLocationLoading,
    error: suggestedLocationError,
  } = useFetchApiData<any>({
    url: apiUrl,
  });

  // console.log("suggestedLocationData //*/** /* Response:", suggestedLocationData);
  const {
    data: adsByLocationData,
    loading: adsByLocationLoading,
    error: adsByLocationError,
  } = useFetchApiData<any>({
    url: `advertisement-datatable/${FeaturedLocationData?.id}`,
    params: { userId: user?._id },
  });
  const adsUrl =
    FeaturedLocationData && FeaturedLocationData.id
      ? `advertisement-datatable/${FeaturedLocationData?.id}`
      : "";
  const {
    data: LocationData,
    loading: LocationLoading,
    error: LocationError,
  } = useFetchApiData<any>({ url: `locationDetail/${locationTab}/${slug}` });
  //  console.log("LocationData", LocationData);
  // console.log("API Response:", FeaturedLocationData);
  return (
    <div>
      {error ? (
        <div className="error-message">
          <p>{error}</p>
        </div>
      ) : (
        <>
          <CommonBanner pageAPI={null} type={2} apiData={[LocationData]} />

          <div className="custom-container mx-auto px-3 xl:px-0">
            <div className="section-gap">
              <div className="grid grid-cols-2 rounded-[20px] overflow-hidden shadow-lg">
                <div className="col-span-2">
                  <div className="flex justify-center w-100 h-[490px]">
                    <img
                      className="w-full object-cover object-right"
                      src={FeaturedLocationData?.image}
                      alt=""
                    />
                  </div>
                </div>
                <div className="px-6 py-5 col-span-2">
                  <h3 className="text-start text-[30px] font-figtree font-extrabold  text-theme mb-1">
                    About {FeaturedLocationData?.name}
                  </h3>
                  <p
                    className="text-start text-[16px] text-sub-theme mb-4"
                    dangerouslySetInnerHTML={{
                      __html: FeaturedLocationData?.description,
                    }}
                  />
                  {/* <p className="text-start text-[16px] text-sub-theme mb-4">
                For that first, you need to understand what eCommerce is and how
                to start your own eCommerce business from any location? is
                the in Jodhpur and helps people to start their own ecommerce
                platform.
              </p>
              <p className="text-start text-[16px] text-sub-theme mb-4">
                Ecommerce is the name niche that we prefer when we have products
                and want to sell them through an online platform which can be a
                Website or Mobile App. Buyers visit our eCommerce platform to
                purchase products according to their needs.
              </p> */}
                </div>
              </div>
            </div>

            <div className="section-gap">
              <div className="grid grid-cols-5 items-center gap-4">
                <div className="col-span-5 cmd:col-span-4">
                  <div className="grid grid-cols-2" role="group">
                    <button
                      onClick={() => setTabs("ads")}
                      type="button"
                      className={`px-2 sm:px-4 py-2.5 leading-tight text-base xs:text-[18px] sm:text-[20px] md:text-[22px] lg:text-[25px] xl:text-[28px] capitalize font-medium text-[#3A4E5F]   border border-gray-200 rounded-l-[10px] md:rounded-l-[15px]  ${
                        tabs == "ads"
                          ? "bg-theme text-white"
                          : "bg-[#EBF0FA] text-theme"
                      } `}
                    >
                      Ads From {FeaturedLocationData?.name}
                    </button>
                    <button
                      onClick={() => setTabs("business")}
                      type="button"
                      className={`px-2 sm:px-4 py-2.5 leading-tight text-base xs:text-[18px] sm:text-[20px] md:text-[22px] lg:text-[25px] xl:text-[28px] capitalize font-medium text-[#3A4E5F]   border border-gray-200 rounded-r-[10px] md:rounded-r-[15px]  ${
                        tabs == "business"
                          ? "bg-theme text-white"
                          : "bg-[#EBF0FA] text-theme"
                      } `}
                    >
                      Business From {FeaturedLocationData?.name}
                    </button>
                  </div>
                </div>
                <div className="col-span-3 cxs:col-span-2 cmd:col-span-1 flex flex-row justify-between gap-2 lg:gap-0 px-2">
                  {icons.map((icon, index) => (
                    <button
                      key={index}
                      className={`${
                        tabs == "spa1"
                          ? "bg-theme text-theme-orange"
                          : "bg-[#f2f4f8] text-theme"
                      }  w-[52px] h-[52px]  text-[20px] flex items-center justify-center font-medium rounded-[7px] `}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(-1)}
                    >
                      {React.cloneElement(icon.component, {
                        color: hoveredIndex === index ? "#FF6347" : icon.color,
                      })}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {tabs == "ads" &&
            FeaturedLocationData &&
            FeaturedLocationData.id ? (
              <AdsTab
                category_url={`advertisement-datatable/${FeaturedLocationData.id}`}
              />
            ) : null}

            {tabs == "ads" && <FeaturedBusinessCardSlider />}

            {tabs == "business" &&
            FeaturedLocationData &&
            FeaturedLocationData.id ? (
              <BusinessTab
                category_url={`business-datatable/${FeaturedLocationData.id}`}
              />
            ) : null}

            {/* Suggested Locations */}
            <div className="section-gap relative">
              <div className="mb-6 flex items-center flex-row justify-between relative">
                <div className="text-start text-[30px] font-figtree font-extrabold  text-theme">
                  Suggested Locations
                </div>
                <div className="flex gap-2 ">
                  <div className="custom-prev-suggested ">
                    <ArrowLeftButton />
                  </div>
                  <div className="custom-next-suggested ">
                    <ArrowRightButton />
                  </div>
                </div>
              </div>
              <div className="relative">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  slidesPerView={1}
                  spaceBetween={20}
                  navigation={{
                    prevEl: ".custom-prev-suggested",
                    nextEl: ".custom-next-suggested",
                  }}
                  loop={true}
                  autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                  }}
                  breakpoints={{
                    640: {
                      slidesPerView: 2, // Show 2 items per slide
                    },
                    768: {
                      slidesPerView: 3, // Show 2 items per slide
                    },
                    1024: {
                      slidesPerView: 4, // Show 3 items per slide
                    },
                  }}
                >
                  {suggestedLocationLoading ? (
                    <div className="text-center py-10">
                      Loading suggested locations...
                    </div>
                  ) : suggestedLocationError ? (
                    <div className="text-center text-red-500 py-10">
                      Error: {suggestedLocationError}
                    </div>
                  ) : Array.isArray(suggestedLocationData) ? (
                    suggestedLocationData?.map(
                      (category: any, index: number) => (
                        <SwiperSlide key={index}>
                          <div className="bg-white border h-[275px] w-[275px] rounded-[10px] overflow-hidden relative">
                            <div className="w-full h-full">
                              <img
                                className="w-full h-full object-cover"
                                src={category.image || "/images/default.png"}
                                alt={category.name || "Category"}
                              />
                            </div>
                            <div className="flex absolute bottom-0 left-0 z-1 justify-center items-center w-full h-[110px] bg-gradient-to-b from-gray-50/0 to-gray-950/100">
                              <p className="text-white font-figtree font-bold text-[24px]">
                                {category.name || "Category"}
                              </p>
                            </div>
                          </div>
                        </SwiperSlide>
                      )
                    )
                  ) : (
                    <>An error Occured Please Try Again Later</>
                  )}
                </Swiper>
              </div>
              <div className="text-center">
                <Link href="/location">
                  <GreyButton text="View All Locations" />
                </Link>
              </div>
            </div>

            <div className="section-gap">
              {/* Advertise Your Business */}
              <div className=" sm:px-5">
                <div className="bg-theme-light-blue flex flex-col sm:text-[20px] justify-center md:h-[250px] py-4  p-10 rounded-2xl sm:rounded-[29px] sm:h-[100px]  mx-4  xxs:h-[100px]">
                  <h3 className="text-center text-3xl  sm:text-[28px]   lg:text-[48px] leading-10 font-figtree font-extrabold  text-theme ">
                    Advertise Your{" "}
                    <span className="text-theme-orange">Business</span>
                  </h3>
                </div>
              </div>

              {/* Free Course & what our users say */}
              <>
                <CourseInfo />
                <ClientFeedback />
              </>

              {/*  */}
              <NewsLetterSubscribe />
              {/*  */}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default page;
