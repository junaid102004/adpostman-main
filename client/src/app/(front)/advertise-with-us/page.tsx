"use client";

import React, { useState, useEffect } from "react";
import CommonBanner from "@/components/home/CommonBanner";
import SubHeading from "@/components/home/SubHeading";
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
import CourseInfo from "@/components/common/CourseInfo";
import ClientFeedback from "@/components/common/ClientFeedback";
import VideoPlayer from "@/components/common/VideoPlayer";
import OrangeButton from "@/components/common/OrangeButton";
import PriceTable from "@/components/common/MembershipPriceTable";
import { MaterialSymbolsShieldQuestionOutline } from "@/icons/MaterialSymbolsShieldQuestionOutline";
import {
  MdiArrowLeftThin,
  MdiArrowRightThin,
} from "@/icons/MaterialSymbolsCalendarToday";
import GreyButton from "@/components/common/GreyButton";
import PromatingPrices from "@/components/common/PromatingPrice";
import FeaturedBusinessCardSlider from "@/components/common/FeaturedBusinessCardSlider";
import FeaturedAdsCardSlider from "@/components/common/FeaturedAdsCardSlider";
import useFetchApiData from "@/hooks/useFetchApiData";
import { pageAPI } from "@/constant/common";

interface FAQ {
  question: string;
  answer: string;
}

interface AccordionItemProps {
  faq: FAQ;
  isOpen: boolean;
  onClick: () => void;
  bgColor: string;
  quesColor: string;
  onFaqOpenQuesColor: string;
  quesDot: boolean;
  shadow: string;
}

const faqs: FAQ[] = [
  {
    question: "What is Lorem Ipsum?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley ",
  },
  {
    question: "What is Lorem Ipsum?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley ",
  },
  {
    question: "What is Lorem Ipsum?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley ",
  },
  {
    question: "What is Lorem Ipsum?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley ",
  },
  {
    question: "What is Lorem Ipsum?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley ",
  },
  {
    question: "What is Lorem Ipsum?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley ",
  },
];

const PromotiongPriceDataArray = [
  {
    id: 1,
    name: "Featured Ad",
    price: "99",
    forDays: "for 10 days",
    description: "Best option for personal use & for your next project.",
    features: [
      "Lorem Ipsum is simply dummy",
      "Lorem Ipsum is simply dummy",
      "Lorem Ipsum is simply dummy ",
      "Lorem Ipsum is simply dummy ",
    ],
  },
  {
    id: 2,
    name: "Top Ad",
    price: "99",
    forDays: "for 10 days",
    description: "Best option for personal use & for your next project.",
    features: [
      "Lorem Ipsum is simply dummy",
      "Lorem Ipsum is simply dummy",
      "Lorem Ipsum is simply dummy",
      "Lorem Ipsum is simply dummy",
    ],
  },
  {
    id: 3,
    name: "Bump Up Ad",
    price: "99",
    forDays: "for 10 days",
    description: "Best option for personal use & for your next project.",
    features: [
      "Lorem Ipsum is simply dummy",
      "Lorem Ipsum is simply dummy",
      "Lorem Ipsum is simply dummy",
      "Lorem Ipsum is simply dummy",
    ],
  },
  {
    id: 4,
    name: "Similar Ad",
    price: "99",
    forDays: "for 10 days",
    description: "Best option for personal use & for your next project.",
    features: [
      "Lorem Ipsum is simply dummy",
      "Lorem Ipsum is simply dummy",
      "Lorem Ipsum is simply dummy",
      "Lorem Ipsum is simply dummy",
    ],
  },
];

const AccordionItem: React.FC<AccordionItemProps> = ({
  faq,
  isOpen,
  onClick,
  bgColor,
  quesColor,
  onFaqOpenQuesColor,
  quesDot,
  shadow,
}) => (
  <div
    className={`${isOpen
        ? "pl-[29px] pr-[19.05px] pt-[27.16px] pb-[32.92px]"
        : "pt-[12px] pb-[10.05px] pl-[29px] pr-[18.91px]"
      } mb-4 rounded-[11.03px] ${shadow} bg-[${bgColor}]  w-full `}
  >
    <button
      onClick={onClick}
      aria-expanded={isOpen}
      className={`flex justify-between items-center w-full  text-left focus:outline-none ${quesDot ? `pl-3.5` : ``
        } ${isOpen ? "text-theme-orange" : "text-[#7C848A]"}`}
    >
      <span
        className={`${isOpen ? `text-[${onFaqOpenQuesColor}]` : `text-[${quesColor}]`
          } relative text-[15.3px] font-figtree font-bold tracking-[-1%]`}
      >
        {quesDot && (
          <span
            className={`inline-block w-[9px] h-[9px] rounded-full absolute left-[-30px] top-[50%] translate-y-[-50%] bg-[${onFaqOpenQuesColor}]`}
          ></span>
        )}
        {faq.question}
      </span>
      <span
        className={`${isOpen ? "-mt-4" : ""
          } rounded-md ml-4 font-figtree font-bold text-[16.97px] text-theme w-[33.95px] h-[33.95px] bg-[#F2F4F8]   flex items-center justify-center`}
      >
        {isOpen ? "-" : "+"}
      </span>
    </button>
    {isOpen && (
      <div
        className={`${isOpen ? "mt-5" : "mt-0"} ${quesDot ? `pl-3.5` : ``
          } transition-max-height duration-1000 ease-in-out w-full `}
      >
        <p className="font-figtree font-semibold text-[#777A7D] text-[16.97px] leading-[20.37px] tracking-[-1%]">
          {faq.answer}
        </p>
      </div>
    )}
  </div>
);

const page = () => {
  // const {
  //   data: advantagedata,
  //   loading: advantageloading,
  //   error: advantageerror,
  //   isActive: advantageIsActive,
  // } = useFetchApiData<any>(pageAPI?.pricing1, "heading");

  const {
    data: promotionDataMonth,
    loading: promotionMonthLoading,
    error: promotionMonthError,
  } = useFetchApiData<any>({ url: "promotion-plan-list" });
  const [promotionTab, setPromotionTab] = useState(
    promotionDataMonth ? Object.keys(promotionDataMonth)[0] : "No Data"
  );
  const [isChecked, setIsChecked] = useState(false);
  const [currentTab, setCurrentTab] = useState(3);
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index: any) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleTabChange = (tab: number) => {
    setCurrentTab(tab);
  };

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };

  useEffect(() => {
    setPromotionTab(
      promotionDataMonth ? Object.keys(promotionDataMonth)[0] : "No Data"
    );
  }, [promotionDataMonth]);
  return (
    <div>
      <CommonBanner pageAPI={pageAPI.advertise2} />

      <div className="custom-container mx-auto">
        <div className="section-gap flex flex-col cmd:grid grid-cols-2 cmd:justify-center px-3 xs:px-5 cxs:px-7 cmd:px-3 xl:px-0 gap-3">
          <div className="col-span-1 flex flex-col items-start cmd:items-center justify-center">
            <VideoPlayer
              videoUrl="https://www.youtube.com/watch?v=gXFATcwrO-U"
              thumbnail="/images/video_tumb.png"
              autoPlayDelay={5000}
              width="w-[100%] cmd:w-[95%] xl:w-[92%]"
              height="433px"
              borderRadius="20px"
            />
          </div>
          <div className="col-span-1 ">
            <div className="flex flex-col justify-start">
              <div className="mb-5 mt-5 cmd:mt-0 flex justify-start items-center">
                <SubHeading
                  text={"How it works"}
                  backgroundColor={"#f2f4f8"}
                  textColor={"#93979a"}
                />
              </div>
              <h3 className="text-start text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
                Membership &{" "}
                <span className="text-theme-orange">Promotions</span>
              </h3>
              <p className="font-medium text-[15px] md:text-base lg:text-[18px] text-sub-theme md:mt-1 leading-normal text-start px-0.5 md:px-0">
                AdPostman is India’s Own Local Classified Online Advertising
                Portal, Which is Made for Local Indians. AdPostman.com is
                committed to helping Individuals and Small Businesses who want
                to Advertise Online in their Local Areas.
                <br />
                <br /> AdPostman provides a Free Platform to Post Advertisement
                online to sell Used and New Items or Services.
              </p>
            </div>
            <div className="mt-4 xs:mt-7 sm:mt-0 xl:mt-5 flex flex-col vxs:flex-row gap-4 vxs:gap-3 xs:gap-4 lg:gap-0 lg:justify-between items-start vxs:items-end sm:items-center">
              <OrangeButton
                paddingLeft={"pl-0 vxs:pl-1 xs:pl-3 cxs:pl-5 lg:pl-10"}
                text={"Advertise Now"}
                icon={<MdiArrowRightThin />}
              />
            </div>
          </div>
        </div>

        {/* Advantages Section Start */}

        <div className="section-gap flex flex-col items-center justify-center px-0.5 px-3 ">
          <div className="">
            <div className="mb-5 flex justify-center">
              <SubHeading
                text={"How it works"}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="text-center text-3xl text-[25px] sm:text-[30px] lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
              Advantage of{" "}
              <span className="text-theme-orange">Advertising with us</span>
            </h3>
            <p className="font-medium text-base text-[14px] font-lexend sm:text-[20px] text-sub-theme  mt-4 text-center px-0.5 md:px-0">
              AdPostman is India’s Own Local Classified Online Advertising
              Portal, Which is Made for Local Indians. AdPostman.com is
              committed to helping Individuals and Small Businesses who want to
              Advertise Online in their Local Areas.
            </p>
          </div>

          <div className="mt-20">
            <div className="grid grid-rows-1 md:grid-cols-3 grid-cols-1 px-3 justify-center gap-5">
              <div className="col-span-1">
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="grid grid-cols-3 justify-center  shadow-allsideThick rounded-lg  md:py-2 lg:p-2">
                    <div className="col-span-1">
                      <div className="text-theme text-[30px]">
                        <MaterialSymbolsShieldQuestionOutline />
                      </div>
                    </div>
                    <div className="col-span-2 pl-2">
                      <h4 className="text-theme text-[16px] font-bold pb-2">
                        Extra Ads
                      </h4>
                      <p className="text-sub-theme text-[12px]">
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting industry. Lorem Ipsum has been the
                        industry's.
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 justify-center  shadow-allsideThick rounded-lg  md:py-2 lg:p-2">
                    <div className="col-span-1">
                      <div className="text-theme text-[30px]">
                        <MaterialSymbolsShieldQuestionOutline />
                      </div>
                    </div>
                    <div className="col-span-2 pl-2">
                      <h4 className="text-theme text-[16px] font-bold pb-2">
                        Extra Ads
                      </h4>
                      <p className="text-sub-theme text-[12px]">
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting industry. Lorem Ipsum has been the
                        industry's.
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 justify-center  shadow-allsideThick rounded-lg  md:py-2 lg:p-2">
                    <div className="col-span-1">
                      <div className="text-theme text-[30px]">
                        <MaterialSymbolsShieldQuestionOutline />
                      </div>
                    </div>
                    <div className="col-span-2 pl-2">
                      <h4 className="text-theme text-[16px] font-bold pb-2">
                        Extra Ads
                      </h4>
                      <p className="text-sub-theme text-[12px]">
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting industry. Lorem Ipsum has been the
                        industry's.
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 justify-center  shadow-allsideThick rounded-lg  md:py-2 lg:p-2">
                    <div className="col-span-1">
                      <div className="text-theme text-[30px]">
                        <MaterialSymbolsShieldQuestionOutline />
                      </div>
                    </div>
                    <div className="col-span-2 pl-2">
                      <h4 className="text-theme text-[16px] font-bold pb-2">
                        Extra Ads
                      </h4>
                      <p className="text-sub-theme text-[12px]">
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting industry. Lorem Ipsum has been the
                        industry's.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className=" m-auto w-full items-center h-[300px]  md:w-[260px] cxs:w-[450px]  cxs:h-[400px] md:h-[270px] lg:w-[350px] lg:h-[380px] col-span-1 ">
                <img
                  src="/images/advertise.png"
                  alt=""
                  className="w-full h-full bg-cover"
                />
              </div>
              <div className="col-span-1">
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="grid grid-cols-3 justify-center  shadow-allsideThick rounded-lg  md:py-2 lg:p-2">
                    <div className="col-span-1">
                      <div className="text-theme text-[30px]">
                        <MaterialSymbolsShieldQuestionOutline />
                      </div>
                    </div>
                    <div className="col-span-2 pl-2">
                      <h4 className="text-theme text-[16px] font-bold pb-2">
                        Extra Ads
                      </h4>
                      <p className="text-sub-theme text-[12px]">
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting industry. Lorem Ipsum has been the
                        industry's.
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 justify-center shadow-allsideThick  rounded-lg  md:py-2 lg:p-2">
                    <div className="col-span-1">
                      <div className="text-theme text-[30px]">
                        <MaterialSymbolsShieldQuestionOutline />
                      </div>
                    </div>
                    <div className="col-span-2 pl-2">
                      <h4 className="text-theme text-[16px] font-bold pb-2">
                        Extra Ads
                      </h4>
                      <p className="text-sub-theme text-[12px]">
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting industry. Lorem Ipsum has been the
                        industry's.
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 justify-center  shadow-allsideThick rounded-lg  md:py-2 lg:p-2">
                    <div className="col-span-1">
                      <div className="text-theme text-[30px]">
                        <MaterialSymbolsShieldQuestionOutline />
                      </div>
                    </div>
                    <div className="col-span-2 pl-2">
                      <h4 className="text-theme text-[16px] font-bold pb-2">
                        Extra Ads
                      </h4>
                      <p className="text-sub-theme text-[12px]">
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting industry. Lorem Ipsum has been the
                        industry's.
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 justify-center  shadow-allsideThick rounded-lg  md:py-2 lg:p-2">
                    <div className="col-span-1">
                      <div className="text-theme text-[30px]">
                        <MaterialSymbolsShieldQuestionOutline />
                      </div>
                    </div>
                    <div className="col-span-2 pl-2">
                      <h4 className="text-theme text-[16px] font-bold pb-2">
                        Extra Ads
                      </h4>
                      <p className="text-sub-theme text-[12px]">
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting industry. Lorem Ipsum has been the
                        industry's.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Advantages Section End */}

        {/* Types Section Start */}

        <div className="section-gap flex flex-col items-center justify-center px-0.5 xs:px-0">
          <div className="mb-5">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#f2f4f8"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className="text-center text-[25px] sm:[30px] lg:text-[40px] font-figtree font-extrabold  text-theme mb-2 md:mb-6">
            Types of <span className="text-theme-orange">Advertising</span>
          </h3>
          <p className="font-medium text-base sm:text-[20px] text-sub-theme mt-2 md:mt-4 text-center px-0.5 md:px-0">
            AdPostman is India’s Own Local Classified Online Advertising Portal,
            Which is Made for Local Indians. AdPostman.com is committed to
            helping Individuals and Small Businesses who want to Advertise
            Online in their Local Areas.
          </p>

          <div className="mt-20">
            <div className="grid md:grid-cols-3 px-4 xxs:grid-cols-1 justify-center gap-3">
              <div className="col-span-1 flex xxs:mt-3 md:mt-0 items-center justify-center ">
                <div className="flex flex-col xxs:w-full xxs:h-full md:w-full md:h-full sm:w-[450px] sm:h-[400px] items-center justify-center gap-5  rounded-[14px] p-5 shadow-allsideThick">
                  <div className="text-center  mt-5 h-[200px]">
                    <img
                      src="/images/types.png"
                      alt=""
                      className="w-full h-full "
                    />
                  </div>
                  <div className="text-center ">
                    <h4 className="text-theme text-[25px] font-lexend font-semibold pb-4">
                      Banner Ads
                    </h4>
                    <p className="text-sub-theme text-[14px] mb-2 font-lexend  font-semibold">
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry. Lorem Ipsum has been the industry's.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-span-1 flex xxs:mt-3 md:mt-0 items-center justify-center ">
                <div className="flex flex-col xxs:w-full xxs:h-full md:w-full md:h-full sm:w-[450px] sm:h-[400px] items-center justify-center gap-5 border-2 border-[#F2F4F8] rounded-[14px] p-5 shadow-allsideThick">
                  <div className="text-center  mt-5 h-[200px]">
                    <img
                      src="/images/Rectangle 2540 (1).png"
                      alt=""
                      className="w-full h-full"
                    />
                  </div>
                  <div className="text-center ">
                    <h4 className="text-theme text-[25px] font-lexend font-semibold pb-4">
                      Video Ads
                    </h4>
                    <p className="text-sub-theme text-[14px] mb-2 font-lexend  font-semibold">
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry. Lorem Ipsum has been the industry's.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-span-1 flex xxs:mt-3 md:mt-0 items-center justify-center ">
                <div className="flex flex-col xxs:w-full xxs:h-full md:w-full md:h-full sm:w-[450px] sm:h-[400px] items-center justify-center gap-5 border-2 border-[#F2F4F8] rounded-[14px] p-5 shadow-allsideThick">
                  <div className="text-center  mt-5 h-[200px]">
                    <img
                      src="/images/Rectangle 2540 (1).png"
                      alt=""
                      className="w-full h-full"
                    />
                  </div>
                  <div className="text-center ">
                    <h4 className="text-theme text-[25px] font-lexend font-semibold pb-4">
                      Search Ads
                    </h4>
                    <p className="text-sub-theme text-[14px] mb-2 font-lexend  font-semibold">
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry. Lorem Ipsum has been the industry's.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Types Section End */}

        {/* Display Section Start */}

        <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 section-gap">
          <div className="mb-5">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#f2f4f8"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
            Display <span className="text-theme-orange">Size</span>
          </h3>
          <p className="font-medium font-lexend text-base sm:text-[20px] text-sub-theme mt-4 text-center px-0.5 md:px-0">
            AdPostman is India’s Own Local Classified Online Advertising Portal,
            Which is Made for Local Indians. AdPostman.com is committed to
            helping Individuals and Small Businesses who want to Advertise
            Online in their Local Areas.
          </p>

          <div className="">
            <div className=" grid lg:grid-cols-4 grid-cols-2 px-3 mt-8 justify-center gap-5">
              <div className="col-span-1 ">
                <div className="hidden lg:flex   flex-col items-center justify-center gap-5 ">
                  <div className="text-center h-[280px] w-[270px] rounded-[12px]">
                    <img
                      src="/images/display_square.png"
                      alt=""
                      className="w-full h-full rounded-[12px]"
                    />
                  </div>
                  <div className="text-center ">
                    <h4 className="text-theme text-[20px] font-bold pb-2">
                      Square Ads
                    </h4>
                    <p className="text-sub-theme text-[20px] font-lexend font-medium">
                      (1080 x 1080)
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-span-2 ">
                <div className="flex flex-col items-center justify-center gap-5 ">
                  <div className="text-center cxs:h-[200px] md:h-[280px] md:w-[440px] cxs:w-[300px] rounded-[12px]">
                    <img
                      src="/images/display_horizontal.png"
                      alt=""
                      className="w-full h-full rounded-[12px]"
                    />
                  </div>
                  <div className="text-center ">
                    <h4 className="text-theme md:text-[20px]  xxs:text-[12px]  font-bold pb-2">
                      Horizontal Ads
                    </h4>
                    <p className="text-sub-theme  xxs:text-[12px]  md:text-[20px] font-lexend font-medium">
                      (1080 x 600)
                    </p>
                  </div>
                </div>
              </div>
              <div className=" xxs:px-2 lg:px-0 lg:col-span-1 xxs:flex xxs:gap-9 lg:gap-5 xxs:justify-center lg:justify-start xxs:col-span-2 ">
                <div className=" flex flex-col items-center justify-center gap-5 ">
                  <div className="text-center md:h-[280px] md:w-[180px] cxs:w-[170px] cxs:h-[200px] rounded-[12px]">
                    <img
                      src="/images/display_long.png"
                      alt=""
                      className="w-full h-full rounded-[12px]"
                    />
                  </div>
                  <div className="text-center ">
                    <h4 className="text-theme  xxs:text-[12px]  md:text-[20px] font-bold pb-2">
                      Vertical Ads
                    </h4>
                    <p className="text-sub-theme   xxs:text-[12px]  md:text-[20px]   font-lexend font-medium]">
                      (1920 x 1080)
                    </p>
                  </div>
                </div>
                <div className="lg:hidden xxs:flex flex-col  items-center justify-center lg:gap-5 ">
                  <div className="text-center cxs:h-[200px] cxs:w-[220px] xxs:mb-5 md:w-[350px] md:h-[280px] rounded-[12px]">
                    <img
                      src="/images/display_square.png"
                      alt=""
                      className="w-full h-full rounded-[12px] "
                    />
                  </div>
                  <div className="text-center ">
                    <h4 className="text-theme md:text-[20px]   xxs:text-[12px] font-bold pb-2">
                      Square Ads
                    </h4>
                    <p className="text-sub-theme   xxs:text-[12px]  md:text-[20px] font-lexend font-medium">
                      (1080 x 1080)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Display Section End */}

        {/* Placement Section Start */}
        <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 section-gap">
          <div className="mb-5">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#f2f4f8"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
            Ad <span className="text-theme-orange">Placement</span>
          </h3>
          <p className="font-medium text-base text-[14px] sm:text-[20px] font-lexend text-sub-theme mt-4 text-center px-0.5 md:px-0">
            AdPostman is India’s Own Local Classified Online Advertising Portal,
            Which is Made for Local Indians. AdPostman.com is committed to
            helping Individuals and Small Businesses who want to Advertise
            Online in their Local Areas.
          </p>

          <div className="mt-20 px-1">
            <div className="flex flex-wrap justify-center items-center gap-4 cxs:gap-5 md:gap-10">
              <div className="col-span-1 ">
                <div className="flex flex-col items-center justify-center gap-5 ">
                  <div className="text-center h-[120px] w-full rounded-[12px]">
                    <img
                      src="/images/types.png"
                      alt=""
                      className="w-full h-full rounded-[12px]"
                    />
                  </div>
                  <div className="text-center text-[14px] border border-[#BABABA] rounded-[6px] w-full py-2 text-theme font-semibold hover:bg-theme hover:text-white">
                    Header
                  </div>
                </div>
              </div>
              <div className="col-span-1 ">
                <div className="flex flex-col items-center justify-center gap-5 ">
                  <div className="text-center h-[120px] w-full rounded-[12px]">
                    <img
                      src="/images/types.png"
                      alt=""
                      className="w-full h-full rounded-[12px]"
                    />
                  </div>
                  <div className="text-center text-[14px] border border-[#BABABA] rounded-[6px] w-full py-2 text-theme font-semibold hover:bg-theme hover:text-white">
                    Header
                  </div>
                </div>
              </div>
              <div className="col-span-1 ">
                <div className="flex flex-col items-center justify-center gap-5 ">
                  <div className="text-center h-[120px] w-full rounded-[12px]">
                    <img
                      src="/images/types.png"
                      alt=""
                      className="w-full h-full rounded-[12px]"
                    />
                  </div>
                  <div className="text-center text-[14px] border border-[#BABABA] rounded-[6px] w-full py-2 text-theme font-semibold hover:bg-theme hover:text-white">
                    Header
                  </div>
                </div>
              </div>
              <div className="col-span-1 ">
                <div className="flex flex-col items-center justify-center gap-5 ">
                  <div className="text-center h-[120px] w-full rounded-[12px]">
                    <img
                      src="/images/types.png"
                      alt=""
                      className="w-full h-full rounded-[12px]"
                    />
                  </div>
                  <div className="text-center text-[14px] border border-[#BABABA] rounded-[6px] w-full py-2 text-theme font-semibold hover:bg-theme hover:text-white">
                    Header
                  </div>
                </div>
              </div>
              <div className="col-span-1 ">
                <div className="flex flex-col items-center justify-center gap-5 ">
                  <div className="text-center h-[120px] w-full rounded-[12px]">
                    <img
                      src="/images/types.png"
                      alt=""
                      className="w-full h-full rounded-[12px]"
                    />
                  </div>
                  <div className="text-center text-[14px] border border-[#BABABA] rounded-[6px] w-full py-2 text-theme font-semibold hover:bg-theme hover:text-white">
                    Header
                  </div>
                </div>
              </div>
              <div className="col-span-1 ">
                <div className="flex flex-col items-center justify-center gap-5 ">
                  <div className="text-center h-[120px] w-full rounded-[12px]">
                    <img
                      src="/images/types.png"
                      alt=""
                      className="w-full h-full rounded-[12px]"
                    />
                  </div>
                  <div className="text-center text-[14px] border border-[#BABABA] rounded-[6px] w-full py-2 text-theme font-semibold hover:bg-theme hover:text-white">
                    Header
                  </div>
                </div>
              </div>
              <div className="col-span-1 ">
                <div className="flex flex-col items-center justify-center gap-5 ">
                  <div className="text-center h-[120px] w-full rounded-[12px]">
                    <img
                      src="/images/types.png"
                      alt=""
                      className="w-full h-full rounded-[12px]"
                    />
                  </div>
                  <div className="text-center text-[14px] border border-[#BABABA] rounded-[6px] w-full py-2 text-theme font-semibold hover:bg-theme hover:text-white">
                    Header
                  </div>
                </div>
              </div>
              <div className="col-span-1 ">
                <div className="flex flex-col items-center justify-center gap-5 ">
                  <div className="text-center h-[120px] w-full rounded-[12px]">
                    <img
                      src="/images/types.png"
                      alt=""
                      className="w-full h-full rounded-[12px]"
                    />
                  </div>
                  <div className="text-center text-[14px] border border-[#BABABA] rounded-[6px] w-full py-2 text-theme font-semibold hover:bg-theme hover:text-white">
                    Header
                  </div>
                </div>
              </div>
              <div className="col-span-1 ">
                <div className="flex flex-col items-center justify-center gap-5 ">
                  <div className="text-center h-[120px] w-full rounded-[12px]">
                    <img
                      src="/images/types.png"
                      alt=""
                      className="w-full h-full rounded-[12px]"
                    />
                  </div>
                  <div className="text-center text-[14px] border border-[#BABABA] rounded-[6px] w-full py-2 text-theme font-semibold hover:bg-theme hover:text-white">
                    Header
                  </div>
                </div>
              </div>
              <div className="col-span-1 ">
                <div className="flex flex-col items-center justify-center gap-5 ">
                  <div className="text-center h-[120px] w-full rounded-[12px]">
                    <img
                      src="/images/types.png"
                      alt=""
                      className="w-full h-full rounded-[12px]"
                    />
                  </div>
                  <div className="text-center text-[14px] border border-[#BABABA] rounded-[6px] w-full py-2 text-theme font-semibold hover:bg-theme hover:text-white">
                    Header
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Placement Section End */}

        <div className=" section-gap">
          <div className=" flex flex-col items-center justify-center px-1 xs:px-3  py-5 lg:py-10">
            <div className="mb-5">
              <SubHeading
                text={"How it works"}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
              Promoting <span className="text-theme-orange">Pricing</span>
            </h3>
            <p className="font-medium text-sm cxs:text-base md:text-lg lg:text-[20px] leading-normal text-sub-theme cxs:mt-2 md:mt-4 text-center px-2 md:px-4">
              AdPostman is India’s Own Local Classified Online Advertising
              Portal, Which is Made for Local Indians. AdPostman.com is
              committed to helping Individuals and Small Businesses who want to
              Advertise Online in their Local Areas.
            </p>
          </div>
          <div className="">
            <div className="text-base cxs:text-[18px] md:text-[19px] xl:text-[21px] font-medium text-center text-gray-500">
              <ul className="grid grid-cols-3">
                {promotionDataMonth
                  ? Object?.keys(promotionDataMonth)?.map((key, index) => {
                    console.log("key, index", key, index);
                    return (
                      <li
                        className={`border-b-[4px] ${promotionTab == key
                            ? "border-theme-orange"
                            : "border-gray-[#D9D9D9]"
                          }`}
                      >
                        <button
                          type="button"
                          className={`inline-block p-2 xl:p-4  ${promotionTab == key
                              ? "text-theme-orange"
                              : "hover:text-gray-600"
                            }`}
                          onClick={() => setPromotionTab(key)}
                        >
                          {key} Days
                        </button>
                      </li>
                    );
                  })
                  : null}
              </ul>
            </div>
          </div>
          <div className="py-6 px-4 lg:px-3 xl:px-0 mx-auto w-full lg:py-12 ">
            <div className="space-y-8 lg:space-y-0">
              <div className="grid gap-x-4 md:gap-x-10 lg:gap-x-3 gap-y-10 grid-cols-1 cxs:grid-cols-2 lg:grid-cols-4">
                <PromatingPrices
                  days={promotionTab}
                  dataArray={promotionDataMonth}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="section-gap px-4">
          <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 mb-2  ">
            <div className="mb-5">
              <SubHeading
                text={"How it works"}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-3 md:mb-6">
              Pricing & Billing <span className="text-theme-orange">FAQ's</span>
            </h3>
            <p className="font-medium text-base font-lexend text-[15px] sm:text-[20px] text-sub-theme mt-4 text-center px-0.5 md:px-0 mb-6">
              Lorem Ipsum is simply dummy text .
            </p>
          </div>

          <div className="w-full mt-7 md:mt-14  sm:grid grid-cols-2 grid-flow-row  gap-x-8 md:gap-x-16 gap-y-4 ">
            {faqs?.map((faq, index) => (
              <AccordionItem
                key={index}
                faq={faq}
                isOpen={openIndex === index}
                bgColor={"#f2f4f8"}
                quesColor={"#3A4E5F"}
                shadow={"shadow-lg"}
                onClick={() => handleToggle(index)}
                onFaqOpenQuesColor={""}
                quesDot={false}
              />
            ))}
          </div>
          <div className="flex justify-center mt-10">
            <OrangeButton text={"View All"} icon={<MdiArrowRightThin />} />
          </div>
        </div>
        <FeaturedAdsCardSlider />

        <div className="section-gap">
          {/* Advertise Your Business */}
          <div className="">
            <div className="bg-theme-light-blue flex flex-col sm:text-[20px] justify-center md:h-[250px] py-4  p-10 rounded-2xl sm:rounded-[29px] sm:h-[100px]  mx-4  xxs:h-[100px]">
              <h3 className="text-center text-3xl  sm:text-[28px]   lg:text-[48px] leading-10 font-figtree font-extrabold  text-theme ">
                Advertise Your{" "}
                <span className="text-theme-orange">Business</span>
              </h3>
            </div>
          </div>
          <FeaturedBusinessCardSlider />

          {/* Featured Business */}

          {/* Free Course & what our users say */}
          <div className="section-gap">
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
