"use client";

import React, { useEffect, useRef, useState } from "react";
import { RxDashboard } from "react-icons/rx";
import CommonBanner from "@/components/home/CommonBanner";
import FilterSearching from "@/components/home/FilterSearching";
import CategoryList from "@/components/common/CategoryList";
import FeatureAdCard from "@/components/common/FeatureAdCard";
import { RivetIconsMagnifyingGlass } from "@/icons/RivetIconsMagnifyingGlass";
import TagsListButton from "@/components/common/TagsListButton";
import GreyButton from "@/components/common/GreyButton";
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
import OrangeButton from "@/components/common/OrangeButton";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import AxiosHelper from "@/helper/AxiosHelper";
import { Ad, Business } from "@/interfaces/common.interface";
import LoadingPlaceholder from "@/components/common/LoadingPlaceholder";
import { chunkData } from "@/helper/StringHelper";
import Skeleton from "react-loading-skeleton";
import CustomSelect from "@/components/inputFields/CustomSelect";
// import { Card } from "@/components/home/LatestBusiness";
import { pageAPI } from "@/constant/common";
import useFetchApiData from "@/hooks/useFetchApiData";
import FeaturedBusinessCardSlider from "@/components/common/FeaturedBusinessCardSlider";
import { useParams } from "next/navigation";
import { useAppSelector } from "@/lib/hooks";

interface SubSubCategory {
  name: string;
}

interface SubCategory {
  name: string;
  subSubcategories?: SubSubCategory[];
}

interface Category {
  name: string;
  subcategories?: SubCategory[];
}

interface SubLocation {
  name: string;
  subSubLocations?: SubSubCategory[];
}

interface Location {
  name: string;
  subLocations?: SubLocation[];
}

// Example categories with conditional subcategories and sub-subcategories

const page = () => {
  const pageSize = 10;
  const { user } = useAppSelector((store) => store?.user);

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [inputValue, setInputValue] = useState<string>("");
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);
  const [isKeyword, setIsKeyword] = useState<string>("");
  const [isCategory, setIsCategory] = useState<number | null>(null);
  const [isLocation, setIsLocation] = useState<number | null>(null);
  const [featureBusinesses, setFeatureBusinesses] = useState<Business[]>([]);
  const [countryCheckFilter, setCountryCheckFilter] = useState();
  const [stateCheckFilter, setStateCheckFilter] = useState();
  const [cityCheckFilter, setCityCheckFilter] = useState();
  const [categoryCheckFilter, setCategoryCheckFilter] = useState();
  const [loadingMore, setLoadingMore] = useState(false); // Track loading state for "Load More"
  // const [error, setError] = useState<string | null>(null); // Error state
  const [currentPage, setCurrentPage] = useState(1);
  const [allAds, setAllAds] = useState<any>([]);
  // const {slug} = useParams()
  const [loading2, setLoading2] = useState(true);

  const {
    data: adsData,
    loading: adsLoading,
    error: adsError,
  } = useFetchApiData<any>({
    url: `advertisement-datatable?limit=${pageSize}&pageNo=${currentPage}`,
    params: {
      orderBy: "createdAt",
      orderDirection: "-1",
      userId: user?._id,
      category_id: categoryCheckFilter,
      country_id: countryCheckFilter,
      state_id: stateCheckFilter,
      city_id: cityCheckFilter,
    },
  });
  const loadMoreAds = async () => {
    if (!loadingMore && adsData.totalPages > currentPage) {
      setLoadingMore(true);

      // Fetch data for the next page (assuming this is part of blogData)
      // const nextPageData = blogData.record.slice(currentPage * pageSize, (currentPage + 1) * pageSize);

      // Append new data while keeping the old data
      setAllAds((prevAds: any) => {
        return [...prevAds]; // Return the updated blogs (in this case, no change is made)
      });

      // Increment current page
      setCurrentPage((prevPage) => prevPage + 1);
      setLoadingMore(false); // Turn off loading state
    }
  };

  useEffect(() => {
    if (adsData && adsData.record) {
      if (currentPage === 1) {
        setAllAds(adsData.record.slice(0, pageSize));
      } else {
        setAllAds((prevAds: any) => [...prevAds, ...adsData.record]);
      }
    }
  }, [adsData]);

  const handleSearch = async () => {
    try {
      const { data } = await AxiosHelper.getData(
        `/ads?keyword=${isKeyword}&category=${isCategory}&location=${isLocation}`
      );
      setAds(data?.data);
    } catch (error) {
      console.error("Error details:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyword = (keyword: string) => setIsKeyword(keyword);
  const handleCategory = (category: number | null) => setIsCategory(category);
  const handleLocation = (location: number | null) => setIsLocation(location);

  useEffect(() => {
    handleSearch();
  }, []);

  useEffect(() => {
    const fetchData2 = async () => {
      try {
        const { data } = await AxiosHelper.getData("businesses/featured");
        setFeatureBusinesses(data?.data);
      } catch (error) {
        console.error("Error fetching featured advertisements:", error);
      } finally {
        setLoading2(false);
      }
    };

    fetchData2();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };
  const {
    data: allAdsData,
    error: allAdsDataError,
    loading: allAdsDataLoading,
  } = useFetchApiData<any>({
    url: `advertisement-datatable`,
    params: { userId: user?._id },
  });

  return (
    <div>
      <CommonBanner pageAPI={pageAPI?.ads1} />

      <section>
        <FilterSearching
          onSearch={handleSearch}
          handleKeyword={handleKeyword}
          handleCategory={handleCategory}
          handleLocation={handleLocation}
        />
      </section>

      <div className="section-gap custom-container mx-auto px-4 xl:px-0">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 pb-3 mb-3 border-b border-b-[#ECECEC]">
          <div className="text-theme font-extrabold font-figtree text-[20px] md:text-[28px]">
            Showing 50,000 Results
          </div>
          <div className="flex items-center justify-start sm:justify-end gap-2 sm:gap-0 w-full sm:w-[400px]">
            <span className="text-[15px] md:text-[16px] font-semibold text-theme whitespace-nowrap">
              Sort By :{" "}
            </span>
            <div className="w-[150px] md:w-[170px]">
              <CustomSelect
                options={[
                  {
                    label: "Most Relevant",
                    value: "Most Relevant",
                  },
                  {
                    label: "Newest First",
                    value: "Newest First",
                  },
                ]}
                arrowRight={"right-1.5 sm:right-0"}
                parentClass="sm:ml-3 bg-[#f0f1f5] pl-1.5 sm:pl-3 py-1.5 text-theme rounded-md text-sm md:text-base"
                placeholder="Most Relevant"
              />
            </div>
            <div className="w-[37px] h-[37px] rounded-md bg-[#F2F4F8] xs:ml-5 flex justify-center items-center">
              <RxDashboard className="text-2xl text-theme-orange" />
            </div>
            <div className="w-[37px] h-[37px] rounded-md bg-[#F2F4F8] p-1 xs:ml-2 flex justify-center items-center">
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
            </div>
          </div>
        </div>
        <div className="flex justify-between flex-wrap items-center mb-4">
          <div className="hidden md:block text-theme bg-[#F2F4F8] max-w-[250px] cmd:max-w-[300px] lg:max-w-[330px] w-full font-lexend rounded-lg text-center p-1.5 font-medium text-[19px]">
            Ad Filters
          </div>
          <div className="w-full md:w-auto font-lexend flex justify-between md:justify-normal gap-x-0.5 xs:gap-x-2.5">
            <div className="text-[15px] cxs:text-[17px] font-semibold bg-[#F2F4F8] rounded-md text-sub-theme py-1.5 px-3 xs:px-5 mr-4">
              <span className="font-medium text-theme">Category : </span> All
            </div>
            <div className="text-[15px] cxs:text-[17px] font-semibold bg-[#F2F4F8] rounded-md text-sub-theme py-1.5 px-3 xs:px-5">
              <span className="font-medium text-theme">Location : </span> All
            </div>
          </div>
        </div>
        <div className="flex flex-col-reverse md:flex-row w-full gap-5 cmd:gap-8 mt-8">
          <div className="max-w-full md:max-w-[250px] cmd:max-w-[300px] lg:max-w-[330px] w-full gap-4 md:gap-0 flex flex-col sm:flex-row md:block">
            <div>
              <CategoryList
                headingCatgories="Categories"
                headingLocation="Location"
                setCountryCheckFilter={setCountryCheckFilter}
                setStateCheckFilter={setStateCheckFilter}
                setCityCheckFilter={setCityCheckFilter}
                setCategoryCheckFilter={setCategoryCheckFilter}
              />
            </div>

            {/* Section */}
            <div className="bg-theme-light-blue px-5 py-8 rounded-[12px] mt-6 sm:mt-10 md:mt-12 w-full sm:w-1/2 md:w-auto">
              <div className="border border-theme border-solid px-4 py-2 text-theme text-center font-bold font-figtree text-[18px] rounded-lg mb-5">
                Ad Tags
              </div>
              <div className="relative  flex items-center bg-white font-figtree text-[18px] rounded-lg px-3 mb-10">
                <RivetIconsMagnifyingGlass />
                <input
                  type="text"
                  value={inputValue}
                  onChange={handleInputChange}
                  className="w-full py-2 px-4  text-gray-700 rounded-lg outline-none"
                  placeholder="Search Tags"
                />
              </div>
              {allAdsData?.record?.length > 0 &&
                allAdsData.record.map((ads: any, index: number) =>
                  ads.advertisement_tag?.length > 0 ? (
                    <TagsListButton key={index} tags={ads.advertisement_tag} />
                  ) : null
                )}
            </div>

            {/* End Section */}
            <div className="mt-6 sm:mt-10 md:mt-5 rounded-[12px] w-full sm:w-1/2 md:w-auto">
              <img
                src="/images/adPoster.png"
                alt="adPoster"
                className="w-full"
              />
            </div>
          </div>
          <div className="w-full">
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-2 xl:grid-cols-3 gap-x-3 ">
              {adsLoading ? (
                <>
                  {[...Array(9)].map((_, i) => (
                    <LoadingPlaceholder key={i} />
                  ))}
                </>
              ) : adsError ? (
                <div className="error-message">
                  Error loading ads. Please try again later.
                </div>
              ) : allAds?.length > 0 ? ( // Check `allAds.length` instead of `allAds.record.length`
                allAds.map(
                  (
                    ad: any,
                    index: any // Map over `allAds` directly
                  ) => (
                    <FeatureAdCard multipleAd={true} adsList={ad} key={index} />
                  )
                )
              ) : (
                <div className="no-ads-message">
                  No ads available at the moment.
                </div>
              )}
            </div>
            <div className="text-center mt-5">
              {adsData?.totalPages > currentPage && (
                <div className="text-center mt-5 mb-20">
                  <GreyButton
                    onClick={loadMoreAds}
                    text={loadingMore ? "Loading..." : "More Ads"}
                  />
                </div>
              )}
              {/* {adsData?.totalPages > currentPage && (
                  <div className="text-center mt-5 mb-20">
                    <GreyButton
                      onClick={loadMoreAds}
                      text={loadingMore ? "Loading..." : "More Ads"}
                    />
                  </div>
                )} */}
            </div>
            <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 mt-20">
              <div className="px-2 py-6 md:p-8 rounded-xl shadow-allside text-center">
                <h3 className="text-theme text-[20px] cxs:text-[24px] font-bold font-figtree">
                  Post Your Ads
                </h3>
                <button className="bg-theme text-theme-orange hover:bg-theme-orange hover:text-white py-2 px-8  rounded-lg mt-4 font-figtree">
                  Post Your Ads
                </button>
              </div>
              <div className="px-2 py-6 md:p-8 rounded-xl shadow-allside text-center">
                <h3 className="text-theme text-[20px] cxs:text-[24px] font-bold font-figtree">
                  List your business
                </h3>
                <button className="bg-theme text-theme-orange hover:bg-theme-orange hover:text-white py-2 px-8  rounded-lg mt-4 font-figtree">
                  Post Your Ads
                </button>
              </div>
            </div>
          </div>
        </div>

        <FeaturedBusinessCardSlider />
        {/* Feature Business Section End */}

        <NewsLetterSubscribe />
      </div>
    </div>
  );
};

export default page;
