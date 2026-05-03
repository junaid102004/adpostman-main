"use client";

import React, { useEffect, useState } from "react";
import SwiperCore from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useParams } from "next/navigation";
import CommonBanner from "@/components/home/CommonBanner";
import GreyButton from "@/components/common/GreyButton";
import OrangeButton from "@/components/common/OrangeButton";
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
import BusinessTab from "@/components/common/BusinessTab";
import AdsTab from "@/components/common/AdsTab";
import { pageAPI } from "@/constant/common";
import FeaturedAdsCardSlider from "@/components/common/FeaturedAdsCardSlider";
import useFetchApiData from "@/hooks/useFetchApiData";
import FeaturedBusinessCardSlider from "@/components/common/FeaturedBusinessCardSlider";
import Link from "next/link";
import { useAppSelector } from "@/lib/hooks";
import { map } from "lodash";

SwiperCore.use([Navigation, Pagination]);

const page = () => {
  const { user } = useAppSelector((store) => store?.user);
  const [tabs, setTabs] = useState("ads");
  const [hoveredIndex, setHoveredIndex] = useState(-1);
  const [categoryTab, setCategoryTab] = useState<string | undefined>();
  const [error, setError] = useState<string | null>(null);
  const [slug, setSlug] = useState<string | undefined>();

  const icons = [
    { component: <MaterialSymbolsFilterAltOutline />, color: "#3A4E5F" },
    { component: <MaterialSymbolsGridViewOutlineRounded />, color: "#3A4E5F" },
    { component: <IcBaselineTableRows />, color: "#3A4E5F" },
  ];

  useEffect(() => {
    if (typeof window !== "undefined") {
      const pathname = window.location.pathname; // Get the current URL path
      const search = decodeURIComponent(window.location.search); // Decode the search string
      const parts = pathname.split("/");

      if (parts.length >= 3) {
        setCategoryTab(parts[2]); // Set categoryTab (i.e., 'true' in your case)
      }

      // Decode the search and capture the correct slug
      const match = search.match(/\/([a-zA-Z0-9]+)/); // Match alphanumeric slugs after the '/'
      if (match && match[1]) {
        setSlug(match[1]); // Set slug value
      }
    } else {
      setCategoryTab(undefined);
      setSlug(undefined);
      setError(
        "Unable to access Category data. Please reload or try again later."
      );
    }
  }, []);

  const {
    data: CategoryData,
    loading: CategoryDataLoading,
    error: CategoryDataError,
  } = useFetchApiData<any>({ url: `category/${slug}` });
  let apiUrl;
  if (!CategoryData || CategoryDataLoading || CategoryDataError) {
  } else {
    apiUrl = (() => {
      if (categoryTab === "true") {
        return `category_list_json/`;
      } else if (categoryTab == "false") {
        return `category_list_json?parent=${CategoryData.parent._id}`;
      }
    })();
  }
  const {
    data: suggestedCategoriesData,
    loading: suggestedCategoriesLoading,
    error: suggestedCategoriesError,
  } = useFetchApiData<any>({
    url: apiUrl,
  });
  const {
    data: adsByCategoryData,
    loading: adsByCategoryLoading,
    error: adsByCategoryError,
  } = useFetchApiData<any>({
    url: `advertisement-datatable/${CategoryData?._id}`,
    params: { userId: user?._id },
  });
  const adsUrl =
    CategoryData && CategoryData._id
      ? `advertisement-datatable/${CategoryData?._id}`
      : "";
  return (
    <div>
      <CommonBanner pageAPI={pageAPI?.health1} />

      <div className="custom-container mx-auto px-3 xl:px-0">
        {CategoryDataLoading ? (
          <div className="text-center py-10">
            Loading featured businesses...
          </div>
        ) : CategoryDataError ? (
          <div className="text-center text-red-500 py-10">
            Error: {CategoryDataError}
          </div>
        ) : (
          CategoryData?.map((cat: any) => (
            <div className="section-gap">
              <div className="grid grid-cols-2 rounded-[20px] overflow-hidden shadow-lg">
                <div className="col-span-2">
                  <div className="flex justify-center w-100 h-[490px]">
                    <img
                      className="w-full object-cover"
                      src={cat?.image}
                      alt=""
                    />
                  </div>
                </div>
                <div className="px-6 py-5 col-span-2">
                  <h3 className="text-start text-[30px] font-figtree font-extrabold  text-theme mb-1">
                    About Our {cat?.name}
                  </h3>
                  <p className="text-start text-[16px] text-sub-theme mb-4">
                    {cat?.description}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
        <div className="section-gap">
          <div className="grid grid-cols-5 items-center gap-4">
            {CategoryData?.map((cat: any, index: number) => (
              <div key={index} className="col-span-5 cmd:col-span-4">
                <div className="grid grid-cols-2" role="group">
                  <button
                    onClick={() => setTabs("ads")}
                    type="button"
                    className={`px-2 sm:px-4 py-2.5 leading-tight text-base xs:text-[18px] sm:text-[20px] md:text-[22px] lg:text-[25px] xl:text-[28px] capitalize font-medium text-[#3A4E5F] border border-gray-200 rounded-l-[10px] md:rounded-l-[15px] ${
                      tabs == "ads"
                        ? "bg-theme text-white"
                        : "bg-[#EBF0FA] text-theme"
                    }`}
                  >
                    Ads From {cat?.name}
                  </button>
                  <button
                    onClick={() => setTabs("business")}
                    type="button"
                    className={`px-2 sm:px-4 py-2.5 leading-tight text-base xs:text-[18px] sm:text-[20px] md:text-[22px] lg:text-[25px] xl:text-[28px] capitalize font-medium text-[#3A4E5F] border border-gray-200 rounded-r-[10px] md:rounded-r-[15px] ${
                      tabs == "business"
                        ? "bg-theme text-white"
                        : "bg-[#EBF0FA] text-theme"
                    }`}
                  >
                    Business From {cat?.name}
                  </button>
                </div>
              </div>
            ))}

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
        {/* {CategoryData?.map((cat: any, index: number) => (
     {tabs == "ads" && cat && cat._id ? (
          <AdsTab
            category_url={advertisement-datatable/${cat._id}}
          />
        ) : null}

        {tabs == "ads" && <FeaturedBusinessCardSlider />}

        {tabs == "business" && cat && cat._id ? (
          <BusinessTab
            category_url={business-datatable/${cat._id}}
          />
        ) : null}

        {tabs == "business" && <BusinessTab category_url={cat?._id} />}
))} */}
        {CategoryData?.map((cat: any, index: number) => (
          <React.Fragment key={index}>
            {tabs === "ads" && cat && cat._id && (
              <AdsTab category_url={`advertisement-datatable/${cat._id}`} />
            )}

            {tabs === "ads" && <FeaturedBusinessCardSlider />}

            {tabs === "business" && cat && cat._id && (
              <BusinessTab category_url={`business-datatable/${cat._id}`} />
            )}
          </React.Fragment>
        ))}

        <div className="mb-24 section-gap relative">
          <div className="mb-6 flex items-center flex-row justify-between relative">
            <div className="text-start text-[30px] font-figtree font-extrabold  text-theme">
              Suggested Categories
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
              spaceBetween={25}
              slidesPerView={4}
              navigation={{
                prevEl: ".custom-prev-suggested",
                nextEl: ".custom-next-suggested",
              }}
              loop={true}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
            >
              {suggestedCategoriesLoading ? (
                <div className="text-center py-10">
                  Loading featured businesses...
                </div>
              ) : suggestedCategoriesError ? (
                <div className="text-center text-red-500 py-10">
                  Error: {suggestedCategoriesError}
                </div>
              ) : Array.isArray(suggestedCategoriesData.record) ? (
                suggestedCategoriesData?.record?.map(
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
            <Link href="/catgeories">
              <GreyButton text="View All categories" />
            </Link>
          </div>
        </div>

        <div className="section-gap">
          {/* Advertise Your Business */}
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
          <div className="mb-12">
            <CourseInfo />
            <ClientFeedback />
          </div>

          {/*  */}
          <NewsLetterSubscribe />
          {/*  */}
        </div>
      </div>
    </div>
  );
};

export default page;
