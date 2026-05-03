import AxiosHelper from "@/helper/AxiosHelper";
import {
  MaterialSymbolsFavoriteOutline,
  MaterialSymbolsLocationOnOutline,
} from "@/icons/MaterialSymbolsCalendarToday";
import { Business } from "@/interfaces/common.interface";
import { useAppSelector } from "@/lib/hooks";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const BusinessCard = ({
  business,
  rounded = "",
  shadow,
  border,
  nameFontSize,
  locationIconColor,
  imgMargin,
  imgPadding,
}: {
  business: any;
  rounded?: string;
  border?: string;
  shadow?: string;
  nameFontSize?: string;
  locationIconColor?: string;
  imgMargin?: string;
  imgPadding?: string;
}) => {
  const [like, setLike] = useState<any>(business?.isLiked);
  const [loading, setLoading] = useState(false);
  const { isLogin, user } = useAppSelector((store) => store?.user);
  const router = useRouter();

  const handalLike = async () => {
    setLoading(true);
    try {
      if (!isLogin) {
        toast.error("First Login");
        setLoading(false);
        return router.push("login");
      }
      const { data } = await AxiosHelper.postData(
        `businessSocialAction/${business?._id}`, { userId: user?._id }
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
    setLike(business?.isLiked); // This will be updated if the `business` object has the correct data
  }, [business?.isLiked]);

  return (
    <div
      className={`bg-white ${border ? border : "border"} ${
        shadow ? shadow : "shadow-customCombined"
      } ${
        rounded ? rounded : "rounded-xl"
      } grid grid-cols-1 overflow-hidden py-4 px-2`}
    >
      <div className="flex justify-center items-center p-2">
        <Link href={`/business/${business?._id}`}>
          <div
            className={`w-[205px] h-[205px] ${
              imgPadding ? imgPadding : "p-auto"
            } ${imgMargin ? imgMargin : "m-auto"}`}
          >
            <img
              className="w-full h-full object-contain"
              src={business?.logo}
              alt="Crispy Rice Salad with Cucumbers and Herbs"
            />
          </div>
        </Link>
      </div>
      <div className="px-2 py-1 text-center">
        <h4
          className={`font-bold font-figtree ${
            nameFontSize ? nameFontSize : "text-[18px]"
          } text-theme text-wrap overflow-hidden text-ellipsis max-h-[42px] leading-tight line-clamp-2`}
        >
          {business?.business_name}
        </h4>
      </div>
      <div className="flex flex-row items-center justify-center py-1 px-2">
        <div className="font-medium text-[14px] text-[#6E6D6D] bg-[#F5F5F5] h-[27px] py-0.5 px-2 text-center rounded">
          {business.category_id.name || "Category"} {/* Dynamic Category */}
        </div>
      </div>
      <div className="flex justify-center items-center mb-1 px-2 py-2 gap-0.5">
        <div className="w-[24px] h-[24px]">
          <MaterialSymbolsLocationOnOutline
            color={`${locationIconColor ? locationIconColor : "#FF8267"}`}
          />
        </div>
        <p className="text-[13px] text-[#6E6D6D] font-lexend font-medium">
          {`${business?.city?.name || "Location not specified"}${
            business?.state?.name ? `, ${business.state.name}` : ""
          }${business?.country?.name ? `, ${business.country.name}` : ""}`}
        </p>
      </div>
      <div className="flex items-center justify-center gap-2">
        <div className="w-[30px] h-[30px] bg-[#F2F4F8] rounded-full flex items-center justify-center">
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

        <div className="text-[14px] text-[#6E6D6D] font-lexend font-medium">
          {business?.views} views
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

export default BusinessCard;
