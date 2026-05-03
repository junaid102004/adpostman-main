import React, { useEffect, useState } from "react";
import SwiperCore from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import OrangeButton from "@/components/common/OrangeButton";
import GreyButton from "@/components/common/GreyButton";
import {
  ArrowLeftButton,
  ArrowRightButton,
} from "@/components/common/ArrowLeftButton";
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
import BusinessCard from "./BusinessCard";
import { Ad, Business } from "@/interfaces/common.interface";
import AxiosHelper from "@/helper/AxiosHelper";
import moment from "moment";
import FeaturedAdsCardSlider from "./FeaturedAdsCardSlider";
import useFetchApiData from "@/hooks/useFetchApiData";
import { useAppSelector } from "@/lib/hooks";

SwiperCore.use([Navigation, Pagination]);
interface businessTabProps {
  category_url?: string;
  location_url?: string;
}
const BusinessTab: React.FC<businessTabProps>  = ({category_url,location_url}) => {
    const [loadingMore, setLoadingMore] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [business, setBusiness] = useState<any[]>([]); // Initialize as an empty array
    const { user, isLogin } = useAppSelector((store) => store?.user);
  
  const pagesize=10;
  const [featureBusinesses, setFeatureBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const {
    data: FeaturedBusinessData,
    loading: FeaturedBusinessLoading,
    error: FeaturedBusinessError,
  } = useFetchApiData<any>({
    url: `business-datatable?query&limit=${pagesize}`,
    params: { userId: user?._id }, // Correct way to pass params
  });
  
  let apiUrl = "";
  if (category_url) {
    apiUrl = category_url;
  } else if (location_url) {
    apiUrl = location_url;
  } else {
    // Optional: A default URL if neither exists.
    apiUrl = `business-datatable`;
  }

  // Append query parameters.
  const fullUrl = `${apiUrl}?limit=${pagesize}&pageNo=${currentPage}`;

  const { data: businessData, loading: businessLoading, error: businessError } = useFetchApiData<any>({
    url: fullUrl,
    params: { userId: user?._id },
  });
  console.log("businessData", businessData);

  // useEffect(() => {
  //   if (businessData?.record) {
  //     if (currentPage === 1) {
  //       // Initialize ads only on the first page
  //       // console.log("ads", AdsData.totalPages);
  //       setBusiness(businessData.record);
  //     } else {
  //       // Append new data for subsequent pages
  //       setBusiness((prevBusiness) => [...prevBusiness]);
  //     }
  //   }
  // }, [businessData, currentPage]); // Ensure that AdsData and currentPage are dependencies

  const loadMorebusiness = async () => {
    if (!loadingMore && businessData.totalPages > currentPage) {
      setLoadingMore(true);

      // Fetch data for the next page (assuming this is part of blogData)
      // const nextPageData = blogData.record.slice(currentPage * pageSize, (currentPage + 1) * pageSize);
      console.log("blogData", businessData.record);
      // console.log("next page data", nextPageData);

      // Append new data while keeping the old data
      setBusiness((prevBusiness) => {
        console.log("Previous blogs:", prevBusiness); // Log previous blogs before updating
        return [...prevBusiness]; // Return the updated blogs (in this case, no change is made)
      });

      // Increment current page
      setCurrentPage((prevPage) => prevPage + 1);
      setLoadingMore(false); // Turn off loading state
    }
  };
  
  useEffect(() => {
    if (businessData && businessData.record) {
      if (currentPage === 1) {
        // Initialize blogs only on the first page
        setBusiness(businessData.record.slice(0, pagesize));
      } else {
        // Append new data for subsequent pages
        setBusiness((prevBusiness) => [...prevBusiness, ...businessData.record]);
      }
    }
  }, [businessData]);
  useEffect(() => {
    console.log("currentPage", currentPage);
  }, [currentPage]);

  // const loadMorebusiness = async () => {
  //   if (!loadingMore && businessData?.totalPages > currentPage) {
  //     console.log("totalPages", businessData?.totalPages);
  //     setLoadingMore(true);

     
  //     setBusiness((prevBusiness) => [
  //       ...prevBusiness,
  //       ...(businessData?.record || []), 
  //     ]);

      
  //     setCurrentPage((prevPage) => prevPage + 1);

  //     setLoadingMore(false); 
  //   }
  // };
  useEffect(() => {
    console.log("business", business);
  })
  return (
    <>
      <div className="mb-12 section-gap">
        <div className="text-start text-[30px] font-figtree font-extrabold  text-theme mb-2">
          Featured Business
        </div>
        <div className=" relative">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={15}
            navigation={{
              prevEl: ".custom-prev",
              nextEl: ".custom-next",
            }}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              // When the viewport is >= 640px (e.g., small devices like phones)
              640: {
                slidesPerView: 1,
              },
              // When the viewport is >= 768px (e.g., tablets)
              768: {
                slidesPerView: 2,
              },
              // When the viewport is >= 1024px (e.g., desktop and larger devices)
              1024: {
                slidesPerView: 3,
              },
            }}
          >
            {FeaturedBusinessLoading ? (
              <div className="text-center py-10">
                Loading featured businesses...
              </div>
            ) : businessError  ? (
              <div className="text-center text-red-500 py-10">
                Error: {businessError }
              </div>
            ) : (
              FeaturedBusinessData?.record?.map(
                (business: any, index: number) => (
                  <SwiperSlide
                    key={index}
                    className="relative rounded-xl overflow-hidden"
                  >
                    <BusinessCard
                      business={business}
                      border={"border-2 border-[#4D61CC]"}
                      nameFontSize={"text-[30px]"}
                      locationIconColor={"#4D61CC"}
                      imgMargin={"my-5"}
                    />
                    <div className="absolute top-0 left-0">
                      <div className="grid grid-cols-4 items-center justify-end text-white text-[14px] w-[100px] overflow-hidden">
                        <div className="col-span-3 h-[30px] bg-[#9D66F6] flex items-center justify-center">
                          <span>Featured</span>
                        </div>
                        <div className="col-span-1 flex justify-end bg-transparent">
                          <div className="w-0 h-0 border-b-[15px] border-b-[#9D66F6] border-t-[15px] border-t-[#9D66F6] border-r-[25px] border-r-transparent"></div>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                )
              )
            )}
          </Swiper>
          <div className="custom-prev absolute right-0 2xl:right-auto 2xl:left-0 top-0 translate-y-[-150%] 2xl:translate-y-0 2xl:top-1/2 z-10 translate-x-[-110%] cxs:translate-x-[-130%] 2xl:translate-x-[-110%] px-2">
            <ArrowLeftButton />
          </div>
          <div className="custom-next absolute right-0 top-0 translate-y-[-150%] 2xl:translate-y-0 2xl:top-1/2 z-10 2xl:translate-x-[110%] px-2">
            <ArrowRightButton />
          </div>
        </div>
      </div>

      <div className="mb-12">
        <div className="flex flex-row justify-between items-center">
          <h4 className="text-start text-[30px] font-figtree font-extrabold  text-theme mb-6">
            All Business
          </h4>
          <p className="text-end text-[14px] text-[#6E6D6D] font-lexend">
            Showing {business ?.length} {" "}business
          </p>
        </div>
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-0.5 gap-y-5">
          {businessLoading ? (
            <div>loading...</div>
          )  : businessError ? (
            <div className="text-center text-red-500 py-10">Error: {businessError}</div>
          ) : business?.length === 0 ? ( // <-- Added this condition
            <div className="text-center  text-red-500 py-10">No Business available</div>
          ) : (
            business?.map(
              (business: any, index: number) => (
                <div
                  key={index}
                  className="md:col-span-1 sm:col-span-2 col-span-4 p-1"
                >
                  <BusinessCard
                    business={business}
                    border="border-0 border-transparent"
                    rounded="rounded-md"
                    imgPadding="py-5"
                  />
                </div>
              )
            )
          )}
        </div>

        {businessData?.totalPages > currentPage && (
          <div className="text-center mt-5 mb-20">
            <div className="text-center mb-12">
              <GreyButton text="Load More Ads" onClick={loadMorebusiness} />
            </div>
          </div>
        )}
      </div>

      {/* Featured Ads */}
      <FeaturedAdsCardSlider />
    </>
  );
};

export default BusinessTab;
