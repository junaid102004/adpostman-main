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
import BusinessCard from "@/components/common/BusinessCard";
import AxiosHelper from "@/helper/AxiosHelper";
import { Ad, Business } from "@/interfaces/common.interface";
import Skeleton from "react-loading-skeleton";
import moment from "moment";
import LoadingPlaceholder from "@/components/common/LoadingPlaceholder";
import CustomSelect from "@/components/inputFields/CustomSelect";
import FeatureAds, { AdsCard } from "@/components/home/FeatureAdss";
import { pageAPI } from "@/constant/common";
import useFetchApiData from "@/hooks/useFetchApiData";
import FeatureBusiness from "@/components/home/FeatureBusiness";
import FeaturedAdsCardSlider from "@/components/common/FeaturedAdsCardSlider";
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

interface Location {
  name: string;
  subLocations?: SubLocation[];
}

interface SubLocation {
  name: string;
  subSubLocations?: SubSubCategory[];
}

const page = () => {
  const [loadingMore, setLoadingMore] = useState(false); // Track loading state for "Load More"
  // const [error, setError] = useState<string | null>(null); // Error state
  const [currentPage, setCurrentPage] = useState(1);
  // const [ads, setAds] = useState([]);
  const [inputValue, setInputValue] = useState<string>("");
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [isKeyword, setIsKeyword] = useState<string>("");
  const [isCategory, setIsCategory] = useState<number | null>(null);
  const [isLocation, setIsLocation] = useState<number | null>(null);
  const [business, setAllbusiness] = useState<any>([]);

  const [countryCheckFilter, setCountryCheckFilter] = useState();
  const [stateCheckFilter, setStateCheckFilter] = useState();
  const [cityCheckFilter, setCityCheckFilter] = useState();
  const [categoryCheckFilter, setCategoryCheckFilter] = useState();
  const pageSize = 12;
  const { user } = useAppSelector((store) => store?.user);

  const {
    data: businessData,
    loading: businessLoading,
    error: businessError,
  } = useFetchApiData<any>({
    url: `business-datatable?limit=${pageSize}&pageNo=${currentPage}`,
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
  const loadMorebusiness = async () => {
    if (!loadingMore && businessData.totalPages > currentPage) {
      setLoadingMore(true); 
      setAllbusiness((prev: any) => {
        return [...prev];
      });
    
      setCurrentPage((prevPage) => prevPage + 1);
      setLoadingMore(false);
    }
  };
  useEffect(() => {
    if (businessData && businessData.record) {
      if (currentPage === 1) {
        // Initialize blogs only on the first page
        setAllbusiness(businessData.record.slice(0, pageSize));
      } else {
        // Append new data for subsequent pages
        setAllbusiness((prevBusiness: any) => [
          ...prevBusiness,
          ...businessData.record,
        ]);
      }
    }
  }, [businessData]);
  const handleSearch = async () => {
    setLoading(true);
    try {
      const { data } = await AxiosHelper.getData(
        `/all-businesses?keyword=${isKeyword}&category=${isCategory}&location=${isLocation}`
      );
      setBusinesses(data?.data);
    } catch (error) {
      console.error("Error details:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyword = (keyword: string) => setIsKeyword(keyword);
  const handleCategory = (category: number | null) => setIsCategory(category);
  const handleLocation = (location: number | null) => setIsLocation(location);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <div>
      <CommonBanner pageAPI={pageAPI?.business2} />
      <section>
        <FilterSearching
          onSearch={handleSearch}
          handleKeyword={handleKeyword}
          handleCategory={handleCategory}
          handleLocation={handleLocation}
        />
      </section>

      <div className="section-gap custom-container mx-auto pl-3 xl:pl-0 pr-3 md:pr-0">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 pb-3 md:pr-3 xl:pr-0 cmb-3 border-b border-b-[#ECECEC]">
          <div className="text-theme font-extrabold font-figtree text-[20px] md:text-[28px]">
            Showing 20,000 Results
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
        <div className="flex flex-row-reverse justify-between flex-wrap items-center mt-3 mb-4 md:pr-3 xl:pr-0 ">
          <div className="hidden md:block text-theme bg-[#F2F4F8] max-w-[250px] cmd:max-w-[300px] lg:max-w-[330px] w-full font-lexend rounded-lg text-center p-1.5 font-medium text-[19px]">
            Business Filters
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
        <div className="flex flex-col md:flex-row w-full gap-5 cmd:gap-8 mt-8">
          <div className="w-full">
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-2 xl:grid-cols-3 gap-x-3 gap-y-9">
              {businessLoading
                ? [...Array(9)].map((_, i) => <LoadingPlaceholder key={i} />)
                : business.map((businessItem: any, index: number) => (
                    <BusinessCard
                      key={businessItem.id || index}
                      business={businessItem}
                      rounded="rounded"
                    />
                  ))}
            </div>

            <div className="mt-6 col-span-4 justify-center">
              {businessData?.totalPages > currentPage && (
                <div className="text-center mt-5 mb-20">
                  <GreyButton
                    onClick={loadMorebusiness}
                    text={loadingMore ? "Loading..." : "More Business"}
                  />
                </div>
              )}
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
            <div className="bg-theme-light-blue md:mr-3 xl:mr-0 px-5 py-8 rounded-[12px] mt-6 sm:mt-10 md:mt-12 w-full sm:w-1/2 md:w-auto">
              <div className="border border-theme border-solid px-4 py-2 text-theme text-center font-bold font-figtree text-[18px] rounded-lg mb-5">
                Business Tags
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
           
              {businessData?.record?.length > 0 &&
                businessData.record.map((business: any, index: number) =>
                  business.business_tag?.length > 0 ? (
                    <TagsListButton key={index} tags={business.business_tag} />
                  ) : null
                )}
            </div>

            {/* End Section */}
            <div className="mt-6 sm:mt-10 md:mt-5 sm:mr-3 xl:mr-0 rounded-[12px] w-full sm:w-1/2 md:w-auto">
              <img
                src="/images/adPoster.png"
                alt="adPoster"
                className="w-full"
              />
            </div>
          </div>
        </div>
        <FeaturedAdsCardSlider />
        <div className="md:pr-3 xl:pr-0">
          <NewsLetterSubscribe />
        </div>
      </div>
    </div>
  );
};

export default page;

// const Card = ({ ad, index }: { ad: Ad; index: any }) => {
//   return (
//     <div className="relative rounded-[7.88px] shadow-allside overflow-hidden flex flex-col lg:flex-row mx-auto  gap-3">
//       <div className="absolute top-2 left-0 px-1.5 py-[2px] rounded-[1.2px] bg-[#FF8267CC] text-[#fff] text-[8px] font-medium">
//         Featured
//       </div>
//       <img
//         src={ad?.image}
//         alt="feature ads"
//         className="rounded-none lg:rounded-l-[8px] max-h-[200px] lg:max-w-[50%] w-full"
//       />
//       <div className="flex flex-col justify-center items-start pb-2 lg:pt-4 lg:pb-4 pl-4 sm:pl-2 lg:pl-0.5 pr-1 xl:pr-4">
//         <h3 className="font-figtree text-[#2f3b45] tracking-[-1%]  font-extrabold text-[16px] ">
//           {ad?.label}
//         </h3>
//         <span className="my-2 text-nowrap text-[12px] text-theme bg-[#F2F4F8]  py-0.5 px-3 text-center rounded md:rounded-md">
//           {ad?.category_name}
//         </span>
//         <div className="flex flex-col gap-[5px] ">
//           <div className="flex items-center gap-[5px]">
//             <span className="w-[14px] h-[14px] flex items-center justify-center">
//               <svg
//                 viewBox="0 0 19 22"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   d="M2.77489 3.42302C4.55152 1.73395 6.96116 0.785034 9.47371 0.785034C11.9863 0.785034 14.3959 1.73395 16.1725 3.42302C17.9492 5.1121 18.9473 7.40298 18.9473 9.79169C18.9473 12.1804 17.9492 14.4713 16.1725 16.1604L14.8811 17.3747C13.9294 18.2622 12.6942 19.4042 11.1753 20.8006C10.7188 21.2202 10.1087 21.4548 9.47371 21.4548C8.83872 21.4548 8.22857 21.2202 7.77208 20.8006L3.97386 17.2878C3.49587 16.8424 3.09621 16.4665 2.77489 16.1604C1.89514 15.324 1.19729 14.3312 0.721172 13.2384C0.245055 12.1457 0 10.9745 0 9.79169C0 8.60891 0.245055 7.43771 0.721172 6.34497C1.19729 5.25223 1.89514 4.25935 2.77489 3.42302ZM15.0182 4.51946C14.2899 3.82717 13.4254 3.27803 12.4739 2.90339C11.5224 2.52875 10.5026 2.33595 9.47278 2.336C8.44293 2.33605 7.42317 2.52894 6.47173 2.90367C5.52029 3.2784 4.6558 3.82762 3.92762 4.51998C3.19944 5.21234 2.62183 6.03428 2.22777 6.93886C1.83371 7.84344 1.63092 8.81296 1.63097 9.79206C1.63102 10.7712 1.83391 11.7407 2.22807 12.6452C2.62222 13.5497 3.19992 14.3716 3.92817 15.0639L5.54711 16.5824C6.43782 17.4106 7.55774 18.445 8.90686 19.6855C9.05899 19.8252 9.26222 19.9033 9.47371 19.9033C9.6852 19.9033 9.88843 19.8252 10.0406 19.6855L13.7343 16.2721C14.2457 15.7956 14.6736 15.3928 15.0182 15.0639C16.4886 13.6659 17.3147 11.7698 17.3147 9.79273C17.3147 7.81566 16.4886 5.91956 15.0182 4.52153M9.47371 6.97197C9.90263 6.97197 10.3274 7.05229 10.7236 7.20834C11.1199 7.3644 11.48 7.59312 11.7832 7.88147C12.0865 8.16981 12.3271 8.51213 12.4913 8.88887C12.6554 9.26561 12.7399 9.6694 12.7399 10.0772C12.7399 10.485 12.6554 10.8887 12.4913 11.2655C12.3271 11.6422 12.0865 11.9845 11.7832 12.2729C11.48 12.5612 11.1199 12.79 10.7236 12.946C10.3274 13.1021 9.90263 13.1824 9.47371 13.1824C8.61793 13.1675 7.80248 12.8339 7.2028 12.2533C6.60312 11.6727 6.26714 10.8914 6.26714 10.0777C6.26714 9.26396 6.60312 8.48274 7.2028 7.90211C7.80248 7.32149 8.61793 6.98786 9.47371 6.97301M9.47371 8.52458C9.0403 8.52458 8.62464 8.68826 8.31817 8.97963C8.0117 9.27099 7.83953 9.66616 7.83953 10.0782C7.83953 10.4903 8.0117 10.8854 8.31817 11.1768C8.62464 11.4682 9.0403 11.6319 9.47371 11.6319C9.89968 11.6214 10.3045 11.4532 10.6019 11.1631C10.8993 10.8729 11.0657 10.4838 11.0657 10.0787C11.0657 9.67362 10.8993 9.28454 10.6019 8.99441C10.3045 8.70428 9.89968 8.53606 9.47371 8.52561"
//                   fill="#FF8267"
//                 />
//               </svg>
//             </span>
//             <p className="text-[10px]  text-[#6F6D6D]">
//               {ad?.city_name}, {ad?.state_name}, {ad?.country_name}
//             </p>
//           </div>
//           <div className="flex items-center gap-[5px]">
//             <span className="w-[14px] h-[14px] flex items-center justify-center">
//               <svg
//                 width="23"
//                 height="23"
//                 viewBox="0 0 23 23"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   d="M11.3349 1.36023C5.62917 1.36023 1 5.98939 1 11.6951C1 17.4008 5.62917 22.03 11.3349 22.03C17.0406 22.03 21.6698 17.4008 21.6698 11.6951C21.6698 5.98939 17.0406 1.36023 11.3349 1.36023Z"
//                   stroke="#FF8267"
//                   strokeWidth="1.72248"
//                   strokeMiterlimit="10"
//                 />
//                 <path
//                   d="M11.335 4.80505V12.5562H16.5024"
//                   stroke="#FF8267"
//                   strokeWidth="1.72248"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 />
//               </svg>
//             </span>
//             <p className="text-[12px]  text-[#6F6D6D]">
//               {moment(ad?.created_at).fromNow()}
//             </p>
//           </div>
//         </div>
//         <h4 className="mt-2.5 font-medium text-[12px] text-theme-orange ">
//           ${ad?.price} {ad?.price_type === 1 ? "(Fixed)" : "(Percentage)"}
//         </h4>
//       </div>
//     </div>
//   );
// };
