import React, { useCallback, useEffect, useRef, useState } from "react";
import SwiperCore from "swiper";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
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
import Skeleton from "react-loading-skeleton";
import AxiosHelper from "@/helper/AxiosHelper";
import { Business } from "@/interfaces/common.interface";
import { chunkData } from "@/helper/StringHelper";
import FeaturedBusinessCardSlider from "./FeaturedBusinessCardSlider";
import FeaturedAdsCardSlider from "./FeaturedAdsCardSlider";
import useFetchApiData from "@/hooks/useFetchApiData";
import { useAppSelector } from "@/lib/hooks";
import FeatureAdCard from "./FeatureAdCard";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

SwiperCore.use([Navigation, Pagination]);
const pagesize = 1;
interface AdsTabProps {
  category_url?: string;
  location_url?: string;
}

const AdsTab: React.FC<AdsTabProps> = ({ category_url, location_url }) => {
  const { user, isLogin } = useAppSelector((store) => store?.user);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [ads, setAds] = useState<any[]>([]);

  // Decide which URL to use. For example, give priority to category_url.
  let apiUrl = "";
  if (category_url) {
    apiUrl = category_url;
  } else if (location_url) {
    apiUrl = location_url;
  } else {
    // Optional: A default URL if neither exists.
    apiUrl = `advertisement-datatable`;
  }
  console.log("apiUrl", apiUrl);
  // Append query parameters.
  const fullUrl = `${apiUrl}?limit=${pagesize}&pageNo=${currentPage}`;

  const {
    data: AdsData,
    loading: AdsLoading,
    error: AdsError,
  } = useFetchApiData<any>({
    url: fullUrl,
    params: { userId: user?._id },
  });
  console.log("AdsData", AdsData);
  const {
    data: FeaturedAdsData,
    loading: FeaturedAdsLoading,
    error: FeaturedAdsError,
  } = useFetchApiData<any>({
    url: `advertisement-datatable?query&limit=10&orderBy&orderDirection&is_feature=1`,
    params: { userId: user?._id },
  });

  // useEffect(() => {
  //   console.log("Fetched Ads Data:", AdsData);
  // }, [AdsData]);

  // Wrap the logging function inside useCallback
  //   const logData = useCallback(() => {
  //     console.log("Featured Ads Data:", FeaturedAdsData);
  //   }, [FeaturedAdsData]);
  // useEffect(() => {
  //   logData();
  // })

  // useEffect(() => {
  //   if (AdsData?.record) {
  //     if (currentPage === 1) {
  //       // Initialize ads only on the first page
  //       // console.log("ads", AdsData.totalPages);
  //       setAds(AdsData.record);
  //     } else {
  //       // Append new data for subsequent pages
  //       setAds((prevAds) => [...prevAds]);
  //     }
  //   }
  // }, [AdsData, currentPage]); // Ensure that AdsData and currentPage are dependencies

  // useEffect(() => {
  //   console.log("currentPage", currentPage);
  // }, [currentPage]);

  // const loadMoreAds = async () => {
  //   if (!loadingMore && AdsData?.totalPages > currentPage) {
  //     console.log("totalPages", AdsData?.totalPages);
  //     setLoadingMore(true);

  //     // Increment the current page and append the new ads to the existing ones
  //     setAds((prevAds) => [
  //       ...prevAds,
  //       ...(AdsData?.record || []), // Append new ads
  //     ]);

  //     // Increment current page for the next fetch
  //     setCurrentPage((prevPage) => prevPage + 1);

  //     setLoadingMore(false); // Turn off loading state
  //   }
  // };

  const loadMoreAds = async () => {
    if (!loadingMore && AdsData.totalPages > currentPage) {
      setLoadingMore(true);

      // Fetch data for the next page (assuming this is part of blogData)
      // const nextPageData = blogData.record.slice(currentPage * pageSize, (currentPage + 1) * pageSize);
      console.log("blogData", AdsData.record);
      // console.log("next page data", nextPageData);

      // Append new data while keeping the old data
      setAds((prevAds) => {
        // console.log("Previous ads:", prevAds); // Log previous blogs before updating
        return [...prevAds]; // Return the updated blogs (in this case, no change is made)
      });

      // Increment current page
      setCurrentPage((prevPage) => prevPage + 1);
      setLoadingMore(false); // Turn off loading state
    }
  };

  useEffect(() => {
    if (AdsData && AdsData.record) {
      if (currentPage === 1) {
        // Initialize blogs only on the first page
        setAds(AdsData.record.slice(0, pagesize));
      } else {
        // Append new data for subsequent pages
        setAds((prevBusiness) => [...prevBusiness, ...AdsData.record]);
      }
    }
  }, [AdsData]);
  useEffect(() => {
    console.log("currentPage", currentPage);
  }, [currentPage]);

  return (
    <>
      <div className="section-gap mb-12">
        <div className="text-start text-[30px] font-figtree font-extrabold  text-theme mb-6">
          Featured Ads
        </div>
        <div className=" relative">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={25}
            slidesPerView={1}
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
              640: {
                slidesPerView: 2, // Show 2 items per slide
              },
              1024: {
                // For larger screens (tablet and above)
                slidesPerView: 3, // Show 3 items per slide
              },
            }}
          >
            {FeaturedAdsLoading ? (
              <div className="text-center py-10">
                Loading featured businesses...
              </div>
            ) : FeaturedAdsError ? (
              <div className="text-center text-red-500 py-10">
                Error: {FeaturedAdsError}
              </div>
            ) : (
              FeaturedAdsData?.record?.map((ad: any, index: number) => (
                <SwiperSlide key={index}>
                   <Card ads={ad}/>
                </SwiperSlide>
              ))
            )}
          </Swiper>
          <div className="custom-prev absolute right-0 2xl:right-auto 2xl:left-0 top-0 translate-y-[-150%] 2xl:translate-y-0 2xl:top-1/2 z-10 translate-x-[-110%] cxs:translate-x-[-130%] 2xl:translate-x-[-110%]">
            <ArrowLeftButton />
          </div>
          <div className="custom-next absolute right-0 top-0 translate-y-[-150%] 2xl:translate-y-0 2xl:top-1/2 z-10 2xl:translate-x-[110%]">
            <ArrowRightButton />
          </div>
        </div>
      </div>

      <div className="mb-12">
        <div className="flex flex-row justify-between items-center">
          <h4 className="text-start text-[30px] font-figtree font-extrabold  text-theme mb-2">
            All Ads
          </h4>
          <p className="text-end text-[14px] text-[#6E6D6D] font-lexend">
            Showing {ads?.length || 0} Ads
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 md:gap-x-4 gap-y-5">
          {AdsLoading ? (
            <div className="text-center py-10">Loading All businesses...</div>
          ) : AdsError ? (
            <div className="text-center text-red-500 py-10">
              Error: {AdsError}
            </div>
          ) : ads?.length === 0 ? ( // <-- Added this condition
            <div className="text-center  text-red-500 py-10">
              No ads available
            </div>
          ) : (
            ads?.map((ad: any, index: number) => (
              <FeatureAdCard multipleAd={true} adsList={ad} />
            ))
          )}
        </div>
        {AdsData?.totalPages > currentPage && (
          <div className="text-center mt-5 mb-20">
            <div className="text-center mb-12">
              <GreyButton text="Load More Ads" onClick={loadMoreAds} />
            </div>
          </div>
        )}
      </div>

      {/* Featured Business */}
    </>
  );
};
const IconButton: React.FC<{ icon: React.ReactNode; onClick?: any }> = ({
  icon,
  onClick,
}) => (
  <div
    onClick={onClick}
    className="group cursor-pointer w-[37.96px] h-[37.96px] rounded-full bg-[#F2F4F8] hover:bg-[#e6e8eb] flex justify-center items-center"
  >
    {icon}
  </div>
);
const Card = ({ ads }: { ads: any }) => {
  const [like, setLike] = useState<any>(ads?.isLiked);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { user, isLogin } = useAppSelector((store) => store?.user);

  const handalLike = async () => {
    setLoading(true);
    try {
      if (!isLogin) {
        toast.error("First Login");
        setLoading(false);
        return router.push("/login");
      }
      const { data } = await AxiosHelper.postData(
        `advertisementsocialAction/${ads?._id}`, { userId: user?._id }
        
      );
      if (data?.status) {
        setLoading(false);
        setLike(data?.data == 1 ? true : false);
      } else {
        setLoading(false);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLike(ads?.isLiked); // This will be updated if the `ads` object has the correct data
  }, [ads?.isLiked]);
return(
  <div className="bg-white border border-[#9D66F6] rounded-xl grid grid-cols-1 overflow-hidden relative">
  <div className="w-full h-[190px]">
    <img
      className="w-full h-full object-cover"
      src={ads.image || "/images/posts.png"} // Use ad.image or a default placeholder
      alt={ads.title || "Featured Ad"}
    />
  </div>
  <div className="p-2">
    <h4 className="font-bold mb-2 text-[18px] text-theme text-wrap overflow-hidden text-ellipsis max-h-[42px] leading-tight line-clamp-2">
      {ads.title || "Ad Title"} {/* Dynamic Title */}
    </h4>
  </div>
  <div className="flex items-center mb-1 px-2 gap-2">
    <div className="w-[24px] h-[24px]">
      <MaterialSymbolsLocationOnOutline color="#9D66F6" />
    </div>
    <p className="text-[13px] text-[#6E6D6D] font-lexend">
      {ads?.city?.name || "Location not specified"}
      {ads?.state?.name ? `, ${ads.state.name}` : ""}
      {ads?.country?.name ? `, ${ads.country.name}` : ""}
    </p>
  </div>
  <div className="flex items-center gap-2 mb-1 px-2">
    <div className="w-[24px] h-[24px]">
      <MaterialSymbolsNestClockFarsightAnalogOutline color="#9D66F6" />
    </div>
    <p className="text-[13px] text-[#6E6D6D] font-lexend">
      {ads.postedTime || "Time not specified"}{" "}
      {/* Dynamic Time */}
    </p>
  </div>
  <div className="flex flex-row items-center justify-between p-2">
    <div className="font-semibold text-[14px] text-[#6E6D6D] bg-[#F5F5F5] w-[95px] h-[27px] py-0.5 text-center rounded">
      {ads.category_id.name || "Category"}{" "}
      {/* Dynamic Category */}
    </div>
  </div>
  <div className="p-2 flex flex-row items-center justify-between">
    <p className="text-[14px] text-[#9D66F6] font-lexend font-semibold">
      {ads.price
        ? `$${ads.price} (${
            ads.price_type === 1
              ? "Fixed"
              : ads.price_type === 0
              ? "Percent"
              : "N/A"
          })`
        : "Price not specified"}
    </p>
  </div>
  <hr className="mx-4 border-[#ECECEC]" />
  <div className="p-2">
    <div className="flex items-center justify-between gap-2">
      <div className="flex gap-2">
        <div className="w-[40px] h-[40px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
          <IconButton
            onClick={handalLike}
            icon={
              loading ? (
                <div className="w-5 h-5 border-2 border-gray-300 border-t-[#f7414f] rounded-full animate-spin"></div>
              ) : (
                <svg
                  width="18"
                  height="16"
                  viewBox="0 0 18 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={`${
                    like
                      ? "fill-[#f7414f] stroke-[#f7414f]"
                      : "stroke-[#888F96]"
                  } scale-100 group-hover:scale-[1.2] duration-200 group-hover:fill-[#f7414f] group-hover:stroke-[#f7414f]`}
                >
                  <path
                    d="M15.7161 8.92474L10.522 14.1197C10.1777 14.464 9.71068 14.6574 9.22375 14.6574C8.73683 14.6574 8.26983 14.464 7.92547 14.1197L2.73142 8.92566C2.30206 8.50004 1.961 7.99381 1.72781 7.43603C1.49462 6.87824 1.37389 6.2799 1.37257 5.67533C1.37125 5.07077 1.48935 4.47189 1.72009 3.91309C1.95084 3.35429 2.28968 2.84657 2.71718 2.41908C3.14467 1.99159 3.65239 1.65274 4.21119 1.422C4.76999 1.19125 5.36886 1.07315 5.97343 1.07447C6.57799 1.0758 7.17634 1.19652 7.73412 1.42971C8.29191 1.6629 8.79814 2.00397 9.22375 2.43333C10.0883 1.59034 11.2501 1.12189 12.4575 1.12945C13.665 1.13702 14.8209 1.61999 15.6748 2.47375C16.5286 3.32751 17.0118 4.4833 17.0195 5.69076C17.0272 6.89822 16.559 8.06011 15.7161 8.92474Z"
                    strokeWidth="1.86782"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )
            }
          />
        </div>
        <div className="w-[40px] h-[40px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
          <MaterialSymbolsVisibilityOutline size={16} />
        </div>
      </div>
      <div className="text-[14px] text-[#6E6D6D] font-lexend">
        {ads.views || 0} views {/* Dynamic Views */}
      </div>
    </div>
  </div>
  {ads.isFeatured && ( // Conditional rendering for Featured badge
    <div className="absolute top-0 left-0">
      <div className="grid grid-cols-4 items-center justify-end text-white text-[14px] w-[100px] overflow-hidden">
        <div className="col-span-3 h-[30px] bg-[#9D66F6] flex items-center justify-center">
          <span>Featured</span>
        </div>
        <div className="table relative top-[1px] justify-start bg-transparent">
          <div className="w-0 h-0 border-b-[15px] border-b-[#9D66F6] border-t-[15px] border-t-[#9D66F6] border-r-[25px] border-r-transparent"></div>
        </div>
      </div>
    </div>
  )}
</div>
)
 
}
export default AdsTab;
