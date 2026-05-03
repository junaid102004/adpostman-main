"use client";

import React, { useState, useEffect } from "react";
import CommonBanner from "@/components/home/CommonBanner";
import SubHeading from "@/components/home/SubHeading";
import SearchBox from "@/components/common/SearchBox";
import GreyButton from "@/components/common/GreyButton";
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
import CourseInfo from "@/components/common/CourseInfo";
import ClientFeedback from "@/components/common/ClientFeedback";

import {
  BiHouseDoor,
  MdiArrowRightThin,
  MdiArrowLeftThin,
} from "@/icons/MaterialSymbolsCalendarToday";
import AxiosHelper from "@/helper/AxiosHelper";
import { setTimeout } from "timers";
import useFetchApiData from "@/hooks/useFetchApiData";
import { pageAPI } from "@/constant/common";

interface SubSubCategory {
  id: number;
  name: string;
  image: string;
  description: string;
  ads_count: number;
  businesses_count: number;
}

// interface SubCategory {
//   id: number;
//   name: string;
//   image: string;
//   description: string;
//   ads_count: number;
//   businesses_count: number;
// }

// interface ParentCategoryProps {
//   id: number;
//   name: string;
//   image: string;
//   description: string;
//   ads_count: number;
//   businesses_count: number;
//   subcategory?: SubCategory[];
// }

const page = () => {

  const { data: bannerData, loading: bannerLoading, error: bannerError, isActive:cateActive } = useFetchApiData<any>({pageAPI:pageAPI?.categories2, type:'banner'});
  const [parentCategory, setParentCategory] = useState<any>([]);
  const [expandedCardIndex, setExpandedCardIndex] = useState<number | null>(
    null
  );
  const [expandedSubIndex, setExpandedSubIndex] = useState<number | null>(null);
  const [isRotated, setIsRotated] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [activeCardData, setActiveCardData] = useState<
    { activeIndex: number | null; subCards: SubSubCategory[] }[]
  >([]);

  const [page, setPage] = useState<number>(1);
  const [allLoaded, setAllLoaded] = useState<boolean>(false);

  const fetchData = async () => {
    try {
      const { data } = await AxiosHelper.getData(`catgoryTree`);
      if (data.data && data.data.length > 0) {
        setParentCategory(data.data);

        setActiveCardData(
          data.data.map((card: any) => ({
            activeIndex: card.children && card.children.length > 0 ? 0 : null,
            subCards: [],
          }))
        );
      }
      if (data.data?.length < 10) {
        setAllLoaded(true);
      }
    } catch (error) {
      console.error("Error fetching Categories:", error);
    }
  };

  const handleArrowClick = () => {
    setIsActive(!isActive);
  };

  const handleStateDropdown = async (mainIndex: number, subIndex: number) => {
    if (expandedCardIndex === mainIndex) {
      setExpandedSubIndex((prevSubIndex) =>
        prevSubIndex === subIndex ? null : subIndex
      );
    } else {
      setExpandedCardIndex(mainIndex);
      const mainCard = parentCategory[mainIndex];
      if (mainCard && mainCard.children && mainCard.children[subIndex]) {
        const selectedState = mainCard.children[subIndex];
        if (
          !activeCardData[mainIndex]?.subCards ||
          activeCardData[mainIndex]?.subCards.length === 0
        ) {
          setActiveCardData((prevData) => {
            const updatedData = [...prevData];
            updatedData[mainIndex] = {
              activeIndex: subIndex,
              subCards: selectedState.children || [],
            };
            return updatedData;
          });
        }
      }
      setExpandedSubIndex(subIndex);
    }
  };

  useEffect(() => {
    if (expandedCardIndex !== null && expandedSubIndex !== null) {
      const selectedSubCategory =
        parentCategory[expandedCardIndex]?.children?.[expandedSubIndex];

      if (selectedSubCategory) {
        setActiveCardData((prevData) => {
          const updatedData = [...prevData];
          updatedData[expandedCardIndex] = {
            activeIndex: expandedSubIndex,
            subCards: selectedSubCategory.children || [],
          };
          return updatedData;
        });
      }
    }
  }, [expandedCardIndex, expandedSubIndex]);

  const handleNextPage = () => {
    setPage((prevPage) => prevPage + 1);
  };
  const handleToggleDropdown = (mainIndex: number, subIndex: any) => {
    setExpandedCardIndex((prevIndex) =>
      prevIndex === mainIndex ? null : mainIndex
    );

    if (expandedCardIndex === mainIndex) {
      setExpandedSubIndex(null);
    } else {
      setExpandedSubIndex(subIndex);
    }

    setIsRotated((prevState) => !prevState);
  };

  const handleCardClick = async (mainIndex: number, subIndex: number) => {
    const selectedSubCategory = parentCategory[mainIndex]?.children?.[subIndex];

    if (selectedSubCategory) {
      setActiveCardData((prevData) => {
        const updatedData = [...prevData];
        updatedData[mainIndex] = {
          activeIndex: subIndex,
          subCards: selectedSubCategory.children || [],
        };
        return updatedData;
      });
    }
  };

  const fetchSubCategories = async () => {
    if (activeCardData.length > 0) {
      const fetchPromises = activeCardData.map(async (data, index) => {
        if (data.activeIndex !== null) {
          await new Promise((resolve) => setTimeout(resolve, 300));
          await handleCardClick(index, data.activeIndex);
        } else {
          console.log(`No active subcategory for main index ${index}`);
        }
      });

      await Promise.all(fetchPromises);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page]);

  useEffect(() => {
    fetchSubCategories();
  }, [parentCategory]);

  return (
    <div>
     
     <CommonBanner pageAPI={pageAPI?.categories2} />
s
      <div className="custom-container section-gap mx-auto">
     
        <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 ">
          <div className="mb-5">
          <SubHeading
                      text={"How it works"}
                      backgroundColor={"#f2f4f8"}
                      textColor={"#93979a"}
                    />
          </div>
          <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
          Adpostman {" "}
                            <span className="text-theme-orange">
                              Categories
                            </span>
                        
          </h3>
          <p className="font-medium text-base sm:text-[20px] text-theme mt-4 text-center px-0.5 md:px-0">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
          </p>
          <SearchBox placeholder="Search Your Category Here" />
        </div>
          
        <div className="section-gap">
          <h4 className="px-5 text-start text-[30px] font-figtree font-extrabold  text-theme mb-6">
            Explore All <span className="text-theme-orange">Categories</span>
          </h4>
          <div className="md:flex mt-12  flex-col xxs:px-4 md:w-full sm:px-5 justify-center xs:px-5 ">
            {parentCategory.map((mainCard:any, mainIndex:any) => (
              <div
                key={mainIndex}
                className="border md:flex xxs:mb-5 grid grid-cols-1 w-full rounded-[20px] sm:rounded-[30px] overflow-hidden  md:mb-8 sm:mb-4 xs:mb-5"
              >
                <div className="md:w-[38%] flex-rows  relative">
                  <div className="w-full h-[460px] md:h-[460px]">
                    <img
                      className="w-full h-full  object-cover "
                      src="/images/category.png"
                      alt=""
                    />
                  </div>
                  <div className="absolute xxs:bottom-9 md:bottom-5 left-3 p-2">
                    <div className="flex xl:flex-row xxs:flex-col lg:gap-2 md:flex-col">
                      <div className="md:flex ">
                        <div className="w-[80px] h-[80px] cmd:w-[100px] cmd:h-[100px]  xl:w-[90px] xl:h-[90px] mb-1 overflow-hidden">
                          <img
                            className="w-full h-full object-contain"
                            src={mainCard.image || "/images/placeholder.svg"}
                            alt={mainCard.name}
                          />
                        </div>
                      </div>
                      <div className="flex xxs:px-0 md:pl-0 lg:pl-0 flex-col">
                        <h4 className="pt-1 text-[25px] font-lexend  text-white leading-[1]">
                          {mainCard.name}
                        </h4>

                        <p className="pr-1 xl:pr-4 mt-1.5 leading-tight sm:text-[13px] tracking-wide font-normal lg:text-[15px] text-[12px] font-lexend text-white overflow-hidden">
                          <div
                            dangerouslySetInnerHTML={{
                              __html: mainCard.description,
                            }}
                          />
                        </p>

                        <div className="mt-2 flex flex-wrap flex-row justify-start gap-4">
                          <p className="lg:text-[13px] xxs:text-[15px]  font-lexend text-white border-b-2">
                            Ads ({mainCard?.ads_count || "0"})
                          </p>
                          <p className="lg:text-[13px] xxs:text-[15px] font-lexend text-white border-b-2">
                            Business ({mainCard?.businesses_count || "0"})
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute md:hidden bottom-8 right-10">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 21 21"
                      fill="none"
                      className={`duration-300 ${
                        isRotated ? "rotate-[-90deg]" : "rotate-90"
                      }`}
                      onClick={() => handleToggleDropdown(mainIndex, null)}
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="10.5" cy="10.5" r="10" stroke="white" />
                      <path
                        d="M7.9063 6.52305L8.67461 5.75547L12.8594 9.93881C12.9269 10.0058 12.9804 10.0856 13.0169 10.1734C13.0535 10.2612 13.0723 10.3553 13.0723 10.4504C13.0723 10.5455 13.0535 10.6397 13.0169 10.7275C12.9804 10.8153 12.9269 10.895 12.8594 10.962L8.67461 15.1475L7.90703 14.38L11.8347 10.4515L7.9063 6.52305Z"
                        fill="white"
                      />
                    </svg>
                  </div>
                </div>
                <div className="md:hidden  px-4 w-full overflow-y-auto max-h-[420px]">
                  <>
                    {expandedCardIndex === mainIndex &&
                      mainCard?.children?.map((card: any, subIndex: any) => (
                        <div key={subIndex}>
                          <Card
                            index={subIndex}
                            type={1}
                            {...card}
                            isActive={
                              activeCardData[mainIndex]?.activeIndex ===
                              subIndex
                            }
                            onClick={() =>
                              handleStateDropdown(mainIndex, subIndex)
                            }
                          />
                          {expandedSubIndex === subIndex && (
                            <div
                              className=" bg-[#EBF0FA] rounded-md mb-4 overflow-y-auto max-h-[460px] scrollbar-thin scrollbar-thumb-subtheme"
                              style={{ zIndex: 20 }}
                            >
                              {activeCardData[mainIndex]?.subCards &&
                              activeCardData[mainIndex]?.subCards.length > 0 ? (
                                activeCardData[mainIndex]?.subCards.map(
                                  (card, index) => (
                                    <Card
                                      key={index}
                                      type={1}
                                      index={index}
                                      {...card}
                                      isActive={false}
                                    />
                                  )
                                )
                              ) : (
                                <div className="px-4 text-red-400 bg-white">
                                  No cities available
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                  </>
                </div>
                <div className="hidden md:flex md:w-[62%] bg-cover m-0 p-0 overflow-x-hidden items-stretch">
                  <div className="bg-white overflow-y-auto flex flex-col md:gap-1 p-3 gap-4 xl:gap-5 overflow-x-hidden md:w-[50%] max-h-[460px] rtl scrollbar-gutter-stable">
                    {mainCard?.children?.map((card: any, subIndex: any) => (
                      <Card
                        key={subIndex}
                        index={subIndex}
                        type={1}
                        {...card}
                        isActive={
                          activeCardData[mainIndex]?.activeIndex === subIndex
                        }
                        onClick={() => {
                          handleCardClick(mainIndex, subIndex);
                        }}
                      />
                    ))}
                  </div>
                  <div className="bg-[#EBF0FA] m-0 xl:p-2 overflow-y-auto flex xl:gap-5 flex-col items-center md:gap-1 gap-4 w-[50%] max-h-[460px]">
                    {activeCardData[mainIndex] !== null &&
                      activeCardData[mainIndex]?.subCards.map((card, index) => (
                        <Card
                          key={index}
                          index={index}
                          type={2}
                          {...card}
                          isActive={false}
                          onClick={() => {}}
                        />
                      ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mb-[90px]">
            {!allLoaded && (
              <GreyButton text="More Categories" onClick={handleNextPage} />
            )}
          </div>
        </div>

        <div className="">
          <div className=" sm:px-5">
            <div className="bg-theme-light-blue flex flex-col sm:text-[20px] justify-center md:h-[280px] py-4  p-10 rounded-[29px] sm:h-[100px] md:mx-4  xxs:h-[100px]">
              <h3 className="text-center text-3xl  sm:text-[28px]   lg:text-[48px] leading-10 font-figtree font-extrabold  text-theme ">
                Advertise Your{" "}
                <span className="text-theme-orange">Business</span>
              </h3>
            </div>
          </div>

          <div className="mb-12">
            <CourseInfo />
            <ClientFeedback />
          </div>

          <NewsLetterSubscribe />
        </div>
      </div>
    </div>
  );
};

export default page;

const Card: React.FC<any> = ({ _id, name, image, description, type, index, isActive, onClick }) => {
  const handleArrowClick = () => {
    if (onClick) {
      onClick();
    }
  };
  const [isHovered, setIsHovered] = useState(false);

  const iconColor = isHovered || isActive ? "#fff" : "#3A4E5F";
  const ads_count = 0;
  const businesses_count = 0;

  return (
    <div
      className={`mx-auto ${
        index == 0 ? "mt-5" : ""
      }  xl:p-3 xl:h-[90px] xl:gap-6 ${
        type === 1
          ? "w-[95%] cmd:w-[90%] xl:w-[99%]"
          : "w-[95%] cmd:w-[90%] xl:w-[99%] xxs:px-5 xs:px-3 md:p-3 "
      } xxs:mb-2 md:mb-0 xxs:pb-1 md:pb:0 `}
    >
      <div
        className={`w-full mx-auto flex xxs:flex-col xs:flex-row md:flex-col xl:flex-row ${
          isActive || isHovered
            ? "bg-[#EBF0FA]"
            : "hover:bg-theme-light-blue bg-white"
        } gap-3 xl:gap-1 drop-shadow-sm group rounded-[13px] border shadow-sm ${
          isActive ? "active" : ""
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
      >
        <div className="xl:pl-2 xs:pl-2  xxs:items-center  md:pl-0 xxs:pl-0 flex flex-col md:items-center xs:justify-center">
          <div
            className={`xxs:w-[95%] xxs:mt-3 xs:mt-0  xxs:h-[80%] xs:w-[55px] xs:h-[55px] md:mt-3 xl:mt-0 xl:w-[55px] xl:h-[55px] md:items:center  md:w-[95%] md:h-[100%] rounded-[7px] xxs:bg-cover xs:bg-contain flex items-center  overflow-hidden relative`}
          >
            <div className={`w-[100px] h-[100px] md:w-full md:h-full rounded-[7px] overflow-hidden ${
              isActive || isHovered ? "bg-theme-orange" : "bg-theme-light-blue"
            }`}>
              <img
                className={`w-full h-full object-contain ${
                  !isHovered && !isActive ? "filter invert" : ""
                }`}
                src={image || "/placeholder-image.jpg"}
                alt={name}
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col p-2 flex-grow">
          <h4 className="text-[13px] font-lexend font-extrabold md:whitespace-nowrap text-theme">
            {name}
          </h4>

          <p className="text-[10px] font-lexend  text-[#6F6D6D] line-clamp-2">
            {description ||
              "No descriptio nNo description No description No description No description"}
          </p>

          <div className="flex flex-row justify-start gap-2 mt-2">
            <div
              className={`${
                isActive || isHovered ? "bg-[#DEE5F4]" : "bg-[#F2F4F8]"
              } text-[#3A4E5F] text-[10px] px-2 py-1 table rounded whitespace-nowrap`}
            >
              Ads ({ads_count})
            </div>
            <div
              className={`${
                isActive || isHovered ? "bg-[#DEE5F4]" : "bg-[#F2F4F8]"
              } text-[#3A4E5F] text-[10px] px-2 py-1 table rounded whitespace-nowrap`}
            >
              Business ({businesses_count})
            </div>
          </div>
        </div>

        {type === 1 && (
          <div
            onClick={handleArrowClick}
            className={`overflow-hidden absolute top-[40%] right-0 translate-x-[50%] w-[27px] h-[27px] ${
              isActive ? "bg-theme-orange" : "bg-theme"
            }  rounded-full flex items-center justify-center transition-transform duration-300 ease-in-out transform ${
              isActive
                ? "rotate-[270deg] md:rotate-[180deg]"
                : "rotate-[180deg] md:rotate-0 "
              // "rotate-[270deg]" : "rotate-[180deg]"
            }`}
          >
            <MdiArrowLeftThin size={15} color="#fff" />
          </div>
        )}
      </div>
    </div>
  );
};
