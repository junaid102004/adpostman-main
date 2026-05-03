import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import AxiosHelper from "@/helper/AxiosHelper";
import useFetchApiData from "@/hooks/useFetchApiData";
interface HeadingText {
  text: string;
  color: string;
}

interface CommonBannerProps {
  pageAPI: any;
  image?: string;
  type?: number;
  apiData?: any;
  firstHeadingText?: HeadingText;
  midHeadingText?: HeadingText;
  lastHeadingText?: HeadingText;
  propData?: any;
}

interface BreadcrumbProps {
  pathnames: string[];
}

const CommonBanner: React.FC<CommonBannerProps> = ({
  pageAPI,
  image,
  type = 1,
  apiData,
  firstHeadingText,
  midHeadingText,
  lastHeadingText,
  propData,
}) => {
  const {
    data: data,
    loading: loading,
    error: error,
    isActive: cateActive,
  } = useFetchApiData<any>({
    pageAPI: pageAPI,
    type: "banner",
  });
  const [bannerData, setBannerData] = useState<any>();
  const location = usePathname();
  const pathnames = location.split("/").filter((x) => x);

useEffect(() => {
  if (type === 1) {
    setBannerData(data);
  } else {
    setBannerData(apiData);
  }
}, [type, data, apiData]); // Runs only when these values change
useEffect(()=>{
  // console.log("pageapi",pageAPI);
},[pageAPI])
  // console.log("bannerData", bannerData);
  // console.log("apiData", apiData);
  return (
    <section className="w-full h-[400px] 3xl:h-[500px] px-5 lg:px-14 2xl:px-[60px] mt-4 overflow-hidden">
      {type == 1 &&  loading ? (
        <> 
          <div className="animate-pulse w-full bg-gray-100 h-full relative overflow-hidden rounded-b-[18px] rounded-t-sm"></div>
         
</>
      ) : type == 1 && error ? (
        <>{error}</>
      ) : (
        bannerData?.map((item: any, index: number) => (
          <div
            key={index}
            className={`opacity-100 w-full h-full relative overflow-hidden rounded-b-[18px] rounded-t-sm duration-1000`}
          >
            <div
              style={{ backgroundImage: `url('${item?.image}')` }}
              className="absolute overflow-hidden inset-0 bg-no-repeat bg-cover xl:bg-contain bg-right w-full h-full"
            >
            </div>
            <div
              className="absolute inset-0 flex items-center"
              style={{
                background:
                  "linear-gradient(123.2deg, #F2F4F8 39%, #00000014 60%)",
              }}
            >
              <h2 className="duration-1000 font-figtree font-extrabold italic text-[45px] xs:text-[60px] sm:text-[80px] leading-none ml-4 xs:ml-[75px] text-theme">
                {type===1 && item?.title.split(" ").map((word: string, index: number) =>
                  word.startsWith("{") && word.endsWith("}") ? (
                    <span key={index} className="text-theme-orange">
                      {word.slice(1, -1)}
                    </span>
                  ) : (
                    <span key={index}> {word} </span>
                  )
                )}
                {type===2 &&<span key={index} className="text-theme-orange">
                     {item?.name}
                    </span>}
              </h2>
             
            </div>
            <div className="absolute bottom-0 left-[75px] duration-1000">
              <Breadcrumb pathnames={pathnames} />
            </div>
          </div>
        ))
      )}
    </section>
  );
};

const Breadcrumb: React.FC<BreadcrumbProps> = ({ pathnames }) => {
  return (
    <nav className="bg-white py-[10.50px] px-[21px] rounded-b-none rounded-t-[5px] w-full">
      <ol className="list-reset flex text-gray-600">
        <li>
          <Link href="/" className="text-[14.98px] font-medium text-theme">
            Home
          </Link>
        </li>
        {pathnames.map((value, index) => {
          const to = `/${pathnames.slice(0, index + 1).join("/")}`;
          const isLast = index === pathnames.length - 1;

          return (
            <React.Fragment key={to}>
              <span className="mx-2 flex items-center mt-0.5">
                <svg
                  width="5"
                  height="9"
                  viewBox="0 0 5 9"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.210935 0.322985C0.277227 0.26056 0.356098 0.211012 0.442996 0.177198C0.529894 0.143385 0.623101 0.125977 0.717239 0.125977C0.811378 0.125977 0.904584 0.143385 0.991483 0.177198C1.07838 0.211012 1.15725 0.26056 1.22354 0.322985L4.78906 3.6531C4.8559 3.71502 4.90895 3.78868 4.94516 3.86984C4.98136 3.951 5 4.03805 5 4.12598C5 4.2139 4.98136 4.30095 4.94516 4.38211C4.90895 4.46327 4.8559 4.53694 4.78906 4.59885L1.22354 7.92897C1.15725 7.99139 1.07838 8.04094 0.991483 8.07476C0.904584 8.10857 0.811378 8.12598 0.717239 8.12598C0.623101 8.12598 0.529894 8.10857 0.442996 8.07476C0.356098 8.04094 0.277227 7.99139 0.210935 7.92897C0.144097 7.86705 0.0910463 7.79339 0.0548429 7.71223C0.0186396 7.63107 0 7.54401 0 7.45609C0 7.36817 0.0186396 7.28112 0.0548429 7.19995C0.0910463 7.11879 0.144097 7.04513 0.210935 6.98322L3.27728 4.12598L0.210935 1.26874C0.144097 1.20682 0.0910463 1.13316 0.0548429 1.052C0.0186396 0.970837 0 0.883784 0 0.795861C0 0.707938 0.0186396 0.620885 0.0548429 0.539724C0.0910463 0.458563 0.144097 0.384901 0.210935 0.322985Z"
                    fill="#FF8267"
                  />
                </svg>
              </span>
              <li>
                {isLast ? (
                  <span className="text-[14.98px] font-medium text-theme-orange text-wrap overflow-hidden text-ellipsis line-clamp-1">
                    {value.charAt(0).toUpperCase() + value.slice(1)}
                  </span>
                ) : (
                  <Link
                    href={to}
                    className="text-[14.98px] font-medium text-theme-orange"
                  >
                    {value.charAt(0).toUpperCase() + value.slice(1)}
                  </Link>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};

export default CommonBanner;
