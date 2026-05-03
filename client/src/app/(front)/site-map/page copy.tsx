// "use client";

// import React, { useState, useEffect, useCallback } from "react";
// // import { Tree, TreeNode } from "react-organizational-chart";
// import Link from "next/link";
// import CommonBanner from "@/components/home/CommonBanner";
// import SubHeading from "@/components/home/SubHeading";
// import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe";
// import CourseInfo from "@/components/common/CourseInfo";
// import ClientFeedback from "@/components/common/ClientFeedback";

// const containerStyles = {
//   width: "100vw",
//   height: "100vh",
// };

// type Translate = {
//   x: number;
//   y: number;
// };

// const useCenteredTree = (): [
//   Translate,
//   (containerElem: HTMLDivElement | null) => void
// ] => {
//   const [translate, setTranslate] = useState<Translate>({ x: 0, y: 0 });

//   const containerRef = useCallback((containerElem: HTMLDivElement | null) => {
//     if (containerElem !== null) {
//       const { width, height } = containerElem.getBoundingClientRect();
//       setTranslate({ x: width / 2, y: height / 2 });
//     }
//   }, []);

//   return [translate, containerRef];
// };

// interface TreeNode {
//   name: string;
//   children?: TreeNode[];
// }

// const treeData: TreeNode[] = [
//   {
//     name: "Home",
//     children: [
//       { name: "About us" },
//       { name: "Contact us" },
//       { name: "Privacy Policy" },
//       { name: "Terms of Service" },
//       { name: "Login" },
//       {
//         name: "Ads",
//         children: [{ name: "Home" }, { name: "Home" }],
//       },
//       {
//         name: "Categories",
//         children: [{ name: "Home" }],
//       },
//       {
//         name: "Location",
//         children: [{ name: "Home" }],
//       },
//       {
//         name: "Blog",
//         children: [{ name: "Home" }],
//       },
//       {
//         name: "Business",
//         children: [{ name: "Home" }],
//       },
//     ],
//   },
// ];

// const renderRectSvgNode = ({ nodeDatum }: any) => (
//   <g>
//     <rect
//       width="40"
//       height="40"
//       x="-20"
//       y="-20"
//       fill="#6366F1"
//       stroke="#E0E0E0"
//       strokeWidth={1}
//       rx={5}
//       ry={5}
//     />
//     <text
//       x="0"
//       y="5"
//       textAnchor="middle"
//       alignmentBaseline="middle"
//       fill="white"
//       fontSize="12"
//       style={{ pointerEvents: "none" }}
//     >
//       {nodeDatum.name}
//     </text>
//   </g>
// );

// const page = () => {
//   const [translate, containerRef] = useCenteredTree();

//   return (
//     <div>
//       <CommonBanner
//         image={"helpCenterCommonBanner.png"}
//         firstHeadingText={{ text: "", color: "#3A4E5F" }}
//         lastHeadingText={{ text: "Site Map", color: "#FF8267" }}
//       />
//       <div className="custom-container mx-auto">
//         <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 py-20 sm:py-28">
//           <div className="mb-5">
//             <SubHeading
//               text={"How it works"}
//               backgroundColor={"#f2f4f8"}
//               textColor={"#93979a"}
//             />
//           </div>
//           <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
//             Site <span className="text-theme-orange">Map</span>
//           </h3>
//           <p className="font-medium text-base sm:text-[20px] text-theme mt-4 text-center px-0.5 md:px-0">
//             Lorem Ipsum is simply dummy text of the printing and typesetting
//             industry.
//           </p>
//         </div>

//         <div className="flex justify-center items-center min-h-screen bg-gray-100">
//           <div style={{ width: "100%", height: "100vh" }} ref={containerRef}>
           
//           </div>
//         </div>

//         <div className="">
//           {/* Advertise Your Business */}
//           <div className="mb-12">
//             <div className="bg-theme-light-blue p-10 rounded-[12px]">
//               <h3 className="text-center text-3xl sm:text-5xl lg:text-[32px] leading-10 font-figtree font-extrabold  text-theme mb-6">
//                 Advertise Your{" "}
//                 <span className="text-theme-orange">Business</span>
//               </h3>
//             </div>
//           </div>

//           {/* Free Course & what our users say */}
//           <div className="mb-12">
//             <CourseInfo />
//             <ClientFeedback />
//           </div>

//           {/*  */}
//           <NewsLetterSubscribe />
//           {/*  */}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default page;
