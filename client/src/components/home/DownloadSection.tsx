import { pageAPI } from '@/constant/common';
import useFetchApiData from '@/hooks/useFetchApiData';
import Link from 'next/link';
import React from 'react';

const DownloadSection = () => {
    const { data: bannerData, loading: bannerLoading, error: bannerError, isActive } = useFetchApiData<any>({pageAPI:pageAPI?.home11, type:'banner'});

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
        <div className="mt-[220px] vxs:mt-[130px] xs:mt-40 sm:mt-64 md:mt-56 cmd:mt-[100px] mb-20 bg-[#fefefe] px-4 xl:px-0">
            {bannerData?.map((banner: any, index: number) => (
                <div key={index} className="custom-container flex flex-col md:flex-row justify-between items-center">
                    <div>
                        <img src={banner?.image || "/placeholder.svg"} alt="img" />
                    </div>
                    <div className="flex flex-col gap-10 mt-10 md:mt-0">
                        <h3 className="md:-mt-10 text-center md:text-left w-full md:max-w-[549px] text-xl xs:text-2xl cxs:text-3xl md:text-4xl cmd:text-[40px] cmd:leading-[45px] lg:text-[52.9px] lg:leading-[57px] xl:text-[55.9px] font-figtree capitalize font-extrabold tracking-[-1%]  text-theme mb-5">
                            {banner?.title.split(' ').map((word: string, index: number) =>
                                word.startsWith('{') && word.endsWith('}') ? (
                                    <span key={index} className="text-theme-orange">{word.slice(1, -1)}</span>
                                ) : (
                                    <span key={index}> {word} </span>
                                )
                            )}
                        </h3>
                        <div className="flex gap-3 mx-auto md:mx-0">
                            {banner?.button1?.text?.trim() && (
                                <Link href={banner?.button1?.url} className="cursor-pointer border-[1px] border-black-400 rounded-[9px] overflow-hidden">
                                    <img
                                        src="/images/google-play-button.png"
                                        alt={banner?.button1?.text}
                                    />
                                </Link>
                            )}
                            {banner?.button2?.text?.trim() && (
                                <Link href={banner?.button2?.url} className="cursor-pointer border-[1px] border-black-400 rounded-[9px] overflow-hidden">
                                    <img
                                        src="/images/app-store-button.png"
                                        alt={banner?.button2?.text}
                                    />
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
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

export default DownloadSection;
