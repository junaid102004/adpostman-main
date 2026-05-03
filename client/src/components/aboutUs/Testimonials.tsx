"use client";

import React, { useRef, useState, useEffect } from "react";
import SubHeading from "../home/SubHeading";
import { MaterialSymbolsKidStar } from "@/icons/MaterialSymbolsKidStar";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import AxiosHelper from "@/helper/AxiosHelper";
import { Testimonial } from "@/interfaces/common.interface";
import Skeleton from "react-loading-skeleton";
import { chunkData } from "@/helper/StringHelper";

const Testimonials = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const { data } = await AxiosHelper.getData("testimonial-datatable");
        console.log("API Data:", data); // Debug API response
        setTestimonials(data?.data?.record || []); // Extract `record` array
        
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);
  useEffect(() => {
    // console.log("Updated Testimonials:", testimonials);
  }, [testimonials]);
  
  const testimonialsChunks = chunkData(testimonials, 1);

  return (
    <div className="custom-container overflow-hidden  mx-auto  section-gap ">
      <div className="flex flex-col justify-between relative">
        <div className="w-full px-3 xl:px-0">
          <div className="mx-auto sm:mx-0 table">
            <SubHeading
              text={"How it works"}
              backgroundColor={"#f2f4f8"}
              textColor={"#93979a"}
            />
          </div>
          <h3 className="text-center sm:text-left text-4xl md:text-5xl lg:text-[40px] font-figtree font-extrabold text-theme mt-5 mb-6">
            What Our <span className="text-theme-orange">Clients</span> Say
          </h3>
          <p className="font-medium text-[20px] text-[#898B96] mt-10 text-center sm:text-left">
            Lorem Ipsum is simply dummy text . 
          </p>
        </div>
        <div className="relative my-10  px-3 xl:px-0   py-10  bg-transparent bg-cover bg-right-top">
          <div className="slider-container testimonal mt-3   ">
            <Swiper
              slidesPerView={1}
              slidesPerGroup={1}
              effect={"Cards"}
              autoplay={true}
              speed={2000}
              loop={true}
              spaceBetween={10}
              pagination={{
                clickable: true,
              }}
              modules={[Autoplay, EffectFade, Navigation, Pagination]}
              onInit={(swiper: any) => {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
                swiper.navigation.init();
                swiper.navigation.update();
              }}
              breakpoints={{
                630: {
                  // If screen width is at least 630px
                  slidesPerView: 2, // Show 2 items per slide
                  slidesPerGroup: 2,
                },
                1024: {
                  // For larger screens (tablet and above)
                  slidesPerView: 3, // Show 3 items per slide
                  slidesPerGroup: 3,
                },
                1280: {
                  // For even larger screens (desktop and above)
                  slidesPerView: 4, // Show 4 items per slide
                  slidesPerGroup: 4,
                },
              }}
              className="mySwiper"
            >
      {testimonialsChunks.map((chunk, index) => (
            <SwiperSlide
              key={index}
              className={`transition-all ${
                activeIndex === index ? "z-50" : "z-10"
              }`}
            >
              {chunk.map((testimonial:any, i:number) => (
                <Card
                  key={i}
                  img={testimonial.image || ""}
                  name={testimonial.name || "Anonymous"}
                  rating={testimonial.rating || 0}
                  title={testimonial.title || ""}
                  designation={testimonial.designation || "Unknown"}
                  description={testimonial.description || "No description available"}
                />
              ))}
            </SwiperSlide>
          ))}
            </Swiper>
          </div>
          <button
  ref={prevRef}
  className="flex sm:hidden justify-center items-center absolute top-1 right-[100px] z-10 w-[46px] h-[46px] duration-300 hover:bg-theme rounded-lg border-[1px] border-[#ECECEC] group"
>
  <svg
    className="group-hover:stroke-[#FF8267]"
    width="12"
    height="10"
    viewBox="0 0 12 10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5.35414 9.85403C5.40063 9.80759 5.43751 9.75245 5.46267 9.69175C5.48784 9.63105 5.50079 9.56599 5.50079 9.50028C5.50079 9.43457 5.48784 9.36951 5.46267 9.30881C5.43751 9.24811 5.40063 9.19296 5.35414 9.14653L1.70727 5.50028L11.5004 5.50028C11.633 5.50028 11.7602 5.4476 11.8539 5.35383C11.9477 5.26006 12.0004 5.13289 12.0004 5.00028C12.0004 4.86767 11.9477 4.74049 11.8539 4.64672C11.7602 4.55296 11.633 4.50028 11.5004 4.50028L1.70727 4.50028L5.35414 0.854028C5.44796 0.760207 5.50067 0.63296 5.50067 0.500278C5.50067 0.367596 5.44796 0.240348 5.35414 0.146528C5.26032 0.0527074 5.13308 -2.23385e-07 5.00039 -2.18574e-07C4.86771 -2.13763e-07 4.74046 0.0527075 4.64664 0.146528L0.146643 4.64653C0.100155 4.69296 0.0632758 4.74811 0.0381137 4.80881C0.0129515 4.86951 2.15697e-07 4.93457 2.18569e-07 5.00028C2.21441e-07 5.06599 0.0129516 5.13105 0.0381137 5.19175C0.0632758 5.25245 0.100155 5.30759 0.146644 5.35403L4.64664 9.85403C4.69308 9.90052 4.74822 9.9374 4.80892 9.96256C4.86962 9.98772 4.93469 10.0007 5.00039 10.0007C5.0661 10.0007 5.13116 9.98772 5.19186 9.96256C5.25256 9.9374 5.30771 9.90052 5.35414 9.85403Z"
      fill="#263238"
    />
  </svg>
</button>

<button
  ref={nextRef}
  className="flex sm:hidden justify-center items-center absolute top-1 right-[30px] sm:right-[50px] z-10 w-[46px] h-[46px] duration-300 hover:bg-theme rounded-lg border-[1px] border-[#ECECEC] group"
>
  <svg
    className="group-hover:stroke-[#FF8267]"
    width="12"
    height="10"
    viewBox="0 0 12 10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6.64586 9.85403C6.59937 9.80759 6.56249 9.75245 6.53733 9.69175C6.51216 9.63105 6.49921 9.56599 6.49921 9.50028C6.49921 9.43457 6.51216 9.36951 6.53733 9.30881C6.56249 9.24811 6.59937 9.19296 6.64586 9.14653L10.2927 5.50028L0.499607 5.50028C0.366998 5.50028 0.239821 5.4476 0.146053 5.35383C0.052285 5.26006 -0.000393138 5.13289 -0.000393132 5.00028C-0.000393127 4.86767 0.052285 4.74049 0.146053 4.64672C0.239821 4.55296 0.366998 4.50028 0.499607 4.50028L10.2927 4.50028L6.64586 0.854028C6.55204 0.760207 6.49933 0.63296 6.49933 0.500278C6.49933 0.367596 6.55204 0.240348 6.64586 0.146528C6.73968 0.0527074 6.86692 -2.23385e-07 6.99961 -2.18574e-07C7.13229 -2.13763e-07 7.25954 0.0527075 7.35336 0.146528L11.8534 4.64653C11.8998 4.69296 11.9367 4.74811 11.9619 4.80881C11.987 4.86951 12 4.93457 12 5.00028C12 5.06599 11.987 5.13105 11.9619 5.19175C11.9367 5.25245 11.8998 5.30759 11.8534 5.35403L7.35336 9.85403C7.30692 9.90052 7.25178 9.9374 7.19108 9.96256C7.13038 9.98772 7.06531 10.0007 6.99961 10.0007C6.9339 10.0007 6.86884 9.98772 6.80814 9.96256C6.74744 9.9374 6.69229 9.90052 6.64586 9.85403Z"
      fill="#263238"
    />
  </svg>
</button>

        </div>
        <button
          ref={prevRef}
          className="hidden sm:flex justify-center items-center absolute top-[50px] right-[130px] z-10 w-[46px] h-[46px] duration-300 hover:bg-theme rounded-lg  border-[1px] border-[#ECECEC] group"
        >
          <svg
            className="group-hover:stroke-[#FF8267]"
            width="12"
            height="10"
            viewBox="0 0 12 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.35414 9.85403C5.40063 9.80759 5.43751 9.75245 5.46267 9.69175C5.48784 9.63105 5.50079 9.56599 5.50079 9.50028C5.50079 9.43457 5.48784 9.36951 5.46267 9.30881C5.43751 9.24811 5.40063 9.19296 5.35414 9.14653L1.70727 5.50028L11.5004 5.50028C11.633 5.50028 11.7602 5.4476 11.8539 5.35383C11.9477 5.26006 12.0004 5.13289 12.0004 5.00028C12.0004 4.86767 11.9477 4.74049 11.8539 4.64672C11.7602 4.55296 11.633 4.50028 11.5004 4.50028L1.70727 4.50028L5.35414 0.854028C5.44796 0.760207 5.50067 0.63296 5.50067 0.500278C5.50067 0.367596 5.44796 0.240348 5.35414 0.146528C5.26032 0.0527074 5.13308 -2.23385e-07 5.00039 -2.18574e-07C4.86771 -2.13763e-07 4.74046 0.0527075 4.64664 0.146528L0.146643 4.64653C0.100155 4.69296 0.0632758 4.74811 0.0381137 4.80881C0.0129515 4.86951 2.15697e-07 4.93457 2.18569e-07 5.00028C2.21441e-07 5.06599 0.0129516 5.13105 0.0381137 5.19175C0.0632758 5.25245 0.100155 5.30759 0.146644 5.35403L4.64664 9.85403C4.69308 9.90052 4.74822 9.9374 4.80892 9.96256C4.86962 9.98772 4.93469 10.0007 5.00039 10.0007C5.0661 10.0007 5.13116 9.98772 5.19186 9.96256C5.25256 9.9374 5.30771 9.90052 5.35414 9.85403Z"
              fill="#263238"
            />
          </svg>
        </button>
        <button
          ref={nextRef}
          className="hidden sm:flex justify-center items-center absolute top-[50px] right-[50px] z-10 w-[46px] h-[46px] duration-300 hover:bg-theme rounded-lg  border-[1px] border-[#ECECEC] group"
        >
          <svg
            className="group-hover:stroke-[#FF8267]"
            width="12"
            height="10"
            viewBox="0 0 12 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.64586 9.85403C6.59937 9.80759 6.56249 9.75245 6.53733 9.69175C6.51216 9.63105 6.49921 9.56599 6.49921 9.50028C6.49921 9.43457 6.51216 9.36951 6.53733 9.30881C6.56249 9.24811 6.59937 9.19296 6.64586 9.14653L10.2927 5.50028L0.499607 5.50028C0.366998 5.50028 0.239821 5.4476 0.146053 5.35383C0.052285 5.26006 -0.000393138 5.13289 -0.000393132 5.00028C-0.000393127 4.86767 0.052285 4.74049 0.146053 4.64672C0.239821 4.55296 0.366998 4.50028 0.499607 4.50028L10.2927 4.50028L6.64586 0.854028C6.55204 0.760207 6.49933 0.63296 6.49933 0.500278C6.49933 0.367596 6.55204 0.240348 6.64586 0.146528C6.73968 0.0527074 6.86692 -2.23385e-07 6.99961 -2.18574e-07C7.13229 -2.13763e-07 7.25954 0.0527075 7.35336 0.146528L11.8534 4.64653C11.8998 4.69296 11.9367 4.74811 11.9619 4.80881C11.987 4.86951 12 4.93457 12 5.00028C12 5.06599 11.987 5.13105 11.9619 5.19175C11.9367 5.25245 11.8998 5.30759 11.8534 5.35403L7.35336 9.85403C7.30692 9.90052 7.25178 9.9374 7.19108 9.96256C7.13038 9.98772 7.06531 10.0007 6.99961 10.0007C6.9339 10.0007 6.86884 9.98772 6.80814 9.96256C6.74744 9.9374 6.69229 9.90052 6.64586 9.85403Z"
              fill="#263238"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

interface CardProps {
  img: string;
  name: string;
  title: string;
  rating: number;
  designation: string;
  description: string;
}

const Card: React.FC<CardProps> = ({
  img,
  name,
  designation,
  description,
  title,
  rating,
}) => {
  return (
    <div className=" shadow-allside bg-[#FFFFFF] p-6 font-lexend rounded">
      <h4 className="text-theme text-[16px] font-bold">
        {/* {title} */}
        It was the first time 
I ever sold a property
        </h4>
      <div className="flex gap-2 pt-2">
        {/* {Array(rating)
          .fill(0)
          .map((_, index) => (
            <div key={index} className="text-yellow-400">
              <MaterialSymbolsKidStar />
            </div>
          ))} */}
 <div  className="text-yellow-400">
 <MaterialSymbolsKidStar />
 </div><div  className="text-yellow-400">
 <MaterialSymbolsKidStar />
 </div><div  className="text-yellow-400">
 <MaterialSymbolsKidStar />
 </div><div  className="text-yellow-400">
 <MaterialSymbolsKidStar />
 </div><div  className="text-yellow-400">
 <MaterialSymbolsKidStar />
 </div><div  className="text-yellow-400">
 <MaterialSymbolsKidStar />
 </div>
      </div>
      <p className="text-[14px] text-sub-theme py-4">{description}

      </p>
      <div className="flex gap-3 items-center">
        <img
          src={img}
          alt=""
          className="rounded-full object-contain w-[50px] h-[50px]"
        />
        <div className="font-figtree">
          <h3 className="text-theme text-xl font-bold">{name}</h3>
          <p className="text-sub-theme text-[14px]">{designation}</p>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
