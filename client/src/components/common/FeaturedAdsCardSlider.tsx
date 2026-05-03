import React, { useEffect, useState } from 'react'
import OrangeButton from './OrangeButton'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { MaterialSymbolsLocationOnOutline, MaterialSymbolsNestClockFarsightAnalogOutline } from '@/icons/MaterialSymbolsCalendarToday'
import moment from 'moment'
import { ArrowLeftButton, ArrowRightButton } from './ArrowLeftButton'
import { Ad } from '@/interfaces/common.interface'
import AxiosHelper from '@/helper/AxiosHelper'
import useFetchApiData from '@/hooks/useFetchApiData'
import { useAppSelector } from '@/lib/hooks'

const FeaturedAdsCardSlider = ({ color }: { color?: any }) => {
    const { user } = useAppSelector((store) => store?.user);
    const {
        data: FeaturedAdsData,
        loading: FeaturedAdsLoading,
        error: FeaturedAdsError,
      } = useFetchApiData<any>({url: `advertisement-datatable`,  params: {userId: user?._id}});
      
    return (
        <div className="section-gap px-3">
            <div className="flex items-start sm:items-end justify-between gap-4 sm:gap-0 flex-col sm:flex-row">
                <h3 className="font-figtree font-bold text-[30px] text-theme ">
                    Featured Ads
                </h3>
                <OrangeButton text="View All" />
            </div>
            <div className="relative mt-5 sm:mt-10">
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={10}
                    navigation={{
                        prevEl: ".custom-prev-featured",
                        nextEl: ".custom-next-featured",
                    }}
                    loop={true}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    breakpoints={{
                        640: {
                            slidesPerView: 1,
                            spaceBetween: 20
                        },
                        768: {
                            slidesPerView: 2,
                            spaceBetween: 25
                        },
                    }}
                >  {FeaturedAdsLoading ? (
                    <div className="text-center py-10">
                      Loading featured businesses...
                    </div>
                  ) : FeaturedAdsError ? (
                    <div className="text-center text-red-500 py-10">
                      Error: {FeaturedAdsError}
                    </div>
                  ) : (
                    FeaturedAdsData?.record?.map((ad:any, index:number) => (
                        <SwiperSlide key={index}>
                            <div className="bg-white border cxs:h-[190px]  rounded-[12px] flex flex-col cxs:grid grid-cols-2 overflow-hidden">
                                <div className="w-full cxs:w-auto cxs:col-span-1 flex items-center justify-center">
                                    <div className="w-full h-full cxs:rounded-l-[12px] overflow-hidden">
                                        <img
                                            className="w-full h-full object-cover"
                                            src={ad?.image}
                                            alt="Crispy Rice Salad with Cucumbers and Herbs"
                                        />
                                    </div>
                                </div>
                                <div className="p-3 cxs:col-span-1">
                                    <h4 className="font-bold mb-2 text-[18px] text-theme text-wrap overflow-hidden text-ellipsis max-h-[42px] leading-tight line-clamp-2">
                                        {ad?.label}
                                    </h4>
                                    <div className="flex flex-row items-center justify-start mb-1">
                                        <div className="font-semibold text-[11px] text-[#6E6D6D] bg-[#F5F5F5]  py-0.5 text-center rounded p-2">
                                            {ad?.category_id?.name}
                                        </div>
                                    </div>
                                    <div className="flex items-center mb-1 px-2 gap-2">
                                        <div className="w-[14px] h-[14px]">
                                            <MaterialSymbolsLocationOnOutline
                                                size={13}
                                                color={`${color ? color : '#FF8267'}`}
                                            />
                                        </div>
                                        <p className="text-[12px] text-[#6E6D6D] font-lexend">
                                            {ad?.city?.name}, {ad?.state?.name},{" "}
                                            {ad?.country?.name}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2 mb-1 px-2">
                                        <div className="w-[14px] h-[14px]">
                                            <MaterialSymbolsNestClockFarsightAnalogOutline
                                                color={`${color ? color : '#FF8267'}`}
                                                size={13}
                                            />
                                        </div>
                                        <p className="text-[12px] text-[#6E6D6D] font-lexend">
                                            {moment(ad?.createdAt).fromNow()}
                                        </p>
                                    </div>
                                    <div className="p-2 flex flex-row items-center justify-between">
                                        <p className={`text-[14px] text-[${color ? color : '#FF8267'}] font-lexend font-semibold`}>
                                            {ad.pricing == 'range' ? `$ ${ad.minPrice} - $ ${ad.maxPrice}` :`$  ${ad.price}`}
                                                
                                            {ad?.price_type === 1
                                                ? "(Fixed)"
                                                : "(Percentage)"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    )))}
                </Swiper>
                <div className="custom-prev-featured absolute left-0 top-1/2 translate-y-[-50%] 2xl:translate-0 z-10 translate-x-[-10%] 2xl:translate-x-[-110%]">
                    <ArrowLeftButton />
                </div>
                <div className="custom-next-featured absolute right-0 top-1/2 translate-y-[-50%] 2xl:translate-0 z-10 translate-x-[10%] 2xl:translate-x-[110%]">
                    <ArrowRightButton />
                </div>
            </div>
        </div>
    )
}

export default FeaturedAdsCardSlider
