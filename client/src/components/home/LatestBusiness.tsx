"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import { useRouter } from "next/navigation";
import SubHeading from "./SubHeading";
import AxiosHelper from "@/helper/AxiosHelper";
import { Business, Location } from "@/interfaces/common.interface";
import Skeleton from "react-loading-skeleton";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { pageAPI } from "@/constant/common";
import useFetchApiData from "@/hooks/useFetchApiData";

const LatestBusiness = () => {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [locations, setLocations] = useState<Location[]>([]);
  const [categoryId, setCategoryId] = useState<any>("");

  const [tabs, setTabs] = useState(0);

  const {
    data: businessData,
    loading: businessLoading,
    error: businessError,
  } = useFetchApiData<any>({
    url: `business-datatable/${categoryId}`,
    params: {
      orderBy: "createdAt",
      orderDirection: "-1", // Fetch the latest records
      limit: 9,
      pageNo: 1,
    },
  });
// console.log("businessdatsa",businessData);
  const {
    data: categoryData,
    loading: categoryLoading,
    error: categoryError,
  } = useFetchApiData<any>({ url: "category" });
  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const { data } = await AxiosHelper.getData(
  //         `businesses?location_id=${tabs}`
  //       );
  //       setBusinesses([data?.data]);
  //       setLoading(false);
  //     } catch (error) {
  //       console.error("Error fetching featured advertisements:", error);
  //     }
  //   };

  //   fetchData();
  // }, [tabs]);

  // useEffect(() => {
  //   const fetchCategories = async () => {
  //     try {
  //       const { data } = await AxiosHelper.getData("popular-locations?type=1");
  //       setLocations([data?.data]);
  //     } catch (error) {
  //       console.error("Error fetching Location:", error);
  //     }
  //   };

  //   fetchCategories();
  // }, []);

  return (
    <div className="section-gap custom-container flex flex-col items-center justify-center px-2 xl:px-0">
      <div className="heading-gap-bottom flex flex-col items-center justify-center">
        <div className="mb-4">
          <SubHeading
            text={"How it works"}
            backgroundColor={"#f2f4f8"}
            textColor={"#93979a"}
          />
        </div>
        <h3 className="text-center text-4xl sm:text-5xl lg:text-[44.81px] font-figtree font-extrabold text-theme">
          Latest <span className="text-theme-orange">Business</span>
        </h3>
        <p className="subHeading-gap-top font-medium text-[20px] text-theme text-center">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry.
        </p>
      </div>

      <div className="w-full">
        <div className="w-full flex justify-between gap-4">
          <div className="flex flex-wrap sm:flex-nowrap gap-2 lg:gap-[18px] items-center scrollbar-thin overflow-x-auto whitespace-nowrap mr-5 sm:mr-0">
            <Swiper
              slidesPerView="auto"
              spaceBetween={18} // Customize the gap between slides
              freeMode={true}
              modules={[FreeMode]}
              className="mr-5 sm:mr-0"
            >
              {/* All Button */}
              <SwiperSlide className="!w-auto">
                <button
                  onClick={() => {
                    setTabs(0);
                    setCategoryId("");
                  }}
                  className={`${tabs === 0
                    ? "bg-theme text-theme-orange"
                    : "bg-[#f2f4f8] text-theme"
                    } min-w-[50px] md:min-w-[86px] text-xs md:text-sm lg:text-[20px] font-medium rounded-[7px] px-2 md:px-5 py-[8px]`}
                >
                  All
                </button>
              </SwiperSlide>

              {/* Category Buttons */}
              {categoryData &&
                categoryData?.map((tab: any, index: number) => (
                  <SwiperSlide key={index} className="!w-auto">
                    <button
                      onClick={() => {
                        setTabs(tab?.id);
                        setCategoryId(tab?._id);
                      }}
                      className={`${tabs === tab?.id
                        ? "bg-theme text-theme-orange"
                        : "bg-[#f2f4f8] text-theme"
                        } min-w-[150px] text-xs md:text-sm lg:text-[20px] font-medium rounded-[7px] px-2 md:px-5 py-[8px]`}
                    >
                      {tab?.name}
                    </button>
                  </SwiperSlide>
                ))}
            </Swiper>
          </div>

          <Link href="/business">
            <div className="w-[110px] cxs:w-[150px] h-[40px] md:h-[48.73px] flex items-center bg-[#ff8267] rounded-[7.50px] ">
              <span className="flex items-center ml-2 cxs:ml-5 text-center rounded-[4.78px]  w-full h-full text-[12px] cxs:text-[14.45px] capitalize text-theme overflow-hidden font-medium relative">
                View all
                <div className="flex items-center justify-center  bg-[#fc8f78] w-[45px] h-[60px] absolute -right-[4px] -top-2 md:-top-[5px] rotate-[375deg] text-[11.50px]">
                  <b className="relative right-0.5 -rotate-12">
                    <svg
                      width="12"
                      height="10"
                      viewBox="0 0 12 10"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.64603 9.85337C6.59954 9.80693 6.56267 9.75179 6.53751 9.6911C6.51234 9.6304 6.49939 9.56534 6.49939 9.49964C6.49939 9.43394 6.51234 9.36888 6.53751 9.30818C6.56267 9.24749 6.59954 9.19235 6.64603 9.14591L10.2928 5.49991L0.499984 5.49991C0.367379 5.49991 0.240206 5.44723 0.146441 5.35347C0.052676 5.25971 -2.24351e-07 5.13254 -2.18554e-07 4.99994C-2.12758e-07 4.86734 0.052676 4.74017 0.146441 4.64641C0.240207 4.55265 0.367379 4.49998 0.499984 4.49998L10.2928 4.49998L6.64603 0.85397C6.55221 0.760156 6.49951 0.632917 6.49951 0.500244C6.49951 0.367571 6.55221 0.240332 6.64603 0.146518C6.73985 0.0527039 6.86709 -2.23378e-07 6.99977 -2.18567e-07C7.13245 -2.13756e-07 7.25969 0.0527039 7.35351 0.146518L11.8534 4.64622C11.8998 4.69265 11.9367 4.74779 11.9619 4.80849C11.987 4.86918 12 4.93424 12 4.99994C12 5.06565 11.987 5.1307 11.9619 5.1914C11.9367 5.25209 11.8998 5.30724 11.8534 5.35367L7.35351 9.85337C7.30707 9.89985 7.25193 9.93673 7.19123 9.96189C7.13054 9.98705 7.06548 10 6.99977 10C6.93406 10 6.869 9.98705 6.80831 9.96189C6.74761 9.93673 6.69247 9.89985 6.64603 9.85337Z"
                        fill="#3A4E5F"
                      />
                    </svg>
                  </b>
                </div>
              </span>
            </div>
          </Link>
        </div>

        <div className="w-full grid grid-cols-2 sm:grid-cols-3 grid-flow-row gap-x-[15px] gap-y-[19px] mt-14 mb-16">
          {businessLoading ? (
            <>
              <LoadingPlaceholder />
              <LoadingPlaceholder />
              <LoadingPlaceholder />
              <LoadingPlaceholder />
              <LoadingPlaceholder />
              <LoadingPlaceholder />
            </>
          ) : businessError ? (
            <div
              className="text-center my-10 text-gray-400"
              aria-live="assertive"
              role="alert"
            >
              {businessError}
            </div>
          ) : businessData?.record?.length > 0 ? (
            businessData?.record?.map((business: any, index: number) => (
              <Card
    key={index}
    id={business?._id}
    image={business?.logo || "/images/default-logo.png"}  // Fallback if logo is missing
    heading={business?.business_name || "Business Name"}  // Fallback if name is missing
    subHeading={business?.category_id?.name || "No Category"}  // Extract name from category_id
    businessTag={business?.business_tag || "No Tag"}  // Fallback for business_tag
    location={`${business?.city?.name || "Location not specified"}${
      business?.state?.name ? `, ${business.state.name}` : ""
    }${business?.country?.name ? `, ${business.country.name}` : ""}`}
    
    shadow={""}
    rounded={""}
    responsive={true}
  />
      
            ))
          ) : (
            <div className="flex flex-col items-center justify-center mt-10 text-center col-span-4">
              <h2 className="text-2xl font-semibold text-theme">
                No ads available for this Location
              </h2>
              <p className="mt-2 text-sub-theme">
                Check back later or explore other Locations!
              </p>
            </div>
          )}
        </div>
      </div>
      <div className="">
        <Link href="/post-your-business" className="flex justify-center items-center w-full">
          <div className="w-full sm:w-[280px] h-[50.01px] flex items-center bg-theme rounded-[8.62px] ">
            <span className="flex items-center ml-3.5 text-center rounded-[8.62px]  w-full h-full text-[14.45px] text-theme-orange overflow-hidden font-medium relative">
              List your business free Now{" "}
              <div className="flex items-center pl-3.5 bg-[#4F6679] w-[55px] h-[65px] absolute -right-[3px] -top-[5px] rotate-[375deg] text-[24.12px]">
                <b className="font-medium -rotate-12">+</b>
              </div>
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
};

export const Card = ({
  image,
  heading,
  id,
  subHeading,
  location,
  businessTag,
  shadow = "",
  rounded = "",
  responsive = true,
}: {
  image: string;
  heading: string;
  subHeading: string;
  id?:string;
  location: string;
  businessTag: string;
  shadow: string;
  rounded: string;
  responsive: boolean;
}) => {
  return (
    <div
      className={`flex pt-2 pb-2 ${responsive ? "flex-col" : ""
        } cmd:flex-row gap-1 items-center px-[15px] ${rounded ? rounded : "rounded-[6px]"
        }  ${shadow ? shadow : "shadow-customCombined"} ${responsive ? "" : ""
        }`}
    >
      <div className="min-w-[100px] flex  justify-center items-center min-h-[100px] max-w-[100px] max-h-[100px]">
        <Link href={`/business/${id}`} className="w-full h-full">
          <img
            src={image}
            alt="img"
            className="rounded-t-[10px] w-full h-full py-0.5 object-contain"
          />
        </Link>
      </div>
      <div className={`flex flex-col items-start justify-center ${responsive ? "cmd:pl-4" : "pl-4"
        }  ${responsive ? "w-full" : ""} cmd:w-[calc(100%-100px)]`}
      >
        <Link
          href={`/business/${id}`}
          className={`${responsive ? "w-full" : ""} cmd:w-auto`}
        >
          <h4 className={`${responsive ? "w-full" : ""} cmd:w-auto ${responsive ? "text-center" : ""
            } cmd:text-left font-figtree  font-bold text-theme tracking-[-1%]  ${responsive
              ? "mt-5 text-sm xs:text-base md:text-[19px] lg:text-[21.36px] text-ellipsis overflow-hidden line-clamp-2"
              : "text-[21.36px] text-ellipsis overflow-hidden line-clamp-1"
            } cmd:mt-0`}
          >
            {heading}
          </h4>
        </Link>
        <div className={`${responsive
          ? "mx-auto text-[8px] xs:text-[10px] xl:text-[13.58px]"
          : "text-[10px] xl:text-[13.58px]"
          } cmd:mx-0 mt-[8px] font-medium text-theme bg-[#F2F4F8] px-2 py-0.5 text-center rounded-[5px] max-w-full  overflow-hidden text-ellipsis whitespace-nowrap`}
        >
          {subHeading}
        </div>
        <div
          className={`${responsive ? "w-full" : ""
            } cmd:w-full flex flex-col gap-[7px] mt-[12px] ml-1`}
        >
          <div className="flex items-center justify-center cmd:justify-start gap-[5px] ">
            <span className="min-w-[12px] min-h-[12px] flex items-center justify-center">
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
            <p
              className={`${responsive
                ? "text-[8px] md:text-[10px] lg:text-[12.11px]"
                : "text-[10px] md:text-[12.11px]"
                }  text-left  w-auto text-theme-blue font-medium whitespace-nowrap overflow-hidden text-ellipsis`}
            >
              {location}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LatestBusiness;

const LoadingPlaceholder = () => (
  <div className="flex flex-col cmd:flex-row items-center px-[15px] rounded-[6px] shadow-customCombined pb-1 cmd:pb-0">
    {/* Image Placeholder */}
    <div className="w-[100px]">
      <Skeleton height={100} width="100%" borderRadius="10px" />
    </div>

    {/* Content Placeholder */}
    <div className="flex flex-col items-start justify-center sm:pl-4 w-full cmd:w-auto">
      {/* Heading Placeholder */}
      <h4 className="w-full">
        <Skeleton height={20} width="80%" />
      </h4>

      {/* Subheading Placeholder */}
      <div className="mt-[6px]">
        <Skeleton height={16} width="60px" />
      </div>

      {/* Location Placeholder */}
      <div className="w-full cmd:w-auto flex flex-col gap-[7px] mt-[12px] ml-1">
        <div className="flex items-center gap-[5px]">
          {/* Circle for location icon */}
          <Skeleton circle={true} height={12} width={12} />

          {/* Location text placeholder */}
          <Skeleton height={12} width="80px" />
        </div>
      </div>
    </div>
  </div>
);
