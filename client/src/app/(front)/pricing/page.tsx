"use client";

import React, { useState, useEffect } from "react";
import CommonBanner from "@/components/home/CommonBanner";
import SubHeading from "@/components/home/SubHeading";
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
import CourseInfo from "@/components/common/CourseInfo";
import ClientFeedback from "@/components/common/ClientFeedback";
import VideoPlayer from "@/components/common/VideoPlayer";
import GreyButton from "@/components/common/GreyButton";
import OrangeButton from "@/components/common/OrangeButton";
import MembershipPriceTable from "@/components/common/MembershipPriceTable";
import PromatingPrice from "@/components/common/PromatingPrice";
import WhyNeedCards from "@/components/common/WhyNeedCards";
import MembershipPlan from "@/components/common/MembershipPlan";
import HowPromotionWork from "@/components/common/HowPromotionWork";
import AddOnPricing from "@/components/common/AddOnPricing";
import Faqs from "@/components/common/Faqs";
import { MaterialSymbolsShieldQuestionOutline } from "@/icons/MaterialSymbolsShieldQuestionOutline";

import {
  MaterialSymbolsInfoOutline,
  MdiArrowRightThin,
  MdiArrowLeftThin,
} from "@/icons/MaterialSymbolsCalendarToday";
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
    className={`${
      isOpen
        ? "pl-[29px] pr-[19.05px] pt-[27.16px] pb-[32.92px]"
        : "pt-[12px] pb-[10.05px] pl-[29px] pr-[18.91px]"
    } mb-4 rounded-[11.03px] ${shadow} bg-[${bgColor}]  w-full `}
  >
    <button
      onClick={onClick}
      aria-expanded={isOpen}
      className={`flex justify-between items-center w-full  text-left focus:outline-none ${
        quesDot ? `pl-3.5` : ``
      } ${isOpen ? "text-theme-orange" : "text-[#7C848A]"}`}
    >
      <span
        className={`${
          isOpen ? `text-[${onFaqOpenQuesColor}]` : `text-[${quesColor}]`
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
        className={`${
          isOpen ? "-mt-4" : ""
        } rounded-md ml-4 font-figtree font-bold text-[16.97px] text-theme w-[33.95px] h-[33.95px] bg-[#F2F4F8]   flex items-center justify-center`}
      >
        {isOpen ? "-" : "+"}
      </span>
    </button>
    {isOpen && (
      <div
        className={`${isOpen ? "mt-5" : "mt-0"} ${
          quesDot ? `pl-3.5` : ``
        } transition-max-height duration-1000 ease-in-out w-full `}
      >
        <p className="font-figtree font-semibold text-[#777A7D] text-[16.97px] leading-[20.37px] tracking-[-1%]">
          {faq.answer}
        </p>
      </div>
    )}
  </div>
);

const dataArray = [
  {
    id: 1,
    name: "Free",
    price: "0",
    description: "Best option for personal use & for your next project.",
    features: [
      "Lorem Ipsum is simply dummy",
      "Lorem Ipsum is simply dummy",
      "Lorem Ipsum is simply dummy",
      "Lorem Ipsum is simply dummy ",
      "Lorem Ipsum is simply dummy ",
      "Lorem Ipsum is simply dummy ",
    ],
  },
  {
    id: 2,
    name: "Basic",
    price: "499",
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
    name: "Pro",
    price: "999",
    description: "Best option for personal use & for your next project.",
    features: [
      "Lorem Ipsum is simply dummy",
      "Lorem Ipsum is simply dummy",
      "Lorem Ipsum is simply dummy",
      "Lorem Ipsum is simply dummy",
    ],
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

const page = () => {
  const {
    data: membership_pricingData,
    loading: membership_pricingLoading,
    error: membership_pricingError,
  } = useFetchApiData<any>({ url: "plan-datatable" });

  const {
    data: addOnPlanData,
    loading: addOnPlanLoading,
    error: addOnPlanError,
  } = useFetchApiData<any>({ url: "getAddonPlan" });

  const {
    data: addOnPlanDataMonth,
    loading: addOnPlanMonthLoading,
    error: addOnPlanMonthError,
  } = useFetchApiData<any>({ url: "getAddonPlan?groupBy=duration" });

  const {
    data: promotionDataMonth,
    loading: promotionMonthLoading,
    error: promotionMonthError,
  } = useFetchApiData<any>({ url: "promotion-plan-list" });

  const [isChecked, setIsChecked] = useState(false);
  const [currentTab, setCurrentTab] = useState(3);
  const [openIndex, setOpenIndex] = useState(null);
  // const [promotionTab, setPromotionTab] = useState(promotionDataMonth
  //   ? Object?.keys(promotionDataMonth)?.map((key, index) => ()));
  const [promotionTab, setPromotionTab] = useState(
    promotionDataMonth ? Object.keys(promotionDataMonth)[0] : "No Data"
  );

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
      <CommonBanner pageAPI={pageAPI.pricing9} />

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
            <div className="mt-4 xs:mt-7 sm:mt-0 xl:mt-5 flex flex-col vxs:flex-row gap-4 vxs:gap-3 xs:gap-4 lg:gap-14 items-start vxs:items-end sm:items-center">
              <GreyButton
                text={"Membership"}
                textColor="text-[#fff]"
                paddingLeft={"pl-0 vxs:pl-1 xs:pl-3 cxs:pl-5 lg:pl-10"}
                icon={<MdiArrowLeftThin color={"#fff"} />}
              />
              <OrangeButton
                paddingLeft={"pl-0 vxs:pl-1 xs:pl-3 cxs:pl-5 lg:pl-10"}
                text={"Promotions"}
                icon={<MdiArrowRightThin />}
              />
            </div>
          </div>
        </div>

        <div className="section-gap flex flex-col items-center justify-center px-0.5 xs:px-0 pb-8">
          <div className="mb-5">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#f2f4f8"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
            Membership <span className="text-theme-orange">Pricing</span>
          </h3>
          <p className="font-medium text-sm cxs:text-base md:text-lg lg:text-[20px] leading-normal text-sub-theme cxs:mt-2 md:mt-4 text-center px-2 md:px-4">
            AdPostman is India’s Own Local Classified Online Advertising Portal,
            Which is Made for Local Indians. AdPostman.com is committed to
            helping Individuals and Small Businesses who want to Advertise
            Online in their Local Areas.
          </p>
        </div>

        <div className="">
          <div className="flex justify-center">
            <label className="themeSwitcherTwo relative inline-flex cursor-pointer select-none items-center">
              <input
                type="checkbox"
                checked={isChecked}
                onChange={handleCheckboxChange}
                className="sr-only"
              />
              <span
                className={`label flex items-center text-[18px] font-medium ${
                  !isChecked ? "text-theme" : "text-sub-theme"
                }`}
              >
                Monthly
              </span>
              <span
                className={`slider mx-4 flex h-8 w-[60px] items-center rounded-full p-1 duration-200 ${
                  isChecked ? "bg-[#212b36]" : "bg-theme-orange"
                }`}
              >
                <span
                  className={`dot h-6 w-6 rounded-full bg-white duration-200 ${
                    isChecked ? "translate-x-[28px]" : ""
                  }`}
                ></span>
              </span>
              <span
                className={`label flex items-center text-[18px] font-medium ${
                  isChecked ? "text-theme" : "text-sub-theme"
                }`}
              >
                Yearly
              </span>
            </label>
          </div>
          <div className="pt-8 px-4 mx-auto w-full lg:pt-16 lg:px-6 ">
            <div className="space-y-8 lg:space-y-0">
              <div className=" grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                <MembershipPriceTable
                  type={isChecked ? 2 : 1}
                  dataArray={membership_pricingData?.record}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="section-gap">
          <div className="flex flex-col items-center justify-center px-0.5 xs:px-0 pb-12 md:pb-14">
            <div className="mb-5">
              <SubHeading
                text={"How it works"}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
              Why Need <span className="text-theme-orange">Membership</span>
            </h3>
            <p className="font-medium text-sm cxs:text-base md:text-lg lg:text-[20px] leading-normal text-sub-theme cxs:mt-2 md:mt-4 text-center px-2 md:px-4">
              AdPostman is India’s Own Local Classified Online Advertising
              Portal, Which is Made for Local Indians. AdPostman.com is
              committed to helping Individuals and Small Businesses who want to
              Advertise Online in their Local Areas.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center ">
            <WhyNeedCards />
          </div>
        </div>

        <div className="section-gap bg-theme-light-blue sm:rounded-[30px]">
          <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 py-8 sm:py-14">
            <div className="mb-5">
              <SubHeading
                text={`How it works`}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
              Compare <span className="text-theme-orange">Membership plan</span>
            </h3>
            <p className="font-medium text-sm cxs:text-base md:text-lg lg:text-[20px] max-w-[930px] leading-normal text-sub-theme cxs:mt-2 md:mt-4 text-center px-2 md:px-4">
              AdPostman is India’s Own Local Classified Online Advertising
              Portal, Which is Made for Local Indians. AdPostman.com is
              committed to helping Individuals and Small Businesses who want to
              Advertise Online in their Local Areas.
            </p>
          </div>

          <div className="pb-16 px-4 cxs:px-6">
            <MembershipPlan />
          </div>
        </div>

        <div className="section-gap">
          <div className="flex flex-col items-center justify-center px-1 xs:px-3 pb-5 lg:pb-10">
            <div className="mb-5">
              <SubHeading
                text={`How it works`}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
              Promotion <span className="text-theme-orange">Pricing</span>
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
                      
                      return (
                        <li
                          className={`border-b-[4px] ${
                            promotionTab == key
                              ? "border-theme-orange"
                              : "border-gray-[#D9D9D9]"
                          }`}
                        >
                          <button
                            type="button"
                            className={`inline-block p-2 xl:p-4  ${
                              promotionTab == key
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
          <div className="pt-6 px-4 lg:px-3 xl:px-0 mx-auto w-full lg:pt-12 ">
            <div className="space-y-8 lg:space-y-0">
              <div className="grid gap-x-4 md:gap-x-10 lg:gap-x-3 gap-y-10 grid-cols-1 cxs:grid-cols-2 lg:grid-cols-4">
                <PromatingPrice
                  days={promotionTab}
                  dataArray={promotionDataMonth}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="section-gap">
          <div className="flex flex-col items-center justify-center px-0.5 xs:px-0">
            <div className="mb-5">
              <SubHeading
                text={"How it works"}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
              How <span className="text-theme-orange">Promotion </span> Works
            </h3>
            <p className="font-medium text-sm cxs:text-base md:text-lg lg:text-[20px] leading-normal text-sub-theme cxs:mt-2 md:mt-4 text-center px-2 md:px-4">
              AdPostman is India’s Own Local Classified Online Advertising
              Portal, Which is Made for Local Indians. AdPostman.com is
              committed to helping Individuals and Small Businesses who want to
              Advertise Online in their Local Areas.
            </p>
          </div>

          <div className="px-3 md:px-4 mx-auto max-w-screen-xl lg:px-6">
            <div className="space-y-[50px] lg:space-y-[60px] lg:grid lg:grid-cols-1 sm:gap-6 xl:gap-10">
              <HowPromotionWork />
            </div>
          </div>
        </div>

        <div className="section-gap">
          <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 pb-20 sm:pb-14">
            <div className="mb-5">
              <SubHeading
                text={`How it works`}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
              Want some <span className="text-theme-orange">Add-ons?</span>
            </h3>
            <p className="font-medium text-sm cxs:text-base md:text-lg lg:text-[20px] leading-normal text-sub-theme cxs:mt-2 md:mt-4 text-center px-2 md:px-4">
              AdPostman is India’s Own Local Classified Online Advertising
              Portal, Which is Made for Local Indians. AdPostman.com is
              committed to helping Individuals and Small Businesses who want to
              Advertise Online in their Local Areas.
            </p>
          </div>

          <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-6 lg:px-6">
            <div className="space-y-8 lg:grid lg:grid-cols-2 sm:gap-6 xl:gap-14 lg:space-y-0">
              <div className="max-w-full w-full flex shadow-allside rounded-[16px] px-5 pt-16 pb-12 gap-4 relative overflow-hidden">
                <div className="absolute top-0 right-0">
                  <div className=" grid grid-cols-4 items-center justify-end   text-white text-[14px]  overflow-hidden">
                    <div className="col-span-1 flex justify-end bg-transparent overflow-hidden">
                      <div className=" w-0 h-0 border-r-[20px] border-t-[29px] border-t-transparent  border-r-theme-orange"></div>
                    </div>
                    <div className="col-span-3 text-[15px] leading-snug py-1 px-4 bg-theme-orange flex items-center justify-center">
                      <span>Want to post more Ads</span>
                    </div>
                  </div>
                </div>
                <div className="text-theme text-[40px]">
                  <MaterialSymbolsShieldQuestionOutline />
                </div>
                <div>
                  <h4 className="text-theme text-[22px] font-medium">
                    Extra Ads
                  </h4>
                  <p className="text-sub-theme text-[16px] leading-relaxed">
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the industry's .
                  </p>
                </div>
              </div>
              <div className="max-w-full w-full flex shadow-allside rounded-[16px] px-5 pt-16 pb-12 gap-4 relative overflow-hidden">
                <div className="absolute top-0 right-0">
                  <div className=" grid grid-cols-4 items-center justify-end   text-white text-[14px]  overflow-hidden">
                    <div className="col-span-1 flex justify-end bg-transparent overflow-hidden">
                      <div className=" w-0 h-0 border-r-[20px] border-t-[29px] border-t-transparent  border-r-theme-orange"></div>
                    </div>
                    <div className="col-span-3 text-[15px] leading-snug py-1 px-4 bg-theme-orange flex items-center justify-center">
                      <span>Want to Extend your Ad’s life</span>
                    </div>
                  </div>
                </div>
                <div className="text-theme text-[40px]">
                  <MaterialSymbolsShieldQuestionOutline />
                </div>
                <div>
                  <h4 className="text-theme text-[22px] font-medium">
                    Extra Life
                  </h4>
                  <p className="text-sub-theme text-[16px] leading-relaxed">
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the industry's .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="section-gap">
          <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 pb-7 sm:pb-14">
            <div className="mb-5">
              <SubHeading
                text={"How it works"}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
              Add-on <span className="text-theme-orange">Pricing</span>
            </h3>
            <p className="font-medium text-sm cxs:text-base md:text-lg lg:text-[20px] leading-normal text-sub-theme cxs:mt-2 md:mt-4 text-center px-2 md:px-4">
              AdPostman is India’s Own Local Classified Online Advertising
              Portal, Which is Made for Local Indians. AdPostman.com is
              committed to helping Individuals and Small Businesses who want to
              Advertise Online in their Local Areas.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:mt-14  gap-5 md:gap-7 lg:gap-10 xl:gap-16 justify-center items-center p-5">
            <AddOnPricing key={"Ads"} type={1} dataArray={addOnPlanData} />
            <AddOnPricing
              key={"Duration"}
              type={2}
              dataArray={addOnPlanDataMonth}
            />
          </div>
        </div>

        <div className="section-gap">
          <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 pb-20 sm:pb-14">
            <div className="mb-5">
              <SubHeading
                text={"How it works"}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
              Pricing & Billing <span className="text-theme-orange">FAQ’s</span>
            </h3>
            <p className="font-medium text-sm cxs:text-base md:text-lg lg:text-[20px] leading-normal text-sub-theme cxs:mt-2 md:mt-4 text-center px-2 md:px-4">
              Lorem Ipsum is simply dummy text .
            </p>
          </div>

          <div className="w-full mt-7  sm:grid grid-cols-2 grid-flow-row  gap-x-8 gap-y-4 ">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                faq={faq}
                isOpen={openIndex === index}
                bgColor={"#fff"}
                quesColor={"#7C848A"}
                shadow={"shadow-lg"}
                onClick={() => handleToggle(index)}
                onFaqOpenQuesColor={""}
                quesDot={false}
              />
            ))}
          </div>
          <div className="flex justify-center mt-5">
            <div className="w-[173px]">
              <OrangeButton
                text={"View All"}
                paddingLeft={"pl-3"}
                icon={<MdiArrowRightThin />}
              />
            </div>
          </div>
        </div>

        {/* Featured Business */}
        <FeaturedBusinessCardSlider />

        <div className="section-gap">
          {/* Advertise Your Business */}
          <div className="section-gap sm:px-5">
            <div className="bg-theme-light-blue flex flex-col sm:text-[20px] justify-center md:h-[250px] py-4  p-10 rounded-2xl sm:rounded-[29px] sm:h-[100px]  mx-4  xxs:h-[100px]">
              <h3 className="text-center text-3xl  sm:text-[28px]   lg:text-[48px] leading-10 font-figtree font-extrabold  text-theme ">
                Advertise Your{" "}
                <span className="text-theme-orange">Business</span>
              </h3>
            </div>
          </div>

          <FeaturedAdsCardSlider color={"#FF8267"} />

          {/* Free Course & what our users say */}
          <div className="">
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
