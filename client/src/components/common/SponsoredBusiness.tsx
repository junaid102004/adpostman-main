"use client";
import React, { useEffect, useRef, useState } from "react";
import SwiperCore from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  MaterialSymbolsFavoriteOutline,
  MaterialSymbolsLocationOnOutline,
} from "@/icons/MaterialSymbolsCalendarToday";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import useFetchApiData from "@/hooks/useFetchApiData";
import { useRouter } from "next/navigation"; // ✅ Correct in App Router
import { useAppSelector } from "@/lib/hooks";
import { toast } from "react-toastify";
import AxiosHelper from "@/helper/AxiosHelper";

// Define type for business object to ensure type safety
interface Business {
  logo: string;
  name: string;
  category_name: string;
  city_name: string;
  state_name: string;
  country_name: string;
}
interface CardProps {
  business: any; // Ideally, replace `any` with a proper type
}

// Define the props that SponsoredBusiness component expects
interface SponsoredBusinessProps {
  businesses: Business[]; // List of businesses
}
// SwiperCore.use([Navigation, Pagination]);

const SponsoredBusiness: React.FC<SponsoredBusinessProps> = ({
  businesses,
}: {
  businesses?: any;
}) => {
  const { user, isLogin } = useAppSelector((store) => store?.user);
  const [like, setLike] = useState<any>();
  const {
    data: FeaturedBusinessData,
    loading: FeaturedBusinessLoading,
    error: FeaturedBusinessError,
  } = useFetchApiData<any>({ url: `business-datatable?userId=${user?._id}` });
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  // Initialize likes state based on FeaturedBusinessData
  // const handleLike = async (businessId: string) => {
  //   if (!businessId) {
  //     console.error("No business ID provided.");
  //     return;
  //   }

  //   setLoading(true);

  //   try {
  //     if (!isLogin) {
  //       toast.error("First Login");
  //       setLoading(false);
  //       return router.replace("login");
  //     }

  //     const { data } = await AxiosHelper.postData(
  //       `businessSocialAction/${businessId}`,
  //       { userId: user?._id }
  //     );

  //     if (data?.status) {
  //       setLike(data?.data === 1); // Update the like state
  //       console.log("Like status updated:", data?.data);
  //     }
  //   } catch (error) {
  //     console.error("Error liking business:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  // useEffect(() => {
  //   console.log("number of likes", FeaturedBusinessData?.record?._id);
  // });
  const handalLike = async (businessId: any) => {
    console.log("id",businessId)
    setLoading(true);
    try {
      if (!isLogin) {
        toast.error("First Login");
        setLoading(false);
        return router.push("login");
      }
      const { data } = await AxiosHelper.postData(
        `businessSocialAction/${businessId}`,
        { userId: user?._id }
      );

     if (data?.status) {
        setLoading(false);
        setLike(data?.data == 1 ? true : false);
      } else {
        setLoading(false);
      }``
    } catch (error) {
      setLoading(false);
    }
  };

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  if (FeaturedBusinessLoading) {
    return <p>Loading...</p>;
  }

  if (FeaturedBusinessError) {
    return <p>Failed to load ads. Please try again later.</p>;
  }

  return (
    <div className="relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={25}
        slidesPerView={1}
        // navigation={true}
        loop={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        onInit={(swiper: any) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
          swiper.navigation.init();
          swiper.navigation.update();
        }}
      >
        {FeaturedBusinessData?.record?.map((business: any, index: number) => {
          return (
            <SwiperSlide key={index} className="px-2 py-2 cmd:py-4">
              <Card business={business} setLike={setLike} like={like} handleLike={handalLike} />
            </SwiperSlide>
          );
        })}
      </Swiper>
      <div className="absolute w-full top-2/4 translate-y-[-100%] cmd:translate-y-[-80%] z-10 flex justify-between mt-4">
        <div className="relative w-full flex justify-between">
          <button
            ref={prevRef}
            className="prev-button absolute left-1  translate-y-[-100%] sm:translate-y-[-100%] w-[46px] h-[46px] flex justify-center items-center duration-300 group p-2"
          >
            <svg
              width="10"
              height="17"
              viewBox="0 0 10 17"
              className="fill-[#B2BCC3] hover:fill-[#3A4E5F]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M0.794586 7.81039L8.432 0.498983C8.55943 0.376927 8.72874 0.308838 8.9048 0.308838C9.08086 0.308838 9.25016 0.376927 9.3776 0.498983L9.38582 0.507244C9.44781 0.566415 9.49717 0.637638 9.5309 0.71658C9.56464 0.795523 9.58203 0.880535 9.58203 0.966445C9.58203 1.05236 9.56464 1.13737 9.5309 1.21631C9.49717 1.29525 9.44781 1.36648 9.38582 1.42565L2.1938 8.31021L9.38582 15.192C9.44781 15.2512 9.49717 15.3224 9.5309 15.4014C9.56464 15.4803 9.58203 15.5653 9.58203 15.6512C9.58203 15.7371 9.56464 15.8222 9.5309 15.9011C9.49717 15.98 9.44781 16.0513 9.38582 16.1104L9.3776 16.1187C9.25016 16.2407 9.08086 16.3088 8.9048 16.3088C8.72874 16.3088 8.55943 16.2407 8.432 16.1187L0.794586 8.80728C0.727418 8.74298 0.673945 8.66565 0.637408 8.57997C0.600871 8.49429 0.582032 8.40205 0.582032 8.30884C0.582032 8.21563 0.600871 8.12338 0.637408 8.0377C0.673945 7.95202 0.727418 7.87469 0.794586 7.81039Z" />
            </svg>
          </button>
          <button
            ref={nextRef}
            className="next-button absolute right-1 translate-y-[-100%] sm:translate-y-[-100%] w-[46px] h-[46px] flex justify-center items-center duration-300  group p-2"
          >
            <svg
              width="10"
              height="17"
              viewBox="0 0 10 17"
              className="fill-[#B2BCC3] hover:fill-[#3A4E5F]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M9.36948 7.81039L1.73206 0.498983C1.60463 0.376927 1.43532 0.308838 1.25926 0.308838C1.0832 0.308838 0.913901 0.376927 0.786467 0.498983L0.778244 0.507244C0.716252 0.566415 0.66689 0.637638 0.633159 0.71658C0.599427 0.795523 0.582032 0.880535 0.582032 0.966445C0.582032 1.05236 0.599427 1.13737 0.633159 1.21631C0.66689 1.29525 0.716252 1.36648 0.778244 1.42565L7.97027 8.31021L0.778243 15.192C0.716252 15.2512 0.666889 15.3224 0.633158 15.4014C0.599427 15.4803 0.582032 15.5653 0.582032 15.6512C0.582032 15.7371 0.599427 15.8222 0.633158 15.9011C0.666889 15.98 0.716252 16.0513 0.778243 16.1104L0.786466 16.1187C0.913901 16.2407 1.0832 16.3088 1.25926 16.3088C1.43532 16.3088 1.60463 16.2407 1.73206 16.1187L9.36948 8.80728C9.43664 8.74298 9.49012 8.66565 9.52665 8.57997C9.56319 8.49429 9.58203 8.40205 9.58203 8.30884C9.58203 8.21563 9.56319 8.12338 9.52665 8.0377C9.49012 7.95202 9.43664 7.87469 9.36948 7.81039Z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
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

const Card = ({
  business,
  setLike,
  like,
  handleLike
}: {
  business: any;
  setLike: any;
  like: any;
  handleLike:any,
}) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLike(business?.isLiked);
  }, [business?.isLiked]);


  // ✅ Add return statement here
  return (
    <div className="bg-white shadow-allside rounded-md grid grid-cols-1 overflow-hidden pt-2 pb-8 px-2 relative">
      <div className="flex justify-center items-center p-2">
        <div className="w-[200px] h-[200px] xl:w-[205px] xl:h-[205px] mt-8">
          <img
            className="w-full h-full object-contain"
            src={business?.logo || "/path/to/default-logo.png"}
            alt={business?.name || "Business Logo"}
          />
        </div>
      </div>
      <div className="px-1 lg:px-2 py-2 text-center">
        <h4 className="font-bold mb-2 text-[23px] font-figtree text-theme text-wrap overflow-hidden text-ellipsis max-h-[42px] leading-tight line-clamp-2">
          {business?.business_name}
        </h4>
      </div>
      <div className="flex flex-row items-center justify-center px-2 py-2 cmd:py-2">
        <div className="font-normal text-[14px] text-theme bg-[#F5F5F5] py-1.5 px-6 text-center rounded">
          {business?.category_id?.name}
        </div>
      </div>
      <div className="flex justify-center items-center mt-6 mb-2 lg:px-2 gap-1">
        <div className="w-[24px] h-[24px]">
          <MaterialSymbolsLocationOnOutline color="#FF8267" />
        </div>
        <p className="text-[16px] whitespace-nowrap text-[#51595C] font-lexend">
          {`${business?.city?.name || "Location not specified"}${
            business?.state?.name ? `, ${business.state.name}` : ""
          }${business?.country?.name ? `, ${business.country.name}` : ""}`}
        </p>
      </div>
      <div className="flex items-center justify-center gap-3">
        <div className="w-[39px] h-[39px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
          <IconButton
            onClick={() =>
              handleLike(
                 business?._id
              )
            }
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
                    like || business?.isLiked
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
        <div className="text-[15px] text-theme font-lexend">
          {business?.views} views
        </div>
      </div>
      <div className="absolute top-0 left-0">
        <div className="grid grid-cols-5 items-center justify-end text-white text-[12px] sm:text-[14px] w-[80px] sm:w-[100px] overflow-hidden">
          <div className="col-span-4 h-[25px] sm:h-[30px] bg-theme-orange flex items-center justify-center">
            <span>Featured</span>
          </div>
          <div className="col-span-1 flex justify-end items-center bg-transparent h-[25px] sm:h-[30px]">
            <div className="w-0 h-0 border-b-[15px] sm:border-b-[16px] border-b-theme-orange border-t-[15px] sm:border-t-[16px] border-t-theme-orange border-r-[17px] sm:border-r-[20px] border-r-transparent"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SponsoredBusiness;
