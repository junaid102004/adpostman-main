import React, { useState } from 'react';
import SubHeading from './SubHeading';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import AxiosHelper from '@/helper/AxiosHelper';
import { toast } from 'react-toastify';
import IconParkOutlineLoadingOne from '@/icons/IconParkOutlineLoadingOne';
import useFetchApiData from '@/hooks/useFetchApiData';
import { pageAPI } from '@/constant/common';


const validationSchema = Yup.object({
    email: Yup.string()
        .email("Invalid email address")
        .required("Email is required")
        .min(5)
        .max(50),
});

const SubscribeSection = () => {
    const { data: bannerData, loading: bannerLoading, error: bannerError, isActive } = useFetchApiData<any>({pageAPI:pageAPI?.home16, type:'banner'});
    const [loaderShow, setLoaderShow] = useState(false);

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
        <div className="section-gap bg-[#f3f4f6] pt-[40px] cmd:pt-[66.43px] pb-[49.92px] px-3 xl:px-0">
            {bannerData?.map((banner: any, index: number) => (
                <div key={index} className="custom-container mx-auto flex  flex-col-reverse  md:flex-row-reverse lg:justify-normal  ">
                    <div className="my-5 md:my-0 mx-auto md:mx-0 w-full cxs:w-[500px] xl:w-[566px]">
                        <img
                            src={banner?.image || "/placeholder.svg"}
                            className="w-full"
                            alt=""
                        />
                    </div>
                    <div className="flex flex-col mt-6">
                        <div className="mb-[29.23px] table mx-auto md:mx-0">
                            <SubHeading
                                text={banner?.tag}
                                backgroundColor={"#e3e3e3"}
                                textColor={"#93979A"}
                            />
                        </div>
                        <h3 className="text-center md:text-left  w-full md:w-[400px] lg:w-[500px] xl:w-[600px] text-4xl lg:text-6xl xl:text-[76.9px] xl:leading-[78.08px] font-figtree capitalize font-extrabold tracking-[-1%]  text-theme mb-5">
                            {banner?.title.split(' ').map((word: string, index: number) =>
                                word.startsWith('{') && word.endsWith('}') ? (
                                    <span key={index} className="text-theme-orange">{word.slice(1, -1)}</span>
                                ) : (
                                    <span key={index}> {word} </span>
                                )
                            )}
                        </h3>
                        <p className="font-medium text-center md:text-left  w-full md:max-w-[418px] text-base md:text-[20px] text-[#898B96] mb-[45px]">
                            {banner?.short_description}
                        </p>
                        <Formik
                            initialValues={{
                                email: "",
                            }}
                            validationSchema={validationSchema}
                            onSubmit={async (values: any, { setErrors, resetForm }) => {
                                setLoaderShow(true);
                                const { data } = await AxiosHelper.postData(
                                    "newsletter",
                                    values
                                );
                                setLoaderShow(false);
                                if (data && data.status) {
                                    resetForm();
                                    toast.success(data.message);
                                } else {
                                    toast.error(data.message);
                                    setErrors(data.data);
                                }
                            }}
                        >
                            <Form action="">
                                <div className="w-full  md:mx-0 md:max-w-[400px] lg:max-w-[500px] xl:max-w-[569px] -mt-4  rounded-[8px] overflow-hidden">
                                    <div className="w-full bg-white rounded-r-full order-r-[0px] py-[12px] pl-[11px] pr-[17px] flex items-center">
                                        <div className="w-full flex items-center py-[10px] px-3 border-[0.58px] border-[#DDD6D6] rounded-sm bg-[#fffbfb]">
                                            <span>
                                                <svg
                                                    width="19"
                                                    height="20"
                                                    viewBox="0 0 19 20"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <rect width="19" height="20" rx="2" fill="#F2F4F8" />
                                                    <path
                                                        d="M16 6.25C16 5.5625 15.415 5 14.7 5H4.3C3.585 5 3 5.5625 3 6.25V13.75C3 14.4375 3.585 15 4.3 15H14.7C15.415 15 16 14.4375 16 13.75V6.25ZM14.7 6.25L9.5 9.375L4.3 6.25H14.7ZM14.7 13.75H4.3V7.5L9.5 10.625L14.7 7.5V13.75Z"
                                                        fill="#3A4E5F"
                                                    />
                                                </svg>
                                            </span>
                                            <Field
                                                name="email"
                                                type="email"
                                                placeholder="Enter your Email"
                                                className="ml-3 w-full outline-none font-semibold text-[12px] text-[#90979D ]"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={loaderShow}
                                            className="w-[80px] h-[45px] ml-4 flex justify-center items-center rounded-l-[6px] rounded-r-full bg-[#FF8267]"
                                        >
                                            {loaderShow ? (
                                                <IconParkOutlineLoadingOne
                                                    width={25}
                                                    height={25}
                                                    className="animate-spin"
                                                />
                                            ) : (
                                                <svg
                                                    width="17"
                                                    height="17"
                                                    viewBox="0 0 17 17"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <path
                                                        d="M6.12303 0.212891C7.74696 0.212891 9.30437 0.857993 10.4527 2.00628C11.601 3.15457 12.2461 4.71199 12.2461 6.33592C12.2461 7.85255 11.6903 9.24671 10.7765 10.3206L11.0309 10.5749H11.7751L16.4851 15.285L15.0721 16.698L10.362 11.9879V11.2438L10.1077 10.9894C8.99649 11.9375 7.58374 12.4585 6.12303 12.4589C4.4991 12.4589 2.94168 11.8138 1.79339 10.6656C0.645103 9.51726 0 7.95985 0 6.33592C0 4.71199 0.645103 3.15457 1.79339 2.00628C2.94168 0.857993 4.4991 0.212891 6.12303 0.212891ZM6.12303 2.0969C3.76802 2.0969 1.88401 3.98091 1.88401 6.33592C1.88401 8.69093 3.76802 10.5749 6.12303 10.5749C8.47804 10.5749 10.362 8.69093 10.362 6.33592C10.362 3.98091 8.47804 2.0969 6.12303 2.0969Z"
                                                        fill="white"
                                                    />
                                                </svg>
                                            )}
                                        </button>
                                    </div>
                                </div>
                                <ErrorMessage
                                    component="div"
                                    className="pl-1 text-red-600"
                                    name="email"
                                />
                            </Form>
                        </Formik>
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

export default SubscribeSection;
