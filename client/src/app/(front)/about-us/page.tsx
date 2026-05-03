"use client";

import React, { useEffect, useState } from "react";
import CommonBanner from "@/components/home/CommonBanner";
import SubHeading from "@/components/home/SubHeading";
import GreyButton from "@/components/common/GreyButton";
import VideoPlayer from "@/components/common/VideoPlayer";
import { MaterialSymbolsPerson } from "@/icons/MaterialSymbolsPerson";
import { MdiHandPointingRight } from "@/icons/MdiHandPointingRight";
import { MaterialSymbolsCheck } from "@/icons/MaterialSymbolsCheck";
import { MaterialSymbolsLightCloseRounded } from "@/icons/MaterialSymbolsLightCloseRounded";
import Testimonials from "@/components/aboutUs/Testimonials";
import Faqs from "@/components/aboutUs/Faqs";
import { MaterialSymbolsShieldQuestionOutline } from "@/icons/MaterialSymbolsShieldQuestionOutline";
import OrangeButton from "@/components/common/OrangeButton";
import CourseInfo from "@/components/common/CourseInfo";
import ClientFeedback from "@/components/common/ClientFeedback";
import AxiosHelper from "@/helper/AxiosHelper";
import { Swiper, SwiperSlide } from "swiper/react";
import Skeleton from "react-loading-skeleton";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import useFetchApiData from "../../../hooks/useFetchApiData";
import { pageAPI } from "@/constant/common";
interface TeamCardProps {
  image?: string;
  name?: string;
  designation?: string;
}
interface SponsorProps {
  image?: string;
  name?: string;
}

const page = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [banner1, setBanner1] = useState([""]);
  const fetchAboutusData = async () => {
    setLoading(true);  // Set loading to true when data fetching begins
    setError(null);    // Reset the error state before making the request
  
    try {
      const response = await AxiosHelper.getData("page-detail/aboutus");
      const data = response.data.data;

      // Check if data is an array and has content
      if (Array.isArray(data) && data.length > 0) {
        setBanner1(data); // Set the privacy policy data to state
      } else {
        console.error("No valid data found");
      }
    } catch (error) {
      console.error("Error fetching Privacy Policy data:"); // Log specific error message
    } finally {
      setLoading(false); // Set loading to false once the data is fetched
    }
  };
  useEffect(() => {
    fetchAboutusData();
  }, []);


  const items = [
    {
      icon: <MaterialSymbolsPerson height="5em" width="4em" />,
      title: "Have any Question?",
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy.",
    },
    {
      icon: <MaterialSymbolsPerson height="5em" width="4em" />,
      title: "Need Support?",
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy.",
    },
    {
      icon: <MaterialSymbolsPerson height="5em" width="4em" />,
      title: "Contact Us!",
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy.",
    },
    {
      icon: <MaterialSymbolsPerson height="5em" width="4em" />,
      title: "Join Our Team!",
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy.",
    },
    {
      icon: <MaterialSymbolsPerson height="5em" width="4em" />,
      title: "Feedback?",
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy.",
    },
    {
      icon: <MaterialSymbolsPerson height="5em" width="4em" />,
      title: "General Inquiry?",
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy.",
    },
  ];

  const [ourTeam, setOurTeam] = useState<TeamCardProps[]>([]);
  const [sponsors, setSponsors] = useState<SponsorProps[]>([]);

  const fetchData = async () => {
    setLoading(true);  // Set loading to true when data fetching begins
    setError(null);    // Reset the error state before making the request
  
    try {
      // Attempt to fetch data from the API
      const teamData = AxiosHelper.getData("ourteam-datatable");
      const sponsorsData = AxiosHelper.getData("sponsor-datatable");
  
      // Wait for both requests to finish simultaneously
      const [teamResponse, sponsorsResponse] = await Promise.all([teamData, sponsorsData]);
  
      // Check if data exists and update state
      setOurTeam(teamResponse.data?.data?.record || []);
      setSponsors(sponsorsResponse.data?.data?.record || []);
    } catch (error: any) {
      // Log error details in case of failure
      console.error("Error fetching data:", error);
  
      // Set error message for UI display
      setError("An error occurred while fetching the data.");
    } finally {
      // Regardless of success or failure, stop the loading spinner
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
  
  if (loading) {
    return <div>Loading...</div>; // or a skeleton loader component
  }
  
  if (error) {
    return <div>Error: {error}</div>;
  }
  
  return (
    <div>
        <CommonBanner pageAPI={pageAPI?.aboutus1} />

      {/* Section Start */}
     {/* Section Start */}
{/* Section Start */}
{banner1.map((item: any, index: number) => (
  <div
    key={index}
    className={`custom-container section-gap mx-auto grid px-4 md:grid-cols-2 grid-cols-1 gap-3 md:gap-20`}
  >
    {/* Image Div */}
    <div
      className={`grid place-items-center mb-4 md:mb-0 ${
        index === 1 ? "md:order-last" : ""
      }`}
    >
      <img src={item.image} alt="" />
    </div>

    {/* Content Div */}
    <div className="flex flex-col">
      <div className="mb-5">
        <SubHeading
          text={`${item.tag}`}
          backgroundColor={"#f2f4f8"}
          textColor={"#93979a"}
        />
      </div>
      {item?.title ? (
        <h3 className="text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold text-theme mb-4">
          {item.title.split(" ").map((word: any, index: number) =>
            word.toLowerCase() === "do" ? (
              <span key={index} className="text-theme-orange">
                {word}
              </span>
            ) : (
              <React.Fragment key={index}>{word} </React.Fragment>
            )
          )}
        </h3>
      ) : null}

      <p
        className="font-medium text-base sm:text-[16px] text-sub-theme mt-4 px-0.5 md:px-0"
        dangerouslySetInnerHTML={{ __html: item.content }}
      ></p>

      <GreyButton
        text={item.button1?.text || "Default Button Text"} // Fallback in case button1.text is undefined
        onClick={() => {
          if (item.button1?.url) {
            window.location.href = item.button1.url; // Navigate to the URL
          }
        }}
      />
    </div>
  </div>
))}
{/* Section End */}

{/* Section End */}

      {/* Section End */}

      {/* Section Start */}
      {/* <div className="custom-container px-4 section-gap mx-auto grid grid-rows-1 md:grid-cols-2 grid-cols-1  gap-4">
        <div className="flex flex-col">
          <div className="mb-5">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#f2f4f8"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className=" text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-4">
            What We <span className="text-theme-orange">Do</span>
          </h3>
          <p className="font-medium text-base sm:text-[16px] text-sub-theme mt-4  px-0.5 md:px-0">
            AdPostman is India’s Own Local Classified Online Advertising Portal,
            Which is Made for Local Indians. AdPostman.com is committed to
            helping Individuals and Small Businesses who want to Advertise
            Online in their Local Areas.
          </p>
          <p className="font-medium text-base sm:text-[16px] text-sub-theme mt-4  px-0.5 md:px-0">
            AdPostman provides a Free Platform to Post Advertisement online to
            sell Used and New Items or Services.
          </p>
          <GreyButton text="Read More" />
        </div>
        <div>
          <VideoPlayer
            videoUrl="https://www.youtube.com/watch?v=gXFATcwrO-U"
            thumbnail="/images/aboutUsThumbnail.png"
            autoPlayDelay={5000}
            width="100%"
            height="400px"
            borderRadius="24px"
          />
        </div>
      </div> */}
      {/* Section End */}

      {/* Section Start */}
      <div className="custom-container section-gap mx-auto">
        <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 py-8 sm:py-10">
          <div className="mb-5">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#f2f4f8"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
            Everything you need for{" "}
            <span className="text-theme-orange">advertising</span>
          </h3>
          <p className="font-medium text-base sm:text-[20px] text-sub-theme mt-4 text-center px-0.5 md:px-0">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. 
          </p>
          <div className="w-full grid grid-cols-1 cxs:grid-cols-2 lg:grid-cols-3 grid-rows-2 gap-12 px-4 mt-20 mb-16">
            {items.map((item, index) => (
              <div
                key={index}
                className="rounded-[10px] text-center flex flex-col justify-center items-center p-8 border border-gray-300 hover:shadow-allside transition-all duration-300"
              >
                <div className="text-theme mb-4">{item.icon}</div>
                <h3 className="text-[20px] text-theme font-bold mb-4">
                  {item.title}
                </h3>
                <p className="text-[14px] text-sub-theme">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Section End */}

      {/* Section Start */}
      <div className="w-full bg-[#f6f6f6] flex flex-col justify-center items-center section-gap">
        <div className="mb-[12px] mt-14 ">
          <SubHeading
            text={"How it works"}
            backgroundColor={"#F2F5FA"}
            textColor={"#93979A"}
          />
        </div>
        <h4 className="font-figtree font-extrabold xs:font-bold md:font-extrabold text-theme text-[20px] leading-[24px]  xs:text-[25px] xs:leading-[28px] cxs:text-[30px] cxs:leading-[33px] sm:text-[40px] sm:leading-[43px] md:text-[45px] md:leading-[48px] cmd:text-[50.77px] cmd:leading-[51.79px] text-center">
          Get the best classified <br /> ads experience with adpostman{" "}
        </h4>
        <p className="mt-[38px]  text-center text-base leading-[20px] cxs:text-[18px] cxs:leading-[20px] sm:leading-[27px] sm:text-[20px] font-normal sm:font-medium text-[#898B96]">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. 
        </p>
        <div className="w-[94%]  rounded-lg mb-20  lg:w-[90%] flex justify-between py-8 cmd:justify-evenly m-auto flex-wrap cmd:flex-nowrap gap-y-4 cxs:gap-5 sm:gap-x-20 sm:gap-y-8 cmd:gap-1.5  mt-[62px] px-2 lg:px-4 bg-white ">
          <div className="flex justify-between items-center mx-auto">
            <h4 className="cxs:text-[25px] sm:text-[32.11px] font-extrabold font-figtree text-theme ">
              12.5M+
            </h4>
            <div className="ml-1 pl-2 max-w-[120px] xs:max-w-[80px] sm:max-w-[100px] font-figtree font-semibold xs:leading-[19.03px] text-[13px] sm:text-[16.69px] text-theme-orange border-l-[1.79px] border-[#ABABAB]">
              Monthly Page Views
            </div>
          </div>
          <div className="flex justify-between items-center mx-auto">
            <h4 className="cxs:text-[25px] sm:text-[32.11px] font-extrabold font-figtree text-theme ">
              12.5M+
            </h4>
            <div className="ml-1 pl-2 max-w-[120px] xs:max-w-[80px] sm:max-w-[100px] font-figtree font-semibold xs:leading-[19.03px] text-[13px] sm:text-[16.69px] text-theme-orange border-l-[1.79px] border-[#ABABAB]">
              Monthly Page Views
            </div>
          </div>
          <div className="flex justify-between items-center mx-auto">
            <h4 className="cxs:text-[25px] sm:text-[32.11px] font-extrabold font-figtree text-theme ">
              12.5M+
            </h4>
            <div className="ml-1 pl-2 max-w-[120px] xs:max-w-[80px] sm:max-w-[100px] font-figtree font-semibold xs:leading-[19.03px] text-[13px] sm:text-[16.69px] text-theme-orange border-l-[1.79px] border-[#ABABAB]">
              Monthly Page Views
            </div>
          </div>
          <div className="flex justify-between items-center mx-auto">
            <h4 className="cxs:text-[25px] sm:text-[32.11px] font-extrabold font-figtree text-theme ">
              12.5M+
            </h4>
            <div className="ml-1 pl-2 max-w-[120px] xs:max-w-[80px] sm:max-w-[100px] font-figtree font-semibold xs:leading-[19.03px] text-[13px] sm:text-[16.69px] text-theme-orange border-l-[1.79px] border-[#ABABAB]">
              Monthly Page Views
            </div>
          </div>
        </div>
      </div>
      {/* Section End */}

      {/* Section Start */}
      <div className="custom-container section-gap mx-auto px-1 md:px-5">
        <div className="grid grid-cols-1  items-center justify-center px-0.5 xs:px-0 ">
          <div className="mb-5 flex justify-center">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#f2f4f8"}
              textColor={"#93979a"}
            />
          </div>

          <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
            Why <span className="text-theme-orange">Advertise</span> with us?
          </h3>
          <p className="font-medium text-base sm:text-[20px] text-sub-theme mt-4 text-center px-0.5 md:px-0">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
          <Swiper
            slidesPerView={8}
            effect={"Cards"}
            autoplay={true}
            speed={2000}
            loop={true}
            spaceBetween={10}
            modules={[Autoplay, EffectFade, Navigation, Pagination]}
            className="SponsorSlider"
          ></Swiper>
          {sponsors.length > 0 && (
            <div className="flex xxs:gap-4 md:gap-8 md:gap-6 xxs:justify-start lg:justify-center mt-12 overflow-x-auto scrollbar-hidden w-full">
              {sponsors.map((item, index) => (
                <div
                  key={index}
                  className="md:w-[100px] md:h-[100px] sm:w-[100px] sm:h-[100px] xxs:w-[80px] xxs:h-[80px] flex-shrink-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-contain grayscale"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      {/* Section End */}

      {/* Section Start */}
      <div className="section-gap custom-container mx-auto">
        <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0  ">
          <div className="mb-5">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#f2f4f8"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme ">
            Why <span className="text-theme-orange">Advertise</span> with us?
          </h3>
          <p className="subHeading-gap-top font-medium text-base sm:text-[20px] md:mb-12 text-sub-theme text-center px-0.5 md:px-0">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
        </div>
        <div className=" mt-12 grid grid-rows-1 md:grid-cols-3 grid-cols-1 gap-4 px-4">
          <div>
            <div className="flex align-baseline gap-2 mb-6">
              <div className="text-theme-orange">
                <MdiHandPointingRight />
              </div>
              <div>
                <h4 className="text-theme text-xl font-bold font-figtree">
                  Have any Question?
                </h4>
                <p className="text-sub-theme text-[15px] leading-6 pt-2">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's .
                </p>
              </div>
            </div>
            <div className="flex align-baseline gap-2 mb-6">
              <div className="text-theme-orange">
                <MdiHandPointingRight />
              </div>
              <div>
                <h4 className="text-theme text-xl font-bold font-figtree">
                  Have any Question?
                </h4>
                <p className="text-sub-theme text-[15px] leading-6 pt-2">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's .
                </p>
              </div>
            </div>
            <div className="flex align-baseline gap-2 mb-6">
              <div className="text-theme-orange">
                <MdiHandPointingRight />
              </div>
              <div>
                <h4 className="text-theme text-xl font-bold font-figtree">
                  Have any Question?
                </h4>
                <p className="text-sub-theme text-[15px] leading-6 pt-2">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's .
                </p>
              </div>
            </div>
          </div>
          <div className="grid place-items-center">
            <img src="/images/aboutUs1.png" alt="" />
          </div>
          <div>
            <div className="flex align-baseline gap-2 mb-6">
              <div className="text-theme-orange">
                <MdiHandPointingRight />
              </div>
              <div>
                <h4 className="text-theme text-xl font-bold font-figtree">
                  Have any Question?
                </h4>
                <p className="text-sub-theme text-[15px] leading-6 pt-2">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's .
                </p>
              </div>
            </div>
            <div className="flex align-baseline gap-2 mb-6">
              <div className="text-theme-orange">
                <MdiHandPointingRight />
              </div>
              <div>
                <h4 className="text-theme text-xl font-bold font-figtree">
                  Have any Question?
                </h4>
                <p className="text-sub-theme text-[15px] leading-6 pt-2">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's .
                </p>
              </div>
            </div>
            <div className="flex align-baseline gap-2 mb-6">
              <div className="text-theme-orange">
                <MdiHandPointingRight />
              </div>
              <div>
                <h4 className="text-theme text-xl font-bold font-figtree">
                  Have any Question?
                </h4>
                <p className="text-sub-theme text-[15px] leading-6 pt-2">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's .
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Section End */}

      {/* Section Start */}
      <div className="custom-container mx-auto bg-theme-light-blue pb-[64px] rounded-[20px] section-gap px-0.5 sm:px-3 md:px-5 lg:px-[56px]">
        <div className="flex flex-col  items-center justify-center">
          <div className="mb-5 mt-12">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#ebeff6"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className="text-center text-3xl sm:text-4xl lg:text-[40px] font-figtree font-extrabold text-theme">
            Compare <span className="text-theme-orange">Adpostman</span>
          </h3>
          <p className="font-[18px] text-sub-theme subHeading-gap-top px-3 md:px-8 text-center">
            AdPostman is India’s Own Local Classified Online Advertising Portal,
            Which is Made for Local Indians. AdPostman.com is committed to
            helping Individuals and Small Businesses who want to Advertise
            Online in their Local Areas.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse  w-full mt-10">
            <thead>
              <tr>
                <th colSpan={1} className="border-0"></th>
                <th
                  colSpan={1}
                  className="border border-slate-300 px-4 xxs:px-1"
                >
                  <img
                    src="/images/footer-logo.png"
                    alt=""
                    className="h-8 w-32  xxs:object-contain xxs:h-[40px] xxs:w-[120px]"
                  />
                </th>

                <th
                  colSpan={1}
                  className="border font-lexend font-semibold text-theme border-slate-300 xxs:px-2 md:px-0 whitespace-nowrap xxs:text-[10px] md:text-[21px] overflow-hidden text-ellipsis"
                >
                  Classified Websites
                </th>
                <th
                  colSpan={1}
                  className="border  text-theme font-lexend  font-semibold border-slate-300 whitespace-nowrap xxs:px-2 md:px-0  xxs:text-[10px] md:text-[21px] overflow-hidden text-ellipsis"
                >
                  Directory Websites
                </th>
                <th
                  colSpan={1}
                  className="border  text-theme font-lexend border-slate-300  font-semibold whitespace-nowrap xxs:px-2 md:px-0  xxs:text-[10px] md:text-[21px] overflow-hidden text-ellipsis"
                >
                  paid advertising platforms
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  colSpan={5}
                  className="border border-slate-300 font-bold font-lexend text-theme md:text-[18px] xxs:text-[12px] p-4"
                >
                  Pricing
                </td>
              </tr>
              <tr>
                <td
                  colSpan={1}
                  className="border font-lexend font-normal xxs:text-[10px] md:text-[21px]  border-slate-300 min-w-[120px] p-4"
                >
                  Cost
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300   xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-theme-orange">
                    <MaterialSymbolsCheck />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300   xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-sub-theme">
                    <MaterialSymbolsLightCloseRounded />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300  xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-sub-theme">
                    <MaterialSymbolsLightCloseRounded />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300  xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-theme-orange">
                    <MaterialSymbolsCheck />
                  </span>
                </td>
              </tr>
              <tr>
                <td
                  colSpan={1}
                  className="border border-slate-300 font-lexend font-normal xxs:text-[10px] md:text-[21px]  min-w-[120px] p-4"
                >
                  Validity
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] md:text-[21px]   p-4"
                >
                  <span className="text-theme-orange">
                    <MaterialSymbolsCheck />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-sub-theme">
                    <MaterialSymbolsLightCloseRounded />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-sub-theme">
                    <MaterialSymbolsLightCloseRounded />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300  xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-theme-orange">
                    <MaterialSymbolsCheck />
                  </span>
                </td>
              </tr>
              <tr>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] md:text-[21px] text-theme font-lexend font-normal  min-w-[120px] p-4"
                >
                  Cost
                </td>
                <td colSpan={1} className="border border-slate-300 p-4">
                  <span className="text-theme-orange xxs:text-[10px] md:text-[21px] ">
                    <MaterialSymbolsCheck />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300 p-4 xxs:text-[10px] md:text-[21px] "
                >
                  <span className="text-sub-theme">
                    <MaterialSymbolsLightCloseRounded />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-sub-theme">
                    <MaterialSymbolsLightCloseRounded />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300  xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-theme-orange">
                    <MaterialSymbolsCheck />
                  </span>
                </td>
              </tr>
              <tr>
                <td
                  colSpan={1}
                  className="border border-slate-300 text-theme font-lexend font-normal  xxs:text-[10px] md:text-[21px]  min-w-[120px] p-4"
                >
                  Validity
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-theme-orange">
                    <MaterialSymbolsCheck />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-sub-theme">
                    <MaterialSymbolsLightCloseRounded />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300  xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-sub-theme">
                    <MaterialSymbolsLightCloseRounded />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300  xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-theme-orange">
                    <MaterialSymbolsCheck />
                  </span>
                </td>
              </tr>
              <tr>
                <td
                  colSpan={5}
                  className="border border-slate-300 font-bold text-theme font-lexend  md:text-[18px] xxs:text-[12px] p-4"
                >
                  Pricing
                </td>
              </tr>
              <tr>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] text-theme font-lexend font-normal md:text-[21px]  min-w-[120px] p-4"
                >
                  Cost
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300  xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-theme-orange">
                    <MaterialSymbolsCheck />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-sub-theme">
                    <MaterialSymbolsLightCloseRounded />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-sub-theme">
                    <MaterialSymbolsLightCloseRounded />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300  xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-theme-orange">
                    <MaterialSymbolsCheck />
                  </span>
                </td>
              </tr>
              <tr>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] text-theme font-lexend font-normal md:text-[21px]  min-w-[120px] p-4"
                >
                  Validity
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] md:text-[21px]   p-4"
                >
                  <span className="text-theme-orange">
                    <MaterialSymbolsCheck />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300 p-4 xxs:text-[10px] md:text-[21px] "
                >
                  <span className="text-sub-theme">
                    <MaterialSymbolsLightCloseRounded />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300  xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-sub-theme">
                    <MaterialSymbolsLightCloseRounded />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300  xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-theme-orange">
                    <MaterialSymbolsCheck />
                  </span>
                </td>
              </tr>
              <tr>
                <td
                  colSpan={1}
                  className="border border-slate-300 text-theme font-lexend font-normal xxs:text-[10px] md:text-[21px]  min-w-[120px] p-4"
                >
                  Cost
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-theme-orange">
                    <MaterialSymbolsCheck />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300  xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-sub-theme">
                    <MaterialSymbolsLightCloseRounded />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300  xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-sub-theme">
                    <MaterialSymbolsLightCloseRounded />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-theme-orange">
                    <MaterialSymbolsCheck />
                  </span>
                </td>
              </tr>
              <tr>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] md:text-[21px] text-theme font-lexend font-normal  min-w-[120px] p-4"
                >
                  Validity
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-theme-orange">
                    <MaterialSymbolsCheck />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-sub-theme">
                    <MaterialSymbolsLightCloseRounded />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-sub-theme">
                    <MaterialSymbolsLightCloseRounded />
                  </span>
                </td>
                <td
                  colSpan={1}
                  className="border border-slate-300 xxs:text-[10px] md:text-[21px]  p-4"
                >
                  <span className="text-theme-orange">
                    <MaterialSymbolsCheck />
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      {/* Section End */}

      {/* Section Start */}
      <div className="custom-container section-gap mx-auto">
        <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0">
          <div className="mb-5">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#f2f4f8"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
            Our Expert <span className="text-theme-orange">Team</span>
          </h3>
          <p className="font-medium text-base xxs:text-[15px] md:text-[20px] text-sub-theme mt-4 text-center px-0.5 md:px-0 lg:mb-12">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. 
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 cmd:grid-cols-3 grid-flow-row px-4 gap-4 lg:gap-7 xl:gap-7   font-lexend">
          {/* {!loading &&
            ourTeam.map((item, index) => (
              <div className="text-center" key={index}>
                <div className="rounded-[14px] w-full h-full border-2 border-black">
                  <img
                    className="w-full h-full rounded-[14px]"
                    src={item.image}
                    alt=""
                  />
                </div>
                <div className="pt-3">
                  <h3 className="text-theme text-2xl font-bold">{item.name}</h3>
                  <p className="text-sub-theme">{item.designation}</p>
                </div>
              </div>
            ))} */}
          {!loading &&
            ourTeam.map((item, index) => (
              <div
                key={index}
                className="mx-auto  cmd:mt-5 mt-12 lg:mt-[80px] sm:w-[300px] md:w-[340px] cmd:w-[285px] lg:w-[320px] lg:h-[390px] xl:w-[350px]"
              >
                <div className="rounded-[14px] w-full h-[300px] cmd:h-[340px]">
                  <img
                    className="w-full h-full rounded-[14px]  object-cover"
                    src={item.image}
                    alt=""
                  />
                </div>
                <div className="cmd:pt-5 pt-3 text-center">
                  <h3 className="text-theme text-[20px] md:text-[30px] font-lexend font-medium">
                    {item.name}
                  </h3>
                  <p className="text-sub-theme">{item.designation}</p>
                </div>
              </div>
            ))}
          {/* <div className="mx-auto cmd:mt-5  mt-12 lg:mt-[80px] sm:w-[300px] md:w-[340px] cmd:w-[285px] lg:w-[320px] lg:h-[390px] xl:w-[350px]">
            <div className="rounded-[14px] w-full h-[300px] cmd:h-[340px]">
              <img
                className="w-full h-full rounded-[14px]  object-cover"
                src="/images/video_tumb.png"
                alt=""
              />
            </div>
            <div className="cmd:pt-5 pt-3 text-center">
              <h3 className="text-theme  text-[20px] md:text-[30px] font-lexend font-medium">
                Enrique iglesias
              </h3>
              <p className="text-sub-theme">Great Artist</p>
            </div>
          </div> */}
          {/* <div className="mx-auto cmd:mt-5  mt-12 lg:mt-[80px] sm:w-[300px] md:w-[340px] cmd:w-[285px] lg:w-[320px] lg:h-[390px] xl:w-[350px]">
            <div className="rounded-[14px] w-full h-[300px] cmd:h-[340px]">
              <img
                className="w-full h-full rounded-[14px]  object-cover"
                src="/images/video_tumb.png"
                alt=""
              />
            </div>
            <div className="cmd:pt-5 pt-3 text-center ">
              <h3 className="text-theme text-[20px] md:text-[30px] font-lexend font-medium">
                Enrique iglesias
              </h3>
              <p className="text-sub-theme">Great Artist</p>
            </div>
          </div> */}
        </div>
      </div>
      {/* Section End */}

      {/* Section Start */}
      <section>
        <Testimonials />
      </section>
      {/* Section End */}

      {/* Section Start */}
      <section>
        <Faqs />
      </section>
      {/* Section End */}

      {/* Section Start */}
      <section>
        <CourseInfo />
      </section>
      {/* Section End */}

      {/* Section Start */}
      <ClientFeedback />
      {/* Section End */}
    </div>
  );
};

export default page;
