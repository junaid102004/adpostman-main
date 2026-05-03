"use client";

import React, { useState } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import CommonBanner from "@/components/home/CommonBanner";
import SubHeading from "@/components/home/SubHeading";
import AxiosHelper from "@/helper/AxiosHelper";
import { toast } from "react-toastify";
import { country_code, pageAPI, phoneRegExp } from "@/constant/common";
import LineMdAccount from "@/icons/LineMdAccount";
import IconParkOutlinePhone from "@/icons/IconParkOutlinePhone";
import IconParkOutlineLabel from "@/icons/IconParkOutlineLabel";
import IconParkOutlineFlag from "@/icons/IconParkOutlineFlag";
import IconParkOutlineMail from "@/icons/IconParkOutlineMail";
import IconParkOutlineLoadingOne from "@/icons/IconParkOutlineLoadingOne";
import MaterialSymbolsSend from "@/icons/MaterialSymbolsSend";
import { useAppSelector } from "@/lib/hooks";
import Fa6BrandsYoutube from "@/icons/Fa6BrandsYoutube";
import Fa6BrandsFacebookF from "@/icons/Fa6BrandsFacebookF";
import Fa6BrandsLinkedinIn from "@/icons/Fa6BrandsLinkedinIn";
import Fa6BrandsInstagram from "@/icons/Fa6BrandsInstagram";
import Fa6BrandsXTwitter from "@/icons/Fa6BrandsXTwitter";
import MaterialSymbolsPhoneInTalk from "@/icons/MaterialSymbolsPhoneInTalk";
import MaterialSymbolsLocationOnRounded from "@/icons/MaterialSymbolsLocationOnRounded";
import useFetchApiData from "@/hooks/useFetchApiData";

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required").min(5).max(50),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required")
    .min(5)
    .max(50),
  country_code: Yup.string().required("Country Code is required").trim(),
  mobile: Yup.string()
    .matches(/^[0-9]+$/, "Must be only digits")
    .min(10, "Must be at least 10 digits")
    .matches(phoneRegExp, "Please enter valid indian mobile number.")
    .required("Mobile number is required"),
  subject: Yup.string().required("Subject is required").min(10).max(100),
  message: Yup.string().required("Message is required").min(10).max(200),
});

const page = () => {

  const [loaderShow, setLoaderShow] = useState(false);

  const { settings }: any = useAppSelector((store) => store.theme);

  return (
    <div>
     <CommonBanner pageAPI={pageAPI?.contactUs1} />
      <div className="custom-container mx-auto">
        <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0 section-gap">
        
                  <div >
                    <div className="mb-5 flex justify-center items-center">
                      <SubHeading
                        text={"How it works"}
                        backgroundColor={"#f2f4f8"}
                        textColor={"#93979a"}
                      />
                    </div>
                    <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme mb-6">
                      Get In {" "}
                            <span className="text-theme-orange">
                            Touch
                            </span>
                          
                    </h3>
                    <p className="font-medium text-base sm:text-[20px] text-theme mt-4 text-center px-0.5 md:px-0">
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
                    </p>
                  </div>
              
          <div className="flex  items-center w-full">
            <div className=" hidden cmd:flex justify-center">
              <div className="w-[500px] lg:w-[600px] xl:w-[650px]">
                <img
                  src={"/images/contactus-sideimg.png"}
                  className="w-full"
                  alt=""
                />
              </div>
            </div>
            <div className="w-[95%] cmd:w-[65%] mx-auto  cmd:mx-0  pt-[35.43px] pb-[46px] cmd:pr-6 rounded-[17.35px]">
              <div className="px-2 sm:px-0">
                <Formik
                  initialValues={{
                    name: "",
                    email: "",
                    country_code: "91",
                    mobile: "",
                    subject: "",
                    message: "",
                  }}
                  validationSchema={validationSchema}
                  onSubmit={async (
                    values,
                    { setErrors, resetForm, setTouched }
                  ) => {
                    setLoaderShow(true);

                    try {
                      // Send data to the backend API
                      const { data } = await AxiosHelper.postData(
                        "contact-us",
                        values
                      );

                      // Handle response
                      setLoaderShow(false);

                      if (data) {
                        resetForm(); // Reset form on success
                        toast.success(data.message); // Show success message
                      } else {
                        // If there's a failure (e.g., validation errors from the backend)
                        setErrors(data.data); // Set form errors from the backend response

                        // Mark all fields as touched so that validation messages show up
                        setTouched({
                          name: true,
                          email: true,
                          mobile: true,
                          subject: true,
                          message: true,
                          country_code: true,
                        });

                        // Show error toast with message from backend
                        toast.error(data.message);
                      }
                    } catch (error) {
                      setLoaderShow(false);
                      toast.error(
                        "An error occurred while submitting the form."
                      );
                    }
                  }}
                >
                  <Form action="">
                    <div>
                      <div className="mt-8 mx-auto flex items-center bg-[#f2f4f8] w-full cmd:w-full h-[63px] rounded-[6px]">
                        <span className="mx-4">
                          <LineMdAccount
                            width={25}
                            height={25}
                            className="text-theme"
                          />
                        </span>
                        <Field
                          type="text"
                          name="name"
                          placeholder="*Enter your Name"
                          className="w-full h-full font-lexend  bg-transparent text-base cxs:text-[18.2px] text-theme placeholder:text-theme placeholder:text-[18.2px] outline-none "
                        />
                      </div>
                      <ErrorMessage
                        component="div"
                        className="pl-1 text-red-600"
                        name="name"
                      />
                    </div>
                    <div>
                      <div className="mt-8 mx-auto flex items-center bg-[#f2f4f8] w-full cmd:w-full h-[63px] rounded-[6px]">
                        <span className="mx-4">
                          <IconParkOutlineMail
                            width={25}
                            height={25}
                            className="text-theme"
                          />
                        </span>
                        <Field
                          type="email"
                          name="email"
                          placeholder="*Enter your Email"
                          className="w-full  font-lexend  h-full bg-transparent text-base cxs:text-[18.2px] text-theme placeholder:text-theme placeholder:text-[18.2px] outline-none "
                        />
                      </div>
                      <ErrorMessage
                        component="div"
                        className="pl-1 text-red-600"
                        name="email"
                      />
                    </div>
                    <div className="w-full cmd:w-full flex justify-center gap-2.5 mx-auto">
                      <div className="w-[37%] cmd:w-[200px]">
                        <div className="w-full mt-8  flex items-center bg-[#f2f4f8] h-[63px] rounded-[6px]">
                          <span className="mx-4">
                            <IconParkOutlineFlag
                              width={25}
                              height={25}
                              className="text-theme"
                            />
                          </span>
                          <Field
                            as="select"
                            name="country_code"
                            className="cursor-pointer font-lexend  h-full w-full bg-transparent font text-base cxs:text-[18.2px] text-theme placeholder:text-theme placeholder:text-[18.2px] outline-none "
                          >
                            <option value="">Country</option>
                            {country_code.map((row, i) => (
                              <option key={i} value={row.id}>
                                {row.id} ({row.country}){" "}
                              </option>
                            ))}
                          </Field>
                        </div>
                        <ErrorMessage
                          component="div"
                          className="pl-1 text-red-600"
                          name="country_code"
                        />
                      </div>
                      <div className="w-[63%]">
                        <div className="w-full mt-8 flex items-center bg-[#f2f4f8] pt-[18px] pb-[19px] rounded-[6px]">
                          <span className="mx-4">
                            <IconParkOutlinePhone
                              width={25}
                              height={25}
                              className="text-theme"
                            />
                          </span>
                          <Field
                            type="text"
                            name="mobile"
                            placeholder="Mobile No."
                            className="h-full w-full font-lexend   bg-transparent text-base cxs:text-[18.2px] text-theme placeholder:text-theme placeholder:text-[18.2px] outline-none "
                          />
                        </div>
                        <ErrorMessage
                          component="div"
                          className="pl-1 text-red-600"
                          name="mobile"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="mt-8 mx-auto flex items-center bg-[#f2f4f8] w-full cmd:w-full  rounded-[6px] pr-4 ">
                        <span className="mx-4">
                          <IconParkOutlineLabel
                            width={25}
                            height={25}
                            className="text-theme"
                          />
                        </span>
                        <div className="w-[100%]  flex items-center bg-[#f2f4f8] h-[63px] pl-1 sm:pl-1 rounded-[6px]">
                          <Field
                            name="subject"
                            placeholder="*Enter Subject"
                            className="cursor-pointer font-lexend  h-full w-full bg-transparent text-base cxs:text-[18.2px] text-theme placeholder:text-theme placeholder:text-[18.2px] outline-none "
                          />
                        </div>
                      </div>
                      <ErrorMessage
                        component="div"
                        className="pl-1 text-red-600"
                        name="subject"
                      />
                    </div>
                    <div>
                      <div className="mt-8 mx-auto flex items-start bg-[#f2f4f8] w-full cmd:w-full h-[175px] pt-[12px] pb-[19px] rounded-[6px] px-5">
                        <Field
                          as="textarea"
                          name="message"
                          placeholder="*Type your Message here... "
                          className="h-full font-lexend  w-full bg-transparent text-base cxs:text-[18.2px] text-theme placeholder:text-theme placeholder:text-[18.2px] outline-none "
                        />
                      </div>
                      <ErrorMessage
                        component="div"
                        className="pl-1 text-red-600"
                        name="message"
                      />
                    </div>
                    <div className="mt-[60px] mb-[28px] w-full cmd:w-full mx-auto rounded-[5.13px] overflow-hidden">
                      <button
                        type="submit"
                        disabled={loaderShow}
                        className="flex items-center justify-center gap-5 w-full py-[14.54px] uppercase bg-[#FF8267] tracking-wide text-[19.71px] text-white disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Send Message
                        <span>
                          {loaderShow ? (
                            <IconParkOutlineLoadingOne
                              width={25}
                              height={25}
                              className="animate-spin"
                            />
                          ) : (
                            <MaterialSymbolsSend width={25} height={25} />
                          )}
                        </span>
                      </button>
                    </div>
                  </Form>
                </Formik>
              </div>
            </div>
          </div>

          <div className="mx-4 cxs:mx-0">
            <div className="px-4 cxs:px-[28px] mt-5 rounded-md w-full max-w-[381px] h-[70px] flex justify-around items-center shadow-allside gap-4 cxs:gap-4">
              <img src={"/images/whatsapp-icon.png"} alt="" />
              <span className="font-lexend text-base font-normal cxs:text-[20px] text-theme">
                Massage us on WhatsApp{" "}
              </span>
            </div>
          </div>

          <div className="mt-20 md:mt-24 bg-theme rounded-[23px] mx-auto w-[98%] flex justify-between cxs:justify-between cmd:justify-around flex-wrap cmd:flex-nowrap px-2.5 vxs:px-5 py-4 vxs:py-6">
            <div className="flex justify-start items-center gap-2 vxs:gap-3 xs:gap-4 h-[65px] cmd:h-[90px] cxs:pr-3 lg-pr-0">
              <span className="min-w-[28px] cxs:min-w-[40px] lg:min-w-[60px] min-h-[28px] cxs:min-h-[40px] lg:min-h-[55px] xl:min-w-[61px] xl:min-h-[61px] rounded-full bg-white flex justify-center items-center">
                <MaterialSymbolsPhoneInTalk className="text-theme w-[20px] cxs:w-[30px] h-[20px] cxs:h-[30px]" />
              </span>
              <p className="font-figtree font-medium tracking-wider text-[11px] vxs:text-[12px] cxs:text-[13px] sm:text-base lg:text-[17px] xl:text-[20px] text-white max-w-full overflow-hidden whitespace-nowrap">
                {settings.phone}
              </p>
            </div>

            <div className=" flex justify-center items-center gap-1.5 vxs:gap-2 xs:gap-5  h-[65px] cmd:h-[90px] lg:border-x-[1px] lg:border-x-[#c7c6c6] pl-1  md:cxs:px-5 xl:px-7">
              <span className="min-w-[28px] cxs:min-w-[40px] lg:min-w-[50px] min-h-[28px] cxs:min-h-[40px] lg:min-h-[50px] xl:min-w-[61px] xl:min-h-[61px] rounded-full bg-white flex justify-center items-center">
                <IconParkOutlineMail className="text-theme w-[20px] cxs:w-[30px] h-[20px] cxs:h-[30px]" />
              </span>
              <p className="font-figtree font-medium tracking-wider text-[11px] vxs:text-[12px] cxs:text-[13px] sm:text-base lg:text-[17px] xl:text-[20px] text-white">
                {settings.email}
              </p>
            </div>
            <div className=" flex justify-center items-center gap-1.5 vxs:gap-2 xs:gap-5  h-[65px] cmd:h-[90px] cmd:pl-3 lg:pl-3">
              <span className="min-w-[28px] cxs:min-w-[40px] lg:min-w-[50px] min-h-[28px] cxs:min-h-[40px] lg:min-h-[50px] xl:min-w-[61px] xl:min-h-[61px] rounded-full bg-white flex justify-center items-center">
                <MaterialSymbolsLocationOnRounded className="text-theme w-[20px] cxs:w-[30px] h-[20px] cxs:h-[30px]" />
              </span>
              <p className="max-w-full lg:max-w-[300px] xl:max-w-[365px] font-figtree font-medium tracking-wider text-[11px] vxs:text-[12px] cxs:text-[13px] sm:text-base lg:text-[17px] xl:text-[20px] text-white">
                {settings.address}
              </p>
            </div>
          </div>

          <div className="mt-20">
            <h4 className="text-theme text-center text-[20px]">
              Follow on Social Media
            </h4>
            <div className="w-full h-full flex  justify-center sm:justify-end items-center sm:items-end">
              <ul className="flex flex-row  gap-3 xs:gap-4 cxs:gap-6 sm:mr-8 my-4">
                <li>
                  <a
                    href={settings.youtube}
                    className="group cursor-pointer w-[50px] h-[50px] xs:w-[55px] xs:h-[55px] cxs:w-[65px] cxs:h-[65px] rounded-full border-[1.50px]  border-[#E6E6E6] hover:border-[#FF8267] flex justify-center items-center"
                  >
                    <Fa6BrandsYoutube
                      width={25}
                      height={25}
                      className="text-theme  group-hover:text-[#FF8267]"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href={settings.facebook}
                    className="group cursor-pointer w-[50px] h-[50px] xs:w-[55px] xs:h-[55px] cxs:w-[65px] cxs:h-[65px] rounded-full border-[1.50px]  border-[#E6E6E6] hover:border-[#FF8267] flex justify-center items-center"
                  >
                    <Fa6BrandsFacebookF
                      width={25}
                      height={25}
                      className="text-theme  group-hover:text-[#FF8267]"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href={settings.linkdin}
                    className="group cursor-pointer w-[50px] h-[50px] xs:w-[55px] xs:h-[55px] cxs:w-[65px] cxs:h-[65px] rounded-full border-[1.50px] border-[#E6E6E6] hover:border-[#FF8267] flex justify-center items-center"
                  >
                    <Fa6BrandsLinkedinIn
                      width={25}
                      height={25}
                      className="text-theme group-hover:text-[#FF8267]" // This will change the icon color on hover
                    />
                  </a>
                </li>

                <li>
                  <a
                    href={settings.instagram}
                    className="group cursor-pointer w-[50px] h-[50px] xs:w-[55px] xs:h-[55px] cxs:w-[65px] cxs:h-[65px] rounded-full border-[1.50px]  border-[#E6E6E6] hover:border-[#FF8267] flex justify-center items-center"
                  >
                    <Fa6BrandsInstagram
                      width={25}
                      height={25}
                      className="text-theme  group-hover:text-[#FF8267]"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href={settings.twitter}
                    className="group cursor-pointer w-[50px] h-[50px] xs:w-[55px] xs:h-[55px] cxs:w-[65px] cxs:h-[65px] rounded-full border-[1.50px]  border-[#E6E6E6] hover:border-[#FF8267] flex justify-center items-center"
                  >
                    <Fa6BrandsXTwitter
                      width={25}
                      height={25}
                      className="text-theme  group-hover:text-[#FF8267]"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col cmd:flex-row gap-6 section-gap px-3 xl:px-0">
            <div className="flex flex-col cxs:flex-row py-[25px] px-[22px] shadow-allside rounded-xl">
              <div className="min-w-[100px]  min-h-[100px] cxs:min-w-[140px] cxs:min-h-[140px] xl:w-[162px] xl:h-[162px] bg-[#f2f4f8] flex justify-center items-center">
                <img
                  src={"/images/quesshildicon.png"}
                  className="w-[60px] cxs:w-auto"
                  alt=""
                />
              </div>
              <div className="pl-[25px] max-w-[360px] flex flex-col">
                <h5 className="mt-4 cxs:mt-0 text-[19px] font-medium font-lexend text-theme">
                  Have any Question?
                </h5>
                <p className="mt-3 font-lexend text-[12px] cxs:text-[13px] xl:text-[14.48px] text-[#667786]">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy
                </p>
                <button className="mt-[24px]  cxs:self-end  mx-auto lg:mx-0">
                  <div className="w-[160px] h-[35.73px] flex items-center bg-[#ff8267] rounded-[5.50px] ">
                    <span className=" flex items-center ml-3 text-center rounded-[4.78px] font-lexend  w-full h-full text-[10px] capitalize text-theme overflow-hidden font-medium relative">
                      Click Here
                      <div className="flex items-center justify-center  bg-[#fc8f78] w-[45px] h-[60px] absolute -right-[4px] -top-[10px] rotate-[375deg] text-[11.50px]">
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
                </button>
              </div>
            </div>
            <div className="flex flex-col cxs:flex-row py-[25px] px-[22px] shadow-allside rounded-xl">
              <div className="min-w-[100px]  min-h-[100px] cxs:min-w-[140px] cxs:min-h-[140px] xl:w-[162px] xl:h-[162px] bg-[#f2f4f8] flex justify-center items-center">
                <img
                  src={"/images/quesshildicon.png"}
                  className="w-[60px] cxs:w-auto"
                  alt=""
                />
              </div>
              <div className="pl-[25px] max-w-[360px] flex flex-col">
                <h5 className="mt-4 cxs:mt-0 text-[19px] font-medium font-lexend text-theme">
                  Need Help?
                </h5>
                <p className="mt-3 font-lexend text-[12px] cxs:text-[13px] xl:text-[14.48px] text-[#667786]">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy
                </p>
                <button className="mt-[24px]  cxs:self-end  mx-auto lg:mx-0">
                  <div className="w-[160px] h-[35.73px] flex items-center bg-[#ff8267] rounded-[5.50px] ">
                    <span className=" flex items-center ml-3 text-center rounded-[4.78px]  w-full h-full text-[14.45px] capitalize text-theme overflow-hidden font-medium relative">
                      Click Here
                      <div className="flex items-center justify-center  bg-[#fc8f78] w-[45px] h-[60px] absolute -right-[4px] -top-[10px] rotate-[375deg] text-[11.50px]">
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
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
