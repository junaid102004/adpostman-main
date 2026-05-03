// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import { RxDashboard } from "react-icons/rx";
// import CommonBanner from "@/components/home/CommonBanner";
// import FilterSearching from "@/components/home/FilterSearching";
// import CategoryList from "@/components/common/CategoryList";
// import FeatureAdCard from "@/components/common/FeatureAdCard";
// import { RivetIconsMagnifyingGlass } from "@/icons/RivetIconsMagnifyingGlass";
// import TagsListButton from "@/components/common/TagsListButton";
// import GreyButton from "@/components/common/GreyButton";
// import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
// import OrangeButton from "@/components/common/OrangeButton";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
// import "swiper/css/effect-fade";
// import "swiper/css/pagination";
// import BusinessCard from "@/components/common/BusinessCard";
// import AxiosHelper from "@/helper/AxiosHelper";
// import { Ad, Business } from "@/interfaces/common.interface";
// import Skeleton from "react-loading-skeleton";
// import moment from "moment";
// import LoadingPlaceholder from "@/components/common/LoadingPlaceholder";
// import CustomSelect from "@/components/inputFields/CustomSelect";
// import { AdsCard } from "@/components/home/FeatureAdss";
// import { pageAPI } from "@/constant/common";
// import useFetchApiData from "@/hooks/useFetchApiData";

// interface SubSubCategory {
//   name: string;
// }

// interface SubCategory {
//   name: string;
//   subSubcategories?: SubSubCategory[];
// }

// interface Category {
//   name: string;
//   subcategories?: SubCategory[];
// }

// interface Location {
//   name: string;
//   subLocations?: SubLocation[];
// }

// interface SubLocation {
//   name: string;
//   subSubLocations?: SubSubCategory[];
// }


// // Example categories with conditional subcategories and sub-subcategories
// const categories: Category[] = [
//   {
//     name: "All (5000)",
//     subcategories: [
//       {
//         name: "Subcategory 1.1",
//         subSubcategories: [
//           { name: "SubSubcategory 1.1.1" },
//           { name: "SubSubcategory 1.1.2" },
//         ],
//       },
//       {
//         name: "Subcategory 1.2",
//       },
//     ],
//   },
//   {
//     name: "Spa (20000)",
//     subcategories: [
//       { name: "SubSubcategory 1.1.1" },
//       { name: "SubSubcategory 1.1.2" },
//     ],
//   },
//   {
//     name: "Salon (20000)",
//     subcategories: [
//       { name: "SubSubcategory 1.1.1" },
//       { name: "SubSubcategory 1.1.2" },
//     ],
//   },
//   {
//     name: "Bar (20000)",
//     subcategories: [
//       { name: "SubSubcategory 1.1.1" },
//       { name: "SubSubcategory 1.1.2" },
//     ],
//   },
//   {
//     name: "Cafe (20000)",
//     subcategories: [
//       { name: "SubSubcategory 1.1.1" },
//       { name: "SubSubcategory 1.1.2" },
//     ],
//   },
//   {
//     name: "IT Hub (20000)",
//     subcategories: [
//       { name: "SubSubcategory 1.1.1" },
//       { name: "SubSubcategory 1.1.2" },
//     ],
//   },
//   {
//     name: "Spa (20000)",
//     subcategories: [
//       { name: "SubSubcategory 1.1.1" },
//       { name: "SubSubcategory 1.1.2" },
//     ],
//   },
//   {
//     name: "Salon (20000)",
//     subcategories: [
//       { name: "SubSubcategory 1.1.1" },
//       { name: "SubSubcategory 1.1.2" },
//     ],
//   },
//   {
//     name: "Bar (20000)",
//     subcategories: [
//       { name: "SubSubcategory 1.1.1" },
//       { name: "SubSubcategory 1.1.2" },
//     ],
//   },
//   {
//     name: "Cafe (20000)",
//     subcategories: [
//       { name: "SubSubcategory 1.1.1" },
//       { name: "SubSubcategory 1.1.2" },
//     ],
//   },
//   {
//     name: "IT Hub (20000)",
//     subcategories: [
//       { name: "SubSubcategory 1.1.1" },
//       { name: "SubSubcategory 1.1.2" },
//     ],
//   },
//   {
//     name: "Spa (20000)",
//     subcategories: [
//       { name: "SubSubcategory 1.1.1" },
//       { name: "SubSubcategory 1.1.2" },
//     ],
//   },
//   {
//     name: "Salon (20000)",
//     subcategories: [
//       { name: "SubSubcategory 1.1.1" },
//       { name: "SubSubcategory 1.1.2" },
//     ],
//   },
//   {
//     name: "Bar (20000)",
//     subcategories: [
//       { name: "SubSubcategory 1.1.1" },
//       { name: "SubSubcategory 1.1.2" },
//     ],
//   },
//   {
//     name: "Cafe (20000)",
//     subcategories: [
//       { name: "SubSubcategory 1.1.1" },
//       { name: "SubSubcategory 1.1.2" },
//     ],
//   },
//   {
//     name: "IT Hub (20000)",
//     subcategories: [
//       { name: "SubSubcategory 1.1.1" },
//       { name: "SubSubcategory 1.1.2" },
//     ],
//   },
// ];

// const locations: Location[] = [
//   {
//     name: "All (5000)",
//     subLocations: [
//       {
//         name: "Sub All",
//         subSubLocations: [
//           { name: "Sub All 1.1.1" },
//           { name: "Sub All 1.1.2" },
//         ],
//       },
//       {
//         name: "Subll 1.2",
//       },
//     ],
//   },
//   {
//     name: "India (20000)",
//     subLocations: [
//       { name: "Rajasthan" },
//       { name: "Punjab" },
//     ],
//   },
//   {
//     name: "China",
//     subLocations: [
//       { name: "SubSubChina 1.1.1" },
//       { name: "SubSubChina 1.1.2" },
//     ],
//   },
//   {
//     name: "USA (20000)",
//     subLocations: [
//       { name: "SubSubUSA 1.1.1" },
//       { name: "SubSubUSA 1.1.2" },
//     ],
//   },
//   {
//     name: "UK (20000)",
//     subLocations: [
//       { name: "UK 1.1.1" },
//       { name: "UK 1.1.2" },
//     ],
//   },
//   {
//     name: "Canada (20000)",
//     subLocations: [
//       { name: "Sub Canada" },
//       { name: "Sub Canada" },
//     ],
//   },
//   {
//     name: "UAE (20000)",
//     subLocations: [
//       { name: "Sub UAE 1.1.1" },
//       { name: "Sub UAE 1.1.2" },
//     ],
//   },
//   {
//     name: "Punjab (20000)",
//     subLocations: [
//       { name: "Chandigarh" },
//       { name: "Ludhiyana" },
//     ],
//   },
//   {
//     name: "Nigeria (20000)",
//     subLocations: [
//       { name: "Sub Nigeria" },
//       { name: "Sub Nigeria" },
//     ],
//   },
//   {
//     name: "Delhi (20000)",
//     subLocations: [
//       { name: "Kapaseda" },
//       { name: "Smalaka" },
//     ],
//   },
//   {
//     name: "Australia",
//     subLocations: [
//       { name: "Sub Nigeria" },
//       { name: "Sub Nigeria" },
//     ],
//   },
// ];

// const page = () => {
  
//   const { data: bannerData, loading: bannerLoading, error: bannerError, isActive:cateActive } = useFetchApiData<any>({pageAPI:pageAPI?.allbusiness1, type:'banner'});
//   useEffect(() => {
//     // console.log("login data",bannerData);
//     // console.log("data",bannerData);
//     // console.log("Image URL: ", bannerData?.[0]?.image);
  
//   })
//   const prevRef = useRef(null);
//   const nextRef = useRef(null);
//   const [inputValue, setInputValue] = useState<string>("");
//   const [featureAds, setFeatureAds] = useState<Ad[]>([]);
//   const [businesses, setBusinesses] = useState<Business[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [isKeyword, setIsKeyword] = useState<string>("");
//   const [isCategory, setIsCategory] = useState<number | null>(null);
//   const [isLocation, setIsLocation] = useState<number | null>(null);

//   const handleSearch = async () => {
//     setLoading(true);
//     try {
//       const { data } = await AxiosHelper.getData(
//         `/all-businesses?keyword=${isKeyword}&category=${isCategory}&location=${isLocation}`
//       );
//       setBusinesses(data?.data);
//     } catch (error) {
//       console.error("Error details:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleKeyword = (keyword: string) => setIsKeyword(keyword);
//   const handleCategory = (category: number | null) => setIsCategory(category);
//   const handleLocation = (location: number | null) => setIsLocation(location);



//   useEffect(() => {
//     handleSearch();
//   }, []);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const { data } = await AxiosHelper.getData("advertisements/featured");
//         setFeatureAds(data?.data);
//       } catch (error) {
//         console.error("Error fetching featured advertisements:", error);
//       }
//     };

//     fetchData();
//   }, []);

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setInputValue(e.target.value);
//   };
//   return (
//     <div>
//     {/* <CommonBanner
//   image={bannerData?.[0]?.image} 
//   type={1}
//   firstHeadingText={{
//     text: bannerData?.[0]?.title || "Default Title", // Fallback to a default value
//     color: "#3A4E5F", 
//   }}
// /> */}
// <CommonBanner pageAPI={pageAPI?.business2} />
  
//       <section>
//         <FilterSearching
//           onSearch={handleSearch}
//           handleKeyword={handleKeyword}
//           handleCategory={handleCategory}
//           handleLocation={handleLocation}
//         />
//       </section>

//       <div className="section-gap custom-container mx-auto pl-3 xl:pl-0 pr-3 md:pr-0">
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 pb-3 md:pr-3 xl:pr-0 cmb-3 border-b border-b-[#ECECEC]">
//           <div className="text-theme font-extrabold font-figtree text-[20px] md:text-[28px]">
//             Showing 20,000 Results
//           </div>
//           <div className="flex items-center justify-start sm:justify-end gap-2 sm:gap-0 w-full sm:w-[400px]">
//             <span className="text-[15px] md:text-[16px] font-semibold text-theme whitespace-nowrap">
//               Sort By :{" "}
//             </span>
//             <div className="w-[150px] md:w-[170px]">
//               <CustomSelect
//                 options={[
//                   {
//                     label: "Most Relevant",
//                     value: "Most Relevant"
//                   },
//                   {
//                     label: "Newest First",
//                     value: "Newest First"
//                   }
//                 ]}
//                 arrowRight={"right-1.5 sm:right-0"}
//                 parentClass="sm:ml-3 bg-[#f0f1f5] pl-1.5 sm:pl-3 py-1.5 text-theme rounded-md text-sm md:text-base"
//                 placeholder="Most Relevant"
//               />
//             </div>
//             <div className="w-[37px] h-[37px] rounded-md bg-[#F2F4F8] xs:ml-5 flex justify-center items-center">
//               <RxDashboard className="text-2xl text-theme-orange" />
//             </div>
//             <div className="w-[37px] h-[37px] rounded-md bg-[#F2F4F8] p-1 xs:ml-2 flex justify-center items-center">
//               <svg width="25" height="18" viewBox="0 0 25 18" fill="none" xmlns="http://www.w3.org/2000/svg">
//                 <path d="M2.06348 1.79944H23.1416M2.06348 8.82548H23.1416M2.06348 15.8515H23.1416" stroke="#3A4E5F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
//               </svg>
//             </div>
//           </div>
//         </div>
//         <div className="flex flex-row-reverse justify-between flex-wrap items-center mt-3 mb-4 md:pr-3 xl:pr-0 ">
//           <div className="hidden md:block text-theme bg-[#F2F4F8] max-w-[250px] cmd:max-w-[300px] lg:max-w-[330px] w-full font-lexend rounded-lg text-center p-1.5 font-medium text-[19px]">
//             Business Filters
//           </div>
//           <div className="w-full md:w-auto font-lexend flex justify-between md:justify-normal gap-x-0.5 xs:gap-x-2.5">
//             <div className="text-[15px] cxs:text-[17px] font-semibold bg-[#F2F4F8] rounded-md text-sub-theme py-1.5 px-3 xs:px-5 mr-4">
//               <span className="font-medium text-theme">Category : </span> All
//             </div>
//             <div className="text-[15px] cxs:text-[17px] font-semibold bg-[#F2F4F8] rounded-md text-sub-theme py-1.5 px-3 xs:px-5">
//               <span className="font-medium text-theme">Location : </span> All
//             </div>
//           </div>
//         </div>
//         <div className="flex flex-col md:flex-row w-full gap-5 cmd:gap-8 mt-8">
//           <div className="w-full">
//             {/* <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-2 xl:grid-cols-3  gap-x-3 gap-y-9">
//               {loading ? (
//                 <>
//                   {[...Array(9)].map((_, i) => (
//                     <LoadingPlaceholder key={i} />
//                   ))}
//                 </>
//               ) : (
//                 businesses?.map((business, index) => (
//                   <BusinessCard business={business} key={index} rounded={"rounded"} />
//                 ))
//               )}
//             </div> */}
//             <div className="text-center mt-5">
//               <GreyButton text="More Ads" />
//             </div>
//             <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 mt-20">
//               <div className="px-2 py-6 md:p-8 rounded-xl shadow-allside text-center">
//                 <h3 className="text-theme text-[20px] cxs:text-[24px] font-bold font-figtree">
//                   Post Your Ads
//                 </h3>
//                 <button className="bg-theme text-theme-orange hover:bg-theme-orange hover:text-white py-2 px-8  rounded-lg mt-4 font-figtree">
//                   Post Your Ads
//                 </button>
//               </div>
//               <div className="px-2 py-6 md:p-8 rounded-xl shadow-allside text-center">
//                 <h3 className="text-theme text-[20px] cxs:text-[24px] font-bold font-figtree">
//                   List your business
//                 </h3>
//                 <button className="bg-theme text-theme-orange hover:bg-theme-orange hover:text-white py-2 px-8  rounded-lg mt-4 font-figtree">
//                   Post Your Ads
//                 </button>
//               </div>
//             </div>
//           </div>
//           <div className="max-w-full md:max-w-[250px] cmd:max-w-[300px] lg:max-w-[330px] w-full gap-4 md:gap-0 flex flex-col sm:flex-row md:block">
//             <div>
//               <CategoryList headingCatgories="Categories" headingLocation="Location" categories={categories} locations={locations} />
//             </div>

//             {/* Section */}
//             <div className="bg-theme-light-blue md:mr-3 xl:mr-0 px-5 py-8 rounded-[12px] mt-6 sm:mt-10 md:mt-12 w-full sm:w-1/2 md:w-auto">
//               <div className="border border-theme border-solid px-4 py-2 text-theme text-center font-bold font-figtree text-[18px] rounded-lg mb-5">
//                 Ad Tags
//               </div>
//               <div className="relative  flex items-center bg-white font-figtree text-[18px] rounded-lg px-3 mb-10">
//                 <RivetIconsMagnifyingGlass />
//                 <input
//                   type="text"
//                   value={inputValue}
//                   onChange={handleInputChange}
//                   className="w-full py-2 px-4  text-gray-700 rounded-lg outline-none"
//                   placeholder="Search Tags"
//                 />
//               </div>

//               <TagsListButton />
//             </div>

//             {/* End Section */}
//             <div className="mt-6 sm:mt-10 md:mt-5 sm:mr-3 xl:mr-0 rounded-[12px] w-full sm:w-1/2 md:w-auto">
//               <img
//                 src="/images/adPoster.png"
//                 alt="adPoster"
//                 className="w-full"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Feature Business Section */}
//         <div className="md:pr-3 mt-10 sm:mt-0">
//           <div className="flex items-start sm:items-center justify-between gap-4 sm:gap-0 flex-col sm:flex-row">
//             <h3 className="font-figtree font-bold text-[28px] text-theme mt-5 sm:mt-[40px]">
//               Featured Ads
//             </h3>
//             <OrangeButton text="View All" />
//           </div>
//           <div className="relative slider-container my-5 sm:my-10">
//             {/* <Swiper
//               slidesPerView={1}
//               effect={"Cards"}
//               autoplay={true}
//               speed={2000}
//               loop={true}
//               spaceBetween={0}
//               modules={[Autoplay, EffectFade, Navigation, Pagination]}
//               onInit={(swiper: any) => {
//                 swiper.params.navigation.prevEl = prevRef.current;
//                 swiper.params.navigation.nextEl = nextRef.current;
//                 swiper.navigation.init();
//                 swiper.navigation.update();
//               }}
//               breakpoints={{
//                 640: {
//                   slidesPerView: 2,
//                   slidesPerGroup: 2,
//                 },
//               }}
//               className="mySwiper"
//             >
//               {featureAds?.length > 0 ? (
//                 featureAds?.map((ad, index) => (
//                   <SwiperSlide key={index} className="px-2 sm:px-3 py-3">
//                     <div>
//                       <Card ad={ad} index={index} />
//                     </div>
//                   </SwiperSlide>
//                 ))
//               ) : (
//                 <div className="flex justify-between gap-4">
//                   <Skeleton height={150} width={400} />
//                   <Skeleton height={150} width={400} />
//                 </div>
//               )}
//             </Swiper> */}
//             <div className="absolute w-full top-2/4 translate-y-[-100%] cmd:translate-y-[-80%] z-10 flex justify-between mt-4">
//               <div className="relative w-full flex justify-between">
//                 <button
//                   ref={prevRef}
//                   className="prev-button absolute left-0 xl:translate-x-[-100%] translate-y-[-100%] sm:translate-y-[-100%] w-[46px] h-[46px] flex justify-center items-center duration-300 hover:bg-theme rounded-lg  border-[1px] border-[#ECECEC] group p-2"
//                 >
//                   <svg
//                     className="group-hover:stroke-[#FF8267]"
//                     width="12"
//                     height="10"
//                     viewBox="0 0 12 10"
//                     fill="none"
//                     xmlns="http://www.w3.org/2000/svg"
//                   >
//                     <path
//                       d="M5.35414 9.85403C5.40063 9.80759 5.43751 9.75245 5.46267 9.69175C5.48784 9.63105 5.50079 9.56599 5.50079 9.50028C5.50079 9.43457 5.48784 9.36951 5.46267 9.30881C5.43751 9.24811 5.40063 9.19296 5.35414 9.14653L1.70727 5.50028L11.5004 5.50028C11.633 5.50028 11.7602 5.4476 11.8539 5.35383C11.9477 5.26006 12.0004 5.13289 12.0004 5.00028C12.0004 4.86767 11.9477 4.74049 11.8539 4.64672C11.7602 4.55296 11.633 4.50028 11.5004 4.50028L1.70727 4.50028L5.35414 0.854028C5.44796 0.760207 5.50067 0.63296 5.50067 0.500278C5.50067 0.367596 5.44796 0.240348 5.35414 0.146528C5.26032 0.0527074 5.13308 -2.23385e-07 5.00039 -2.18574e-07C4.86771 -2.13763e-07 4.74046 0.0527075 4.64664 0.146528L0.146643 4.64653C0.100155 4.69296 0.0632758 4.74811 0.0381137 4.80881C0.0129515 4.86951 2.15697e-07 4.93457 2.18569e-07 5.00028C2.21441e-07 5.06599 0.0129516 5.13105 0.0381137 5.19175C0.0632758 5.25245 0.100155 5.30759 0.146644 5.35403L4.64664 9.85403C4.69308 9.90052 4.74822 9.9374 4.80892 9.96256C4.86962 9.98772 4.93469 10.0007 5.00039 10.0007C5.0661 10.0007 5.13116 9.98772 5.19186 9.96256C5.25256 9.9374 5.30771 9.90052 5.35414 9.85403Z"
//                       fill="#263238"
//                     />
//                   </svg>
//                 </button>
//                 <button
//                   ref={nextRef}
//                   className="next-button absolute right-0 xl:translate-x-[100%] translate-y-[-100%] sm:translate-y-[-100%] w-[46px] h-[46px] flex justify-center items-center duration-300  hover:bg-theme rounded-lg  border-[1px] border-[#ECECEC] group p-2"
//                 >
//                   <svg
//                     className="group-hover:stroke-[#FF8267]"
//                     width="12"
//                     height="10"
//                     viewBox="0 0 12 10"
//                     fill="none"
//                     xmlns="http://www.w3.org/2000/svg"
//                   >
//                     <path
//                       d="M6.64586 9.85403C6.59937 9.80759 6.56249 9.75245 6.53733 9.69175C6.51216 9.63105 6.49921 9.56599 6.49921 9.50028C6.49921 9.43457 6.51216 9.36951 6.53733 9.30881C6.56249 9.24811 6.59937 9.19296 6.64586 9.14653L10.2927 5.50028L0.499607 5.50028C0.366998 5.50028 0.239821 5.4476 0.146053 5.35383C0.052285 5.26006 -0.000393138 5.13289 -0.000393132 5.00028C-0.000393127 4.86767 0.052285 4.74049 0.146053 4.64672C0.239821 4.55296 0.366998 4.50028 0.499607 4.50028L10.2927 4.50028L6.64586 0.854028C6.55204 0.760207 6.49933 0.63296 6.49933 0.500278C6.49933 0.367596 6.55204 0.240348 6.64586 0.146528C6.73968 0.0527074 6.86692 -2.23385e-07 6.99961 -2.18574e-07C7.13229 -2.13763e-07 7.25954 0.0527075 7.35336 0.146528L11.8534 4.64653C11.8998 4.69296 11.9367 4.74811 11.9619 4.80881C11.987 4.86951 12 4.93457 12 5.00028C12 5.06599 11.987 5.13105 11.9619 5.19175C11.9367 5.25245 11.8998 5.30759 11.8534 5.35403L7.35336 9.85403C7.30692 9.90052 7.25178 9.9374 7.19108 9.96256C7.13038 9.98772 7.06531 10.0007 6.99961 10.0007C6.9339 10.0007 6.86884 9.98772 6.80814 9.96256C6.74744 9.9374 6.69229 9.90052 6.64586 9.85403Z"
//                       fill="#263238"
//                     />
//                   </svg>
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//         {/* Feature Business Section End */}
//         <div className="md:pr-3 xl:pr-0">
//           <NewsLetterSubscribe />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default page;

// const Card = ({ ad, index }: { ad: Ad, index: any }) => {
//   return (
//     <div className="relative rounded-[7.88px] shadow-allside overflow-hidden flex flex-col lg:flex-row mx-auto  gap-3">
//       <div className="absolute top-2 left-0 px-1.5 py-[2px] rounded-[1.2px] bg-[#FF8267CC] text-[#fff] text-[8px] font-medium">
//         Featured
//       </div>
//       <img
//         src={ad?.image}
//         alt="feature ads"
//         className="rounded-none lg:rounded-l-[8px] max-h-[200px] lg:max-w-[50%] w-full"
//       />
//       <div className="flex flex-col justify-center items-start pb-2 lg:pt-4 lg:pb-4 pl-4 sm:pl-2 lg:pl-0.5 pr-1 xl:pr-4">
//         <h3 className="font-figtree text-[#2f3b45] tracking-[-1%]  font-extrabold text-[16px] ">
//           {ad?.label}
//         </h3>
//         <span className="my-2 text-nowrap text-[12px] text-theme bg-[#F2F4F8]  py-0.5 px-3 text-center rounded md:rounded-md">
//           {ad?.category_name}
//         </span>
//         <div className="flex flex-col gap-[5px] ">
//           <div className="flex items-center gap-[5px]">
//             <span className="w-[14px] h-[14px] flex items-center justify-center">
//               <svg
//                 viewBox="0 0 19 22"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   d="M2.77489 3.42302C4.55152 1.73395 6.96116 0.785034 9.47371 0.785034C11.9863 0.785034 14.3959 1.73395 16.1725 3.42302C17.9492 5.1121 18.9473 7.40298 18.9473 9.79169C18.9473 12.1804 17.9492 14.4713 16.1725 16.1604L14.8811 17.3747C13.9294 18.2622 12.6942 19.4042 11.1753 20.8006C10.7188 21.2202 10.1087 21.4548 9.47371 21.4548C8.83872 21.4548 8.22857 21.2202 7.77208 20.8006L3.97386 17.2878C3.49587 16.8424 3.09621 16.4665 2.77489 16.1604C1.89514 15.324 1.19729 14.3312 0.721172 13.2384C0.245055 12.1457 0 10.9745 0 9.79169C0 8.60891 0.245055 7.43771 0.721172 6.34497C1.19729 5.25223 1.89514 4.25935 2.77489 3.42302ZM15.0182 4.51946C14.2899 3.82717 13.4254 3.27803 12.4739 2.90339C11.5224 2.52875 10.5026 2.33595 9.47278 2.336C8.44293 2.33605 7.42317 2.52894 6.47173 2.90367C5.52029 3.2784 4.6558 3.82762 3.92762 4.51998C3.19944 5.21234 2.62183 6.03428 2.22777 6.93886C1.83371 7.84344 1.63092 8.81296 1.63097 9.79206C1.63102 10.7712 1.83391 11.7407 2.22807 12.6452C2.62222 13.5497 3.19992 14.3716 3.92817 15.0639L5.54711 16.5824C6.43782 17.4106 7.55774 18.445 8.90686 19.6855C9.05899 19.8252 9.26222 19.9033 9.47371 19.9033C9.6852 19.9033 9.88843 19.8252 10.0406 19.6855L13.7343 16.2721C14.2457 15.7956 14.6736 15.3928 15.0182 15.0639C16.4886 13.6659 17.3147 11.7698 17.3147 9.79273C17.3147 7.81566 16.4886 5.91956 15.0182 4.52153M9.47371 6.97197C9.90263 6.97197 10.3274 7.05229 10.7236 7.20834C11.1199 7.3644 11.48 7.59312 11.7832 7.88147C12.0865 8.16981 12.3271 8.51213 12.4913 8.88887C12.6554 9.26561 12.7399 9.6694 12.7399 10.0772C12.7399 10.485 12.6554 10.8887 12.4913 11.2655C12.3271 11.6422 12.0865 11.9845 11.7832 12.2729C11.48 12.5612 11.1199 12.79 10.7236 12.946C10.3274 13.1021 9.90263 13.1824 9.47371 13.1824C8.61793 13.1675 7.80248 12.8339 7.2028 12.2533C6.60312 11.6727 6.26714 10.8914 6.26714 10.0777C6.26714 9.26396 6.60312 8.48274 7.2028 7.90211C7.80248 7.32149 8.61793 6.98786 9.47371 6.97301M9.47371 8.52458C9.0403 8.52458 8.62464 8.68826 8.31817 8.97963C8.0117 9.27099 7.83953 9.66616 7.83953 10.0782C7.83953 10.4903 8.0117 10.8854 8.31817 11.1768C8.62464 11.4682 9.0403 11.6319 9.47371 11.6319C9.89968 11.6214 10.3045 11.4532 10.6019 11.1631C10.8993 10.8729 11.0657 10.4838 11.0657 10.0787C11.0657 9.67362 10.8993 9.28454 10.6019 8.99441C10.3045 8.70428 9.89968 8.53606 9.47371 8.52561"
//                   fill="#FF8267"
//                 />
//               </svg>
//             </span>
//             <p className="text-[10px]  text-[#6F6D6D]">
//               {ad?.city_name}, {ad?.state_name}, {ad?.country_name}
//             </p>
//           </div>
//           <div className="flex items-center gap-[5px]">
//             <span className="w-[14px] h-[14px] flex items-center justify-center">
//               <svg
//                 width="23"
//                 height="23"
//                 viewBox="0 0 23 23"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   d="M11.3349 1.36023C5.62917 1.36023 1 5.98939 1 11.6951C1 17.4008 5.62917 22.03 11.3349 22.03C17.0406 22.03 21.6698 17.4008 21.6698 11.6951C21.6698 5.98939 17.0406 1.36023 11.3349 1.36023Z"
//                   stroke="#FF8267"
//                   strokeWidth="1.72248"
//                   strokeMiterlimit="10"
//                 />
//                 <path
//                   d="M11.335 4.80505V12.5562H16.5024"
//                   stroke="#FF8267"
//                   strokeWidth="1.72248"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 />
//               </svg>
//             </span>
//             <p className="text-[12px]  text-[#6F6D6D]">
//               {moment(ad?.created_at).fromNow()}
//             </p>
//           </div>
//         </div>
//         <h4 className="mt-2.5 font-medium text-[12px] text-theme-orange ">
//           ${ad?.price} {ad?.price_type === 1 ? "(Fixed)" : "(Percentage)"}
//         </h4>
//       </div>
//     </div>
//   );
// };
