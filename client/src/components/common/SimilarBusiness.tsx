"use client"; // 🔥 Ensure this runs on the client side
import { Ad } from "@/interfaces/common.interface";
import Link from "next/link";
import moment from "moment";
import React, { useEffect, useState } from "react";
import Image from "next/image";

import MaterialSymbolsAddRounded from "@/icons/MaterialSymbolsAddRounded";
import {
  MaterialSymbolsLocationOnOutline,
  MaterialSymbolsFavoriteOutline,
} from "@/icons/MaterialSymbolsCalendarToday";
import { useAppSelector } from "@/lib/hooks";
import AxiosHelper from "@/helper/AxiosHelper";
import { useRouter } from "next/navigation"; // ✅ Correct in App Router
import { toast } from "react-toastify";

interface Business {
  logo: string;
  name: string;
  category_name: string;
  city_name: string;
  state_name: string;
  country_name: string;
}

// Define the props that SponsoredBusiness component expects
interface SimilarBusinessProps {
  businesses: Business[]; // List of businesses
}
const SimilarFeatureBusinessCard: React.FC<SimilarBusinessProps> = ({
  businesses,
}: {
  businesses?: any;
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [like, setLike] = useState<any>(businesses?.isLiked);
  const [loading, setLoading] = useState(false);
  const { isLogin, user } = useAppSelector((store) => store?.user);
  const router = useRouter();
  
  useEffect(() => {
    setLike(businesses?.isLiked); // This will be updated if the `businesses` object has the correct data
  }, [businesses?.isLiked]);
console.log("liked",businesses?.isLiked);
  const handalLike = async () => {
    setLoading(true);
    try {
      if (!isLogin) {
        toast.error("First Login");
        setLoading(false);
        return router.push("login");
      }
      const { data } = await AxiosHelper.postData(
        `businessSocialAction/${businesses?._id}`
      );
      if (data?.status) {
        setLike(data?.data === 1); // Update the like state
        // console.log("data",data?.data);
        // Optionally, refetch business data here if needed
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLike(businesses?.isLiked); // This will be updated if the `businesses` object has the correct data
  }, [businesses?.isLiked]);

  return (
    <div className="bg-white shadow-combined mx-auto w-full flex flex-col justify-between rounded-xl overflow-hidden p-4">
      <div className="flex justify-center mt-5 items-center p-2">
        <div className="w-[150px] h-[150px]">
          <Image
            className="w-full h-full object-cover"
            width={150}
            height={150}
            src={businesses?.logo}
            alt="Business"
          />
        </div>
      </div>
      <div className="p-2 text-center">
        <h4 className="font-bold  text-[18px] text-theme text-wrap overflow-hidden text-ellipsis max-h-[42px] leading-tight line-clamp-2">
          {businesses?.business_name}
        </h4>
      </div>
       
      <div className="flex flex-row items-center justify-center p-2">
       {businesses?.business_tag.map((tag: any) => (
          <div
            key={tag.id} // Always add a unique key when mapping lists in React
            className="font-normal text-[15px] text-theme bg-[#F2F4F8] h-[18px] py-0.5 px-2 text-center rounded mb-5"
          >
            {tag.name}
          </div>
        ))}
      </div> 
     
      <div className="flex justify-center items-center mb-1 px-2 gap-2">
        <div className="w-[24px] h-[24px]">
          <MaterialSymbolsLocationOnOutline color="#FF8267" />
        </div>
        <p className="text-[12px] whitespace-nowrap font-lexend font-normal text-theme ">
          {`${businesses.city?.name || "Location not specified"}${
            businesses.state?.name ? `, ${businesses.state.name}` : ""
          }${
            businesses.country?.name ? `, ${businesses.country.name}` : ""
          }`}{" "}
        </p>
      </div>
      <div className="flex items-center justify-center gap-2">
        <div className="w-[31px] h-[31px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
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
        <div className="text-[14px] text-theme font-lexend">
          {businesses?.views}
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

export default SimilarFeatureBusinessCard;
