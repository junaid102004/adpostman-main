import React from 'react';
import SubHeading from './SubHeading';
import useFetchApiData from '@/hooks/useFetchApiData';
import { pageAPI } from '@/constant/common';
import Link from 'next/link';

const Classified = () => {

    return (
        <div className="w-full h-[500px] sm:h-[600px] cmd:h-[800px] relative flex justify-center mb-24">

            <div className="w-full h-[50%] px-4 bg-[url('/images/bg-section-bg.png')] bg-no-repeat bg-center bg-cover bg-[#EFEFF1]">
                <div className="mt-20 cmd:mt-[150px] top-[20.1%] pt-10 sm:pt-[60px] cmd:pt-[95px] pb-10 sm:pb-[60px] mx-auto px-3 xl:px-0 bg-white custom-container flex flex-col justify-center items-center rounded-[15px] shadow-customCombined1 ">
                    <div className="mb-[12px] ">
                        <SubHeading
                            text={"How it works"}
                            backgroundColor={"#f2f4f8"}
                            textColor={"#93979A"}
                        />
                    </div>
                    <h4 className="max-w-[754px] font-figtree font-extrabold xs:font-bold md:font-extrabold text-theme text-[20px] leading-[24px]  xs:text-[25px] xs:leading-[28px] cxs:text-[30px] cxs:leading-[33px] sm:text-[40px] sm:leading-[43px] md:text-[45px] md:leading-[48px] cmd:text-[50.77px] cmd:leading-[51.79px] text-center">
                        Get the best classified
                        ads experience with adpostman
                        <span className="text-theme-orange"></span>

                    </h4>
                    <p className="mt-7 sm:mt-[38px] max-w-[418px] text-center text-base leading-[20px] cxs:text-[18px] cxs:leading-[20px] sm:leading-[27px] sm:text-[20px] font-normal sm:font-medium text-[#898B96]">
                        Lorem Ipsum is simply dummy text of the
                        printing and typesetting industry.
                    </p>
                    <div className="w-full flex justify-between cmd:justify-evenly flex-wrap cmd:flex-nowrap gap-y-4 cxs:gap-5 sm:gap-x-20 sm:gap-y-8 cmd:gap-0 mt-10 sm:mt-14 cmd:mt-[62px] sm:px-10">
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

                    {/* <Link href="#" className={` mt-10 sm:mt-14 cmd:mt-[75px] w-full cxs:w-auto`}>
                        <div className="w-full cxs:w-[239px] h-[50.01px] flex items-center justify-center bg-theme rounded-[8.62px] ">
                            <span className=" flex items-center ml-3.5 pl-10 text-center rounded-[8.62px]  w-full h-full text-[14.45px] text-theme-orange overflow-hidden font-medium relative">
                                View all
                                <div className="flex items-center pl-3.5 bg-[#4F6679] w-[55px] h-[65px] absolute -right-[3px] -top-[5px] rotate-[375deg] text-[24.12px]">
                                    <b className="font-medium -rotate-12">
                                        <svg
                                            width="12"
                                            height="10"
                                            viewBox="0 0 12 10"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M6.64603 9.85337C6.59954 9.80693 6.56267 9.75179 6.53751 9.6911C6.51234 9.6304 6.49939 9.56534 6.49939 9.49964C6.49939 9.43394 6.51234 9.36888 6.53751 9.30818C6.56267 9.24749 6.59954 9.19235 6.64603 9.14591L10.2928 5.49991L0.499984 5.49991C0.367379 5.49991 0.240206 5.44723 0.146441 5.35347C0.052676 5.25971 -2.24351e-07 5.13254 -2.18554e-07 4.99994C-2.12758e-07 4.86734 0.052676 4.74017 0.146441 4.64641C0.240207 4.55265 0.367379 4.49998 0.499984 4.49998L10.2928 4.49998L6.64603 0.85397C6.55221 0.760156 6.49951 0.632917 6.49951 0.500244C6.49951 0.367571 6.55221 0.240332 6.64603 0.146518C6.73985 0.0527039 6.86709 -2.23378e-07 6.99977 -2.18567e-07C7.13245 -2.13756e-07 7.25969 0.0527039 7.35351 0.146518L11.8534 4.64622C11.8998 4.69265 11.9367 4.74779 11.9619 4.80849C11.987 4.86918 12 4.93424 12 4.99994C12 5.06565 11.987 5.1307 11.9619 5.1914C11.9367 5.25209 11.8998 5.30724 11.8534 5.35367L7.35351 9.85337C7.30707 9.89985 7.25193 9.93673 7.19123 9.96189C7.13054 9.98705 7.06548 10 6.99977 10C6.93406 10 6.869 9.98705 6.80831 9.96189C6.74761 9.93673 6.69247 9.89985 6.64603 9.85337Z"
                                                fill="#FF8267"
                                            />
                                        </svg>
                                    </b>
                                </div>
                            </span>
                        </div>
                    </Link> */}

                </div>
            </div>

        </div>
    );
}

export default Classified;
