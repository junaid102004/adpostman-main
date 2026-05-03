import React from 'react';
import SubHeading from './SubHeading';
import useFetchApiData from '@/hooks/useFetchApiData';
import { pageAPI } from '@/constant/common';
import Image from 'next/image';
import Link from 'next/link';

const FeedBack2 = () => {
    const { data: bannerData, loading: bannerLoading, error: bannerError, isActive } = useFetchApiData<any>({pageAPI:pageAPI?.home14, type:'banner'});

    if (!isActive) {
        return null;
    }

    if (bannerLoading) {
        return <SkeletonLoader />;
    }

    if (bannerError) {
        return <ErrorDisplay message={bannerError} />;
    }

    return (
        <>
            {bannerData?.map((banner: any, index: number) => (
                <div key={index} className="section-gap px-3 xl:px-0">
                    <div className="custom-container mx-auto flex gap-10 lg:gap-24 flex-col-reverse cmd:flex-row  lg:justify-between  ">
                        <div className="max-w-[515px] w-full mx-auto relative lg:mx-0 h-[350px] sm:h-[400px] lg:h-[477px]">
                            <img
                                src={banner?.image}
                        
                                className='object-contain'
                                alt=""
                            />
                        </div>
                        <div className="flex flex-col mt-6">
                            <div className="mb-[19px] mx-auto cmd:mx-0">
                                <SubHeading
                                    text={banner?.tag}
                                    backgroundColor={"#e3e3e3"}
                                    textColor={"#93979A"}
                                />
                            </div>
                            <h3 className="text-center cmd:text-left w-full cmd:max-w-[490px] text-3xl cxs:text-4xl sm:text-5xl lg:text-[40px] lg:leading-[45px] xl:text-[55.9px] xl:leading-[67.08px] font-figtree capitalize font-extrabold tracking-[-1%]  text-theme mb-5">
                                {banner?.title.split(' ').map((word: string, index: number) =>
                                    word.startsWith('{') && word.endsWith('}') ? (
                                        <span key={index} className="text-theme-orange">{word.slice(1, -1)}</span>
                                    ) : (
                                        <span key={index}> {word} </span>
                                    )
                                )}
                            </h3>
                            <p className="text-center cmd:text-left font-figtree font-semibold w-full cmd:max-w-[520px] text-[12px] cxs:text-[14px] sm:text-[16.97px] text-[#777A7D] mb-[30px]">
                                {banner?.short_description}
                            </p>
                            <div className="flex items-center justify-between cxs:justify-center cmd:justify-start cxs:gap-14">
                                {banner?.button1?.text?.trim() && (
                                    <Link href={banner?.button1?.url}>
                                        <div className="w-[145px] cxs:w-[190px] h-[36px] cxs:h-[48.73px] flex items-center bg-[#ff8267] rounded-[7.50px] ">
                                            <span className="flex items-center ml-2 cxs:ml-3.5 text-center rounded-[4.78px]  w-full h-full text-[11px] cxs:text-[14.45px] capitalize text-theme overflow-hidden font-medium relative">
                                                {banner.button1.text}
                                                <div className="flex items-center justify-center  bg-[#fc8f78] w-[45px] h-[60px] absolute -right-[4px] -top-[10px] cxs:-top-[5px] rotate-[375deg] text-[11.50px]">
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
                                )}
                                {banner?.button2?.text?.trim() && (
                                    <Link href={banner?.button2?.url} className="relative w-[140px] h-[36px] cxs:min-w-[207px] cxs:min-h-[48px]">
                                        <Image
                                            src="/images/trustpilot-button.svg"
                                            fill
                                            className="w-full h-full"
                                            alt={banner?.button2?.text}
                                        />
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </>
    );
}


const SkeletonLoader = () => (
  <div className="bg-[#EFEFF1] w-full py-10 md:py-20">
    <div className="custom-container p-10 flex flex-col lg:flex-row-reverse lg:justify-between mx-auto px-3 xl:px-0 animate-pulse">
      <div className="flex flex-col justify-center text-center lg:text-left lg:max-w-full px-4 lg:px-0 relative lg:bottom-9">
        <div className="mx-auto lg:mx-0 max-w-[600px] h-24 bg-gray-200 mb-6"></div>
        <div className="mx-auto lg:mx-0 w-full lg:w-[597px] h-16 bg-gray-200 mb-8"></div>
        <div className="flex flex-col sm:flex-row sm:justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="w-full sm:w-40 h-12 bg-gray-200"></div>
          <div className="w-full sm:w-40 h-12 bg-gray-200"></div>
        </div>
      </div>
      <div className="flex items-center justify-center lg:justify-end mt-8 lg:mt-0 px-4 lg:px-0">
        <div className="w-full xs:max-w-sm lg:max-w-md xl:max-w-xl h-64 bg-gray-200"></div>
      </div>
    </div>
  </div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
  <div className="custom-container mx-auto px-3 xl:px-0 pb-3 text-center">
    <p className="text-gray-400">{message}</p>
  </div>
);


export default FeedBack2;
