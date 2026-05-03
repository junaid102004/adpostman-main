"use client"

import React from 'react'
import SubHeading from '../home/SubHeading'
import { useAppSelector } from '@/lib/hooks'
import Fa6BrandsYoutube from '@/icons/Fa6BrandsYoutube'
import Fa6BrandsFacebookF from '@/icons/Fa6BrandsFacebookF'
import Fa6BrandsLinkedinIn from '@/icons/Fa6BrandsLinkedinIn'
import Fa6BrandsInstagram from '@/icons/Fa6BrandsInstagram'
import Fa6BrandsXTwitter from '@/icons/Fa6BrandsXTwitter'

const Footer = () => {

    const { settings } = useAppSelector(store => store.theme)
    return (
        <footer>
            <div className='custom-container mx-auto bg-[#F2F4F8] rounded-[20px] my-[60px] pt-[40px] pb-[56px] px-0.5 sm:px-3 md:px-5 lg:px-[56px]'>
                <div className='flex flex-col items-center justify-center'>
                    <div className='mb-5'>
                        <SubHeading text={'How it works'} backgroundColor={'#ebeff6'} textColor={'#93979a'} />
                    </div>
                    <h3 className="text-center text-3xl sm:text-4xl lg:text-[44.81px] font-figtree font-extrabold text-theme mb-6">
                        Trending <span className='text-theme-orange'>Search</span>
                    </h3>
                    <p className='font-semibold  sm:font-medium text-sm cmd:text-base lg:text-[20px] text-theme sm:mt-2 px-3 text-center'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </p>
                </div>
                <div className='w-full grid grid-cols-2 grid-rows-2 sm:flex justify-between cmd:justify-normal mt-[25px] sm:mt-[50px] md:mt-[62px]'>
                    <div className='cmd:w-1/4  my-4 sm:my-0 mx-3 sm:mx-0 place-self-center '>
                        <ul className='flex flex-col gap-2.5 sm:gap-3'>
                            <li className='font-medium  text-xs cmd:text-sm xl:text-lg text-theme-blue'>Schools in Jodhpur</li>
                            <li className='font-medium  text-xs cmd:text-sm xl:text-lg text-theme-blue'>Hotel in Udaipur</li>
                            <li className='font-medium  text-xs cmd:text-sm xl:text-lg text-theme-blue'>Used Car In Goa</li>
                            <li className='font-medium  text-xs cmd:text-sm xl:text-lg text-theme-blue'>Cleaning Services In UK</li>
                        </ul>
                    </div>
                    <div className='cmd:w-1/4  my-4 sm:my-0 mx-3 sm:mx-0 place-self-center'>
                        <ul className='flex flex-col gap-2.5 sm:gap-3'>
                            <li className='font-medium  text-xs cmd:text-sm xl:text-lg text-theme-blue'>Schools in Jodhpur</li>
                            <li className='font-medium  text-xs cmd:text-sm xl:text-lg text-theme-blue'>Hotel in Udaipur</li>
                            <li className='font-medium  text-xs cmd:text-sm xl:text-lg text-theme-blue'>Used Car In Goa</li>
                            <li className='font-medium  text-xs cmd:text-sm xl:text-lg text-theme-blue'>Cleaning Services In UK</li>

                        </ul>
                    </div>
                    <div className='cmd:w-1/4  my-4 sm:my-0 mx-3 sm:mx-0 place-self-center'>
                        <ul className='flex flex-col gap-2.5 sm:gap-3'>
                            <li className='font-medium  text-xs cmd:text-sm xl:text-lg text-theme-blue'>Schools in Jodhpur</li>
                            <li className='font-medium  text-xs cmd:text-sm xl:text-lg text-theme-blue'>Hotel in Udaipur</li>
                            <li className='font-medium  text-xs cmd:text-sm xl:text-lg text-theme-blue'>Used Car In Goa</li>
                            <li className='font-medium  text-xs cmd:text-sm xl:text-lg text-theme-blue'>Cleaning Services In UK</li>

                        </ul>
                    </div>
                    <div className='cmd:w-1/4  my-4 sm:my-0 mx-3 sm:mx-0 place-self-center'>
                        <ul className='flex flex-col gap-2.5 sm:gap-3'>
                            <li className='font-medium  text-xs cmd:text-sm xl:text-lg text-theme-blue'>Schools in Jodhpur</li>
                            <li className='font-medium  text-xs cmd:text-sm xl:text-lg text-theme-blue'>Hotel in Udaipur</li>
                            <li className='font-medium  text-xs cmd:text-sm xl:text-lg text-theme-blue'>Used Car In Goa</li>
                            <li className='font-medium  text-xs cmd:text-sm xl:text-lg text-theme-blue'>Cleaning Services In UK</li>

                        </ul>
                    </div>
                </div>
            </div>

            <div className='custom-container mx-auto mt-4 pb-16 px-3 md:px-5 xl:px-0'>
                <div className='flex flex-col sm:flex-row justify-between'>
                    <div className='w-5/5 sm:w-2/5 '>
                        <div className='mb-4'>
                            <img src={settings.base_path + settings.logo} alt="logo" className='w-[210px] cmd:w-[270px] mx-auto sm:mx-0' />
                        </div>
                        <p className='w-full sm:max-w-[250px] md:max-w-[317px] text-center sm:text-left font-medium xs:font-normal text-xs xs:text-sm lg:text-[17px] text-theme-blue'>Lorem Ipsum is simply dummy text of
                            the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy Lorem Ipsum
                        </p>
                        <div>
                            <ul className='hidden sm:flex gap-3.5 my-8'>
                                <li>
                                    <a href={settings.youtube} className='cursor-pointer w-[39.44px] h-[39.44px] rounded-full border-[1.50px]  border-[#e6e6e6] hover:border-[#3A4E5F] flex justify-center items-center'>
                                        <Fa6BrandsYoutube width={20} height={20} className='text-theme' />
                                    </a>
                                </li>
                                <li>
                                    <a href={settings.facebook} className='cursor-pointer w-[39.44px] h-[39.44px] rounded-full border-[1.50px]  border-[#e6e6e6] hover:border-[#3A4E5F] flex justify-center items-center'>
                                        <Fa6BrandsFacebookF width={20} height={20} className='text-theme' />
                                    </a>
                                </li>
                                <li>
                                    <a href={settings.linkdin} className='cursor-pointer w-[39.44px] h-[39.44px] rounded-full border-[1.50px]  border-[#e6e6e6] hover:border-[#3A4E5F] flex justify-center items-center'>
                                        <Fa6BrandsLinkedinIn width={20} height={20} className='text-theme' />
                                    </a>
                                </li>
                                <li>
                                    <a href={settings.instagram} className='cursor-pointer w-[39.44px] h-[39.44px] rounded-full border-[1.50px]  border-[#e6e6e6] hover:border-[#3A4E5F] flex justify-center items-center'>
                                        <Fa6BrandsInstagram width={20} height={20} className='text-theme' />
                                    </a>
                                </li>
                                <li>
                                    <a href={settings.twitter} className='cursor-pointer w-[39.44px] h-[39.44px] rounded-full border-[1.50px]  border-[#e6e6e6] hover:border-[#3A4E5F] flex justify-center items-center'>
                                        <Fa6BrandsXTwitter width={20} height={20} className='text-theme' />
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className='hidden sm:flex gap-2.5 mt-12'>
                            <div><img src={'/images/google-play-button.png'} className='w-[125px] h-[42px]' alt="google-play" /></div>
                            <div><img src={'/images/app-store-button.png'} className='w-[135px] h-[42px]' alt="app-store" /></div>
                        </div>
                    </div>
                    <div className='w-5/5 sm:w-3/5 mt-8 sm:mt-0 flex justify-between sm:ml-6 cmd:mx-0'>
                        <div className='xs:mx-4'>
                            <h6 className='font-semibold sm:font-bold text-base md:text-base lg:text-lg text-theme'>Useful Links</h6>
                            <ul className='flex flex-col gap-1.5 sm:gap-3 mt-4'>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Home</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>About Us</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Blog</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Testimonals</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Contact us</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Home</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>About Us</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Blog</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Testimonals</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Contact us</li>
                            </ul>
                        </div>
                        <div className='xs:mx-4'>
                            <h6 className='font-semibold sm:font-bold text-base md:text-base lg:text-lg text-theme'>Location</h6>
                            <ul className='flex flex-col gap-1.5 sm:gap-3 mt-4'>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>India</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Londan</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Spain</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Japan</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Australia</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>India</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Londan</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Spain</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Japan</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Australia</li>
                            </ul>
                        </div>
                        <div className='xs:mx-4'>
                            <h6 className='font-semibold sm:font-bold text-base md:text-base lg:text-lg text-theme'>Categories</h6>
                            <ul className='flex flex-col gap-1.5 sm:gap-3 mt-4'>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Food</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Spa</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Furniture</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Vehicle</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Cafe</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Food</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Spa</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Furniture</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Vehicle</li>
                                <li className='font-normal sm:font-medium text-sm lg:text-lg text-theme-blue'>Cafe</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div className='w-full bg-[#f2f4f8] text-xs xs:text-sm sm:text-[15.22px] text-theme text-center py-3'>
                {settings.copyright}
            </div>
        </footer>
    )
}

export default Footer
