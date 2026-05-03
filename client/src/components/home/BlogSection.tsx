"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SubHeading from "./SubHeading";
import AxiosHelper from "@/helper/AxiosHelper";
import { Blog, BlogCardsProps } from "@/interfaces/common.interface";
import moment from "moment";
import Skeleton from "react-loading-skeleton";
import Image from "next/image";
import useFetchApiData from "@/hooks/useFetchApiData";
import { pageAPI } from "@/constant/common";

const BlogSection = () => {

  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isClient, setIsClient] = useState(false);
  const {
    data: blogData,
    loading: blogLoading,
    error: blogError,
  } = useFetchApiData<any>({
    url: "blog-datatable",
    params: {
      orderBy: "createdAt",
      orderDirection: "-1", // Fetch the latest records
      limit: 10,
      pageNo: 1,
    },
  });



  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await AxiosHelper.getData("home-blogs");
        setBlogs(data?.data);
      } catch (error) {
        console.error("Error fetching featured advertisements:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="section-gap custom-container mx-auto pt-[74px] pb-[70px] px-3 xl:px-0">
      <div className="flex flex-col sm:flex-row justify-between items-center">
        <div>
          <div className="table mx-auto sm:mx-0 mb-4">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#EAECF1"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className="text-center sm:text-left  w-full text-4xl xs:text-5xl sm:text-5xl lg:text-[40.81px] font-figtree font-extrabold text-theme">
            New From {" "}
            <span className="text-theme-orange">Blog</span>

          </h3>
          <p className="subHeading-gap-top text-center sm:text-left  w-full font-medium text-[16px] sm:text-[20px] text-[#898B96]">
            Lorem Ipsum is simply dummy text .
          </p>
        </div>

        <div>
          <Link href="/blog" className="self-end mt-10 sm:mt-0" >
            <div className="w-[140px] sm:w-[170px] h-[40px] sm:h-[48.73px] flex items-center bg-[#ff8267] rounded-[7.50px] ">
              <span className="flex items-center ml-5 text-center rounded-[4.78px]  w-full h-full text-[14.45px] capitalize text-theme overflow-hidden font-medium relative">
                View all
                <div className="flex items-center justify-center  bg-[#fc8f78] w-[50px] h-[60px] absolute -right-[4px] -top-[7px] sm:-top-[5px] rotate-[375deg] text-[11.50px]">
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

      </div>


      <div className="flex flex-col cmd:flex-row lg:justify-between items-center gap-4 xl:gap-0">
        {blogData?.record[0] ? (
          <div className="w-full  cmd:w-[617px] mt-12 shadow-combined rounded-[20.76px] overflow-hidden">
            <div className="w-full cmd:w-[617px] h-[322px]">
              <Link href={`/blog/${blogData?.record[0]?.slug}`} passHref className="relative block w-full h-full">
                <img src={blogData?.record[0]?.image}  alt="" />
              </Link>
            </div>
            <div className="bg-white pl-3 sm:pl-[31.12px] pr-3 sm:pr-[17.07px] pt-[14.86px] pb-[25.39px]">
              <div className="flex  items-center justify-between">
                <div className="font-lexend font-semibold text-[13.58px] text-theme bg-[#F2F4F8] px-5 py-1.5 text-center rounded-[5px]">
                  {blogData?.record[0]?.tags}
                </div>
                <div>
                  <img src="/images/companylogo.svg" alt="logo-img" />
                </div>
              </div>
              <Link href={`/blog/${blogData?.record[0]?.slug}`} passHref>
                <h4 className="mt-[17.54px]  mb-[11.87px] font-figtree font-extrabold text-theme text-[20px] xs:text-[22px] sm:text-[26.19px] tracking-[-1%]">
                  {blogData?.record[0]?.title}
                </h4>
              </Link>
              <div className="flex justify-between">
                <div className="flex items-center">
                  <span className="mr-[3.06px] w-[23.73px] h-[23.73px] flex justify-center items-center bg-[#f2f4f8] rounded-full">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 13 13"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M10.6543 1.7747H9.42943V1.16225C9.42943 0.999823 9.3649 0.844044 9.25004 0.729187C9.13519 0.61433 8.97941 0.549805 8.81698 0.549805C8.65454 0.549805 8.49876 0.61433 8.38391 0.729187C8.26905 0.844044 8.20453 0.999823 8.20453 1.16225V1.7747H4.52983V1.16225C4.52983 0.999823 4.4653 0.844044 4.35044 0.729187C4.23559 0.61433 4.07981 0.549805 3.91738 0.549805C3.75494 0.549805 3.59916 0.61433 3.48431 0.729187C3.36945 0.844044 3.30493 0.999823 3.30493 1.16225V1.7747H2.08003C1.59273 1.7747 1.12539 1.96828 0.780823 2.31285C0.436253 2.65742 0.242676 3.12476 0.242676 3.61205V10.9615C0.242676 11.4488 0.436253 11.9161 0.780823 12.2607C1.12539 12.6052 1.59273 12.7988 2.08003 12.7988H10.6543C11.1416 12.7988 11.609 12.6052 11.9535 12.2607C12.2981 11.9161 12.4917 11.4488 12.4917 10.9615V3.61205C12.4917 3.12476 12.2981 2.65742 11.9535 2.31285C11.609 1.96828 11.1416 1.7747 10.6543 1.7747ZM11.2668 10.9615C11.2668 11.1239 11.2023 11.2797 11.0874 11.3945C10.9725 11.5094 10.8168 11.5739 10.6543 11.5739H2.08003C1.91759 11.5739 1.76181 11.5094 1.64696 11.3945C1.5321 11.2797 1.46758 11.1239 1.46758 10.9615V6.6743H11.2668V10.9615ZM11.2668 5.4494H1.46758V3.61205C1.46758 3.44962 1.5321 3.29384 1.64696 3.17899C1.76181 3.06413 1.91759 2.9996 2.08003 2.9996H3.30493V3.61205C3.30493 3.77449 3.36945 3.93027 3.48431 4.04512C3.59916 4.15998 3.75494 4.2245 3.91738 4.2245C4.07981 4.2245 4.23559 4.15998 4.35044 4.04512C4.4653 3.93027 4.52983 3.77449 4.52983 3.61205V2.9996H8.20453V3.61205C8.20453 3.77449 8.26905 3.93027 8.38391 4.04512C8.49876 4.15998 8.65454 4.2245 8.81698 4.2245C8.97941 4.2245 9.13519 4.15998 9.25004 4.04512C9.3649 3.93027 9.42943 3.77449 9.42943 3.61205V2.9996H10.6543C10.8168 2.9996 10.9725 3.06413 11.0874 3.17899C11.2023 3.29384 11.2668 3.44962 11.2668 3.61205V5.4494Z"
                        fill="#3A4E5F"
                      />
                    </svg>
                  </span>
                  <h6 className="text-[9px] xs:text-[10px] sm:text-[12.65px] text-[#6F6D6D]">
                    Published on{" "}
                    {moment(blogData?.record[0]?.created_at).format("MMMM D, YYYY")}
                  </h6>
                </div>
                <div className="flex items-center">
                  <span className="mr-[3.06px] w-[23.73px] h-[23.73px] flex justify-center items-center bg-[#f2f4f8] rounded-full">
                    <svg
                      width="17"
                      height="13"
                      viewBox="0 0 17 13"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M15.5803 0.881837H11.6705C10.8315 0.881837 10.0112 1.12278 9.30546 1.57734L8.47154 2.1122L7.63763 1.57734C6.93258 1.12287 6.11141 0.881388 5.27258 0.881837H1.36275C1.06028 0.881837 0.815918 1.1262 0.815918 1.42867V11.1349C0.815918 11.4374 1.06028 11.6817 1.36275 11.6817H5.27258C6.11163 11.6817 6.93187 11.9227 7.63763 12.3772L8.39635 12.866C8.41857 12.8796 8.4442 12.8882 8.46983 12.8882C8.49547 12.8882 8.5211 12.8813 8.54331 12.866L9.30204 12.3772C10.0095 11.9227 10.8315 11.6817 11.6705 11.6817H15.5803C15.8828 11.6817 16.1272 11.4374 16.1272 11.1349V1.42867C16.1272 1.1262 15.8828 0.881837 15.5803 0.881837ZM5.27258 10.4514H2.04629V2.1122H5.27258C5.87752 2.1122 6.46536 2.2848 6.97289 2.61119L7.8068 3.14606L7.92471 3.22295V11.1178C7.1113 10.6804 6.2022 10.4514 5.27258 10.4514ZM14.8968 10.4514H11.6705C10.7409 10.4514 9.83178 10.6804 9.01837 11.1178V3.22295L9.13628 3.14606L9.9702 2.61119C10.4777 2.2848 11.0656 2.1122 11.6705 2.1122H14.8968V10.4514ZM6.50466 4.29953H3.32963C3.26298 4.29953 3.2083 4.35763 3.2083 4.42769V5.19667C3.2083 5.26673 3.26298 5.32483 3.32963 5.32483H6.50295C6.5696 5.32483 6.62428 5.26673 6.62428 5.19667V4.42769C6.62599 4.35763 6.57131 4.29953 6.50466 4.29953ZM10.3171 4.42769V5.19667C10.3171 5.26673 10.3718 5.32483 10.4384 5.32483H13.6117C13.6784 5.32483 13.7331 5.26673 13.7331 5.19667V4.42769C13.7331 4.35763 13.6784 4.29953 13.6117 4.29953H10.4384C10.3718 4.29953 10.3171 4.35763 10.3171 4.42769ZM6.50466 6.69191H3.32963C3.26298 6.69191 3.2083 6.75001 3.2083 6.82007V7.58905C3.2083 7.65912 3.26298 7.71722 3.32963 7.71722H6.50295C6.5696 7.71722 6.62428 7.65912 6.62428 7.58905V6.82007C6.62599 6.75001 6.57131 6.69191 6.50466 6.69191ZM13.6135 6.69191H10.4384C10.3718 6.69191 10.3171 6.75001 10.3171 6.82007V7.58905C10.3171 7.65912 10.3718 7.71722 10.4384 7.71722H13.6117C13.6784 7.71722 13.7331 7.65912 13.7331 7.58905V6.82007C13.7348 6.75001 13.6801 6.69191 13.6135 6.69191Z"
                        fill="#3A4E5F"
                      />
                    </svg>
                  </span>
                  <h6 className="text-[9px] xs:text-[10px] sm:text-[12.65px] text-[#6F6D6D]">
                    {blogData?.record[0]?.read_time} Minute Read
                  </h6>
                </div>
                <div className="flex items-center">
                  <span className="mr-[3.06px] w-[23.73px] h-[23.73px] flex justify-center items-center bg-[#f2f4f8] rounded-full">
                    <svg
                      width="16"
                      height="11"
                      viewBox="0 0 16 11"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M14.734 5.04776C14.9435 5.3273 15.0482 5.46773 15.0482 5.67443C15.0482 5.88179 14.9435 6.02156 14.734 6.3011C13.7928 7.55837 11.3889 10.2678 8.15813 10.2678C4.92669 10.2678 2.52344 7.55771 1.58225 6.3011C1.3728 6.02156 1.26807 5.88113 1.26807 5.67443C1.26807 5.46707 1.3728 5.3273 1.58225 5.04776C2.52344 3.79049 4.92738 1.08105 8.15813 1.08105C11.3896 1.08105 13.7928 3.79115 14.734 5.04776Z"
                        stroke="#3A4E5F"
                        strokeWidth="1.14834"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M10.4547 5.67462C10.4547 5.0655 10.2127 4.48133 9.78202 4.05061C9.35131 3.6199 8.76713 3.37793 8.15802 3.37793C7.5489 3.37793 6.96472 3.6199 6.53401 4.05061C6.1033 4.48133 5.86133 5.0655 5.86133 5.67462C5.86133 6.28374 6.1033 6.86791 6.53401 7.29862C6.96472 7.72933 7.5489 7.9713 8.15802 7.9713C8.76713 7.9713 9.35131 7.72933 9.78202 7.29862C10.2127 6.86791 10.4547 6.28374 10.4547 5.67462Z"
                        stroke="#3A4E5F"
                        strokeWidth="1.14834"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <h6 className="text-[9px] xs:text-[10px] sm:text-[12.65px] text-[#6F6D6D]">
                    {blogData?.record[0]?.views} Reads
                  </h6>
                </div>
              </div>
              <p className="mt-[17.61px] mb-[27.47px] text-[14px] sm:text-[15.31px] text-[#6F6D6D] leading-[19.14px]">
                {blogData?.record[0]?.sort_description}
              </p>
              <button className="w-[100.11px] h-[30.61px] flex items-center justify-center gap-1  border-[0.73px] border-[#FF8267] rounded-[5.1px]">
                <b className="font-medium text-[12.16px] text-theme">
                  Read More
                </b>
                <span>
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
                </span>
              </button>
            </div>
          </div>
        ) : (
          BlogSkeleton()
        )}

        <div className="flex flex-col gap-5 mt-12 w-full cmd:w-auto">
          <BlogCards blogData={blogData?.record[1]} />
          <BlogCards blogData={blogData?.record[2]} />
          <BlogCards blogData={blogData?.record[3]} />
        </div>
      </div>
    </div>
  );
};

const BlogCards = ({ blogData }: BlogCardsProps & { blogData: any }) => {
  if (!blogData) {
    // Show skeletons while blog data is loading
    return (
      <div className="w-full shadow-combined flex rounded-[20.76px] overflow-hidden">
        <div className="w-[200px] h-[180px] cmd:w-[185px] cmd:h-[185px]">
          <Skeleton height="100%" width="100%" />
        </div>
        <div className="w-full cmd:w-auto bg-white pl-[11.37px] pr-[12.33px] pt-[14.86px]">
          <div className="flex  items-center justify-between">
            <Skeleton width={50} height={15} />
            <Skeleton width={65} height={30} />
          </div>
          <Skeleton
            width="80%"
            height={20}
            style={{ marginTop: "10px", marginBottom: "10px" }}
          />
          <div className="flex justify-between">
            <div className="flex items-center">
              <Skeleton circle={true} height={23} width={23} />
              <Skeleton width={100} height={15} style={{ marginLeft: "5px" }} />
            </div>
            <div className="flex items-center">
              <Skeleton circle={true} height={23} width={23} />
              <Skeleton width={60} height={15} style={{ marginLeft: "5px" }} />
            </div>
            <div className="flex items-center">
              <Skeleton circle={true} height={23} width={23} />
              <Skeleton width={50} height={15} style={{ marginLeft: "5px" }} />
            </div>
          </div>
          <Skeleton width="100%" height={20} style={{ marginTop: "10px" }} />
          <Skeleton width={70} height={20} style={{ marginTop: "5px" }} />
        </div>
      </div>
    );
  }
  return (
    <div className="w-full shadow-combined flex rounded-[20.76px] overflow-hidden">
      <div className="w-[200px] h-[180px] cmd:w-[185px] cmd:h-[185px] ">
        <Link href={`/blog/${blogData?.slug}`} passHref className="relative block w-full h-full">
          <Image
            src={blogData?.image}
            fill
            objectFit="cover"
            alt="blog img"
          />
        </Link>
      </div>
      <div className="w-full cmd:w-auto bg-white pl-[11.37px] pr-[12.33px] pt-2 md:pt-[14.86px] pb-2">
        <div className="flex  items-center justify-between">
          <div className=" font-semibold text-[9px] text-[#6E6D6D] bg-[#F2F4F8] px-3  py-0.5 text-center rounded-[2px]">
            {blogData?.tags}
          </div>
          <div className="w-[65px]">
            <Image src="/images/logo.png" width={65} height={16} quality={100} objectFit="contain" alt="logo-img" />
          </div>
        </div>
        <Link href={`/blog/${blogData?.slug}`} passHref>
          <h4 className="max-w-[290px] mt-[10.54px] mb-[6.99px] line-clamp-2 overflow-hidden text-ellipsis font-figtree font-extrabold text-theme text-sm cxs:text-base sm:text-sm lg:text-[16.58px] leading-[20px] tracking-[-1%]">
            {blogData?.title}
          </h4>
        </Link>
        <div className="flex justify-between">
          <div className="flex items-center">
            <span className="mr-[3.06px] w-[23.73px] h-[23.73px] flex justify-center items-center bg-[#f2f4f8] rounded-full">
              <svg
                width="13"
                height="13"
                viewBox="0 0 13 13"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.6543 1.7747H9.42943V1.16225C9.42943 0.999823 9.3649 0.844044 9.25004 0.729187C9.13519 0.61433 8.97941 0.549805 8.81698 0.549805C8.65454 0.549805 8.49876 0.61433 8.38391 0.729187C8.26905 0.844044 8.20453 0.999823 8.20453 1.16225V1.7747H4.52983V1.16225C4.52983 0.999823 4.4653 0.844044 4.35044 0.729187C4.23559 0.61433 4.07981 0.549805 3.91738 0.549805C3.75494 0.549805 3.59916 0.61433 3.48431 0.729187C3.36945 0.844044 3.30493 0.999823 3.30493 1.16225V1.7747H2.08003C1.59273 1.7747 1.12539 1.96828 0.780823 2.31285C0.436253 2.65742 0.242676 3.12476 0.242676 3.61205V10.9615C0.242676 11.4488 0.436253 11.9161 0.780823 12.2607C1.12539 12.6052 1.59273 12.7988 2.08003 12.7988H10.6543C11.1416 12.7988 11.609 12.6052 11.9535 12.2607C12.2981 11.9161 12.4917 11.4488 12.4917 10.9615V3.61205C12.4917 3.12476 12.2981 2.65742 11.9535 2.31285C11.609 1.96828 11.1416 1.7747 10.6543 1.7747ZM11.2668 10.9615C11.2668 11.1239 11.2023 11.2797 11.0874 11.3945C10.9725 11.5094 10.8168 11.5739 10.6543 11.5739H2.08003C1.91759 11.5739 1.76181 11.5094 1.64696 11.3945C1.5321 11.2797 1.46758 11.1239 1.46758 10.9615V6.6743H11.2668V10.9615ZM11.2668 5.4494H1.46758V3.61205C1.46758 3.44962 1.5321 3.29384 1.64696 3.17899C1.76181 3.06413 1.91759 2.9996 2.08003 2.9996H3.30493V3.61205C3.30493 3.77449 3.36945 3.93027 3.48431 4.04512C3.59916 4.15998 3.75494 4.2245 3.91738 4.2245C4.07981 4.2245 4.23559 4.15998 4.35044 4.04512C4.4653 3.93027 4.52983 3.77449 4.52983 3.61205V2.9996H8.20453V3.61205C8.20453 3.77449 8.26905 3.93027 8.38391 4.04512C8.49876 4.15998 8.65454 4.2245 8.81698 4.2245C8.97941 4.2245 9.13519 4.15998 9.25004 4.04512C9.3649 3.93027 9.42943 3.77449 9.42943 3.61205V2.9996H10.6543C10.8168 2.9996 10.9725 3.06413 11.0874 3.17899C11.2023 3.29384 11.2668 3.44962 11.2668 3.61205V5.4494Z"
                  fill="#3A4E5F"
                />
              </svg>
            </span>
            <h6 className="text-[6px] xs:text-[7.02px] text-[#6F6D6D]">
              Published on {moment(blogData?.created_at).format("MMMM D, YYYY")}
            </h6>
          </div>
          <div className="flex items-center">
            <span className="mr-[3.06px] w-[23.73px] h-[23.73px] flex justify-center items-center bg-[#f2f4f8] rounded-full">
              <svg
                width="17"
                height="13"
                viewBox="0 0 17 13"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15.5803 0.881837H11.6705C10.8315 0.881837 10.0112 1.12278 9.30546 1.57734L8.47154 2.1122L7.63763 1.57734C6.93258 1.12287 6.11141 0.881388 5.27258 0.881837H1.36275C1.06028 0.881837 0.815918 1.1262 0.815918 1.42867V11.1349C0.815918 11.4374 1.06028 11.6817 1.36275 11.6817H5.27258C6.11163 11.6817 6.93187 11.9227 7.63763 12.3772L8.39635 12.866C8.41857 12.8796 8.4442 12.8882 8.46983 12.8882C8.49547 12.8882 8.5211 12.8813 8.54331 12.866L9.30204 12.3772C10.0095 11.9227 10.8315 11.6817 11.6705 11.6817H15.5803C15.8828 11.6817 16.1272 11.4374 16.1272 11.1349V1.42867C16.1272 1.1262 15.8828 0.881837 15.5803 0.881837ZM5.27258 10.4514H2.04629V2.1122H5.27258C5.87752 2.1122 6.46536 2.2848 6.97289 2.61119L7.8068 3.14606L7.92471 3.22295V11.1178C7.1113 10.6804 6.2022 10.4514 5.27258 10.4514ZM14.8968 10.4514H11.6705C10.7409 10.4514 9.83178 10.6804 9.01837 11.1178V3.22295L9.13628 3.14606L9.9702 2.61119C10.4777 2.2848 11.0656 2.1122 11.6705 2.1122H14.8968V10.4514ZM6.50466 4.29953H3.32963C3.26298 4.29953 3.2083 4.35763 3.2083 4.42769V5.19667C3.2083 5.26673 3.26298 5.32483 3.32963 5.32483H6.50295C6.5696 5.32483 6.62428 5.26673 6.62428 5.19667V4.42769C6.62599 4.35763 6.57131 4.29953 6.50466 4.29953ZM10.3171 4.42769V5.19667C10.3171 5.26673 10.3718 5.32483 10.4384 5.32483H13.6117C13.6784 5.32483 13.7331 5.26673 13.7331 5.19667V4.42769C13.7331 4.35763 13.6784 4.29953 13.6117 4.29953H10.4384C10.3718 4.29953 10.3171 4.35763 10.3171 4.42769ZM6.50466 6.69191H3.32963C3.26298 6.69191 3.2083 6.75001 3.2083 6.82007V7.58905C3.2083 7.65912 3.26298 7.71722 3.32963 7.71722H6.50295C6.5696 7.71722 6.62428 7.65912 6.62428 7.58905V6.82007C6.62599 6.75001 6.57131 6.69191 6.50466 6.69191ZM13.6135 6.69191H10.4384C10.3718 6.69191 10.3171 6.75001 10.3171 6.82007V7.58905C10.3171 7.65912 10.3718 7.71722 10.4384 7.71722H13.6117C13.6784 7.71722 13.7331 7.65912 13.7331 7.58905V6.82007C13.7348 6.75001 13.6801 6.69191 13.6135 6.69191Z"
                  fill="#3A4E5F"
                />
              </svg>
            </span>
            <h6 className="text-[6px] xs:text-[7.02px] text-[#6F6D6D]">
              {blogData?.read_time} Minute Read
            </h6>
          </div>
          <div className="flex items-center">
            <span className="mr-[3.06px] w-[23.73px] h-[23.73px] flex justify-center items-center bg-[#f2f4f8] rounded-full">
              <svg
                width="16"
                height="11"
                viewBox="0 0 16 11"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.734 5.04776C14.9435 5.3273 15.0482 5.46773 15.0482 5.67443C15.0482 5.88179 14.9435 6.02156 14.734 6.3011C13.7928 7.55837 11.3889 10.2678 8.15813 10.2678C4.92669 10.2678 2.52344 7.55771 1.58225 6.3011C1.3728 6.02156 1.26807 5.88113 1.26807 5.67443C1.26807 5.46707 1.3728 5.3273 1.58225 5.04776C2.52344 3.79049 4.92738 1.08105 8.15813 1.08105C11.3896 1.08105 13.7928 3.79115 14.734 5.04776Z"
                  stroke="#3A4E5F"
                  strokeWidth="1.14834"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10.4547 5.67462C10.4547 5.0655 10.2127 4.48133 9.78202 4.05061C9.35131 3.6199 8.76713 3.37793 8.15802 3.37793C7.5489 3.37793 6.96472 3.6199 6.53401 4.05061C6.1033 4.48133 5.86133 5.0655 5.86133 5.67462C5.86133 6.28374 6.1033 6.86791 6.53401 7.29862C6.96472 7.72933 7.5489 7.9713 8.15802 7.9713C8.76713 7.9713 9.35131 7.72933 9.78202 7.29862C10.2127 6.86791 10.4547 6.28374 10.4547 5.67462Z"
                  stroke="#3A4E5F"
                  strokeWidth="1.14834"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h6 className="text-[6px] xs:text-[7.02px] text-[#6F6D6D]">
              {blogData?.views} Reads
            </h6>
          </div>
        </div>
        <p className="w-full cmd:max-w-[200px] lg:max-w-[299px] mt-[8.43px]  text-[7px] xs:text-[8.49px] text-[#6F6D6D] leading-[10.62px]">
          {blogData?.sort_description}
        </p>
        <button className="mt-1 xs:mt-2 w-[65.98px] h-[18px] flex items-center justify-center gap-1  border-[0.73px] border-[#FF8267] rounded-[3px]">
          <b className="font-medium text-[7px] text-theme">Read More</b>
          <span className="">
            <svg
              width="7"
              height="5"
              viewBox="0 0 12 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.64603 9.85337C6.59954 9.80693 6.56267 9.75179 6.53751 9.6911C6.51234 9.6304 6.49939 9.56534 6.49939 9.49964C6.49939 9.43394 6.51234 9.36888 6.53751 9.30818C6.56267 9.24749 6.59954 9.19235 6.64603 9.14591L10.2928 5.49991L0.499984 5.49991C0.367379 5.49991 0.240206 5.44723 0.146441 5.35347C0.052676 5.25971 -2.24351e-07 5.13254 -2.18554e-07 4.99994C-2.12758e-07 4.86734 0.052676 4.74017 0.146441 4.64641C0.240207 4.55265 0.367379 4.49998 0.499984 4.49998L10.2928 4.49998L6.64603 0.85397C6.55221 0.760156 6.49951 0.632917 6.49951 0.500244C6.49951 0.367571 6.55221 0.240332 6.64603 0.146518C6.73985 0.0527039 6.86709 -2.23378e-07 6.99977 -2.18567e-07C7.13245 -2.13756e-07 7.25969 0.0527039 7.35351 0.146518L11.8534 4.64622C11.8998 4.69265 11.9367 4.74779 11.9619 4.80849C11.987 4.86918 12 4.93424 12 4.99994C12 5.06565 11.987 5.1307 11.9619 5.1914C11.9367 5.25209 11.8998 5.30724 11.8534 5.35367L7.35351 9.85337C7.30707 9.89985 7.25193 9.93673 7.19123 9.96189C7.13054 9.98705 7.06548 10 6.99977 10C6.93406 10 6.869 9.98705 6.80831 9.96189C6.74761 9.93673 6.69247 9.89985 6.64603 9.85337Z"
                fill="#3A4E5F"
              />
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
};

const BlogSkeleton = () => {
  return (
    <div className="w-full cmd:w-[617px] mt-12 shadow-combined rounded-[20.76px] overflow-hidden">
      <div className="w-full cmd:w-[617px]">
        <Skeleton height={200} />
      </div>
      <div className="bg-white pl-3 sm:pl-[31.12px] pr-3 sm:pr-[17.07px] pt-[14.86px] pb-[25.39px]">
        <div className="flex items-center justify-between">
          <Skeleton width={76} height={20} />
          <Skeleton circle={true} height={30} width={30} />{" "}
        </div>
        <div className="mt-[17.54px] mb-[11.87px]">
          <Skeleton width="80%" height={24} />
        </div>
        <div className="flex justify-between">
          <div className="flex items-center">
            <Skeleton circle={true} height={23.73} width={23.73} />{" "}
            <Skeleton width={150} height={12} className="ml-2" />{" "}
          </div>
          <div className="flex items-center">
            <Skeleton circle={true} height={23.73} width={23.73} />{" "}
            <Skeleton width={50} height={12} className="ml-2" />{" "}
          </div>
        </div>
        <div className="mt-[17.61px] mb-[27.47px]">
          <Skeleton width="90%" height={19} className="mb-2" />{" "}
          <Skeleton width="85%" height={19} className="mb-2" />{" "}
          <Skeleton width="70%" height={19} />{" "}
        </div>
      </div>
    </div>
  );
};
export default BlogSection;
