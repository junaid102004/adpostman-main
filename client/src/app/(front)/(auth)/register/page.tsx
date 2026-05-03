"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import CommonBanner from "@/components/home/CommonBanner";
import { toast } from "react-toastify";
import AxiosHelper from "@/helper/AxiosHelper";
import IconParkOutlineFlag from "@/icons/IconParkOutlineFlag";
import { pageAPI, phoneRegExp } from "@/constant/common";
import LineMdAccount from "@/icons/LineMdAccount";
import IconParkOutlineMail from "@/icons/IconParkOutlineMail";
import IconParkOutlinePhone from "@/icons/IconParkOutlinePhone";
import CustomSelect from "@/components/inputFields/CustomSelect";
import OtpInput from "@/components/common/OtpInput";
import TablerSend from "@/icons/TablerSend";
import IconParkOutlineLoadingOne from "@/icons/IconParkOutlineLoadingOne";
import IconParkOutlineAdd from "@/icons/IconParkOutlineAdd";
import IconParkOutlineLock from "@/icons/IconParkOutlineLock";
import useFetchApiData from "@/hooks/useFetchApiData";
import { useRouter } from "next/navigation";

const validationSchema = Yup.object().shape({
  name: Yup.string().min(5).max(50).required("Name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .min(5)
    .max(50)
    .required("Email is required"),
  mobile: Yup.string()
    .matches(/^[0-9]+$/, "Must be only digits")
    .min(10, "Must be at least 10 digits")
    .matches(phoneRegExp, "Please enter valid indian mobile number.")
    .required("Mobile number is required"),
  password: Yup.string().required("Password is required").min(8).max(50),
  whatsapp_check: Yup.boolean().oneOf([true, false], ""),
});

const page = () => {
  const router = useRouter();
  const [loaderOtp, setLoaderOtp] = useState(false);
  const [loaderShow, setLoaderShow] = useState(false);
  const {
    data: countryData,
    loading: countryLoading,
    error: countryError,
  } = useFetchApiData<any>({ url: "country-list" });

  return (
    <div>
      <CommonBanner pageAPI={pageAPI?.register1} />

      <div className="custom-container section-gap mx-auto flex  items-center w-full">
        <div className="w-[41%] hidden cmd:flex justify-center">
          <div className="w-[250px] lg:w-[300.33px]">
            <img src={"/images/authsideimg.png"} className="w-full" alt="" />
          </div>
        </div>
        <div className="w-[95%] cmd:w-[59%] mx-auto  cmd:mx-0 bg-[#f2f4f8] pt-[35.43px] pb-[46px] rounded-[17.35px]">
          <div className="mx-auto table">
            <img src={"/images/logomic-part.png"} alt="logo" />
          </div>
          <h4 className="font-figtree font-semibold text-[25px] sm:text-[30px] text-theme text-center">
            Register to Adpostman
          </h4>
          <p className="text-[14px] sm:text-[17.11px] font-normal text-center text-[#A0A0A0] ">
            Connect with great local businesses
          </p>
          <div className="flex flex-col items-center">
            <div className="flex flex-wrap sm:flex-nowrap justify-around sm:justify-center gap-3 xs:gap-5  sm:gap-[9px] mt-[45px] mb-[28.5px]">
              <Link
                href={`${process?.env?.NEXT_PUBLIC_API_BASE_URL}google`}
                className="cursor-pointer w-[130px] xs:w-[180px] sm:w-[150px] lg:w-[169.63px] bg-white   pt-3 pb-[14.74px] rounded-[5px] overflow-hidden"
              >
                <div className="table mx-auto">
                  <img src={"/images/google.png"} alt="" />
                </div>
                <h6 className="mt-3 font-medium xs:font-normal text-[11px] xs:text-[13px] text-[#2B2B30] text-center capitalize">
                  Login with google
                </h6>
              </Link>
              <Link
                href={`${process?.env?.NEXT_PUBLIC_API_BASE_URL}facebook`}
                className="cursor-pointer w-[130px] xs:w-[180px] sm:w-[150px] lg:w-[169.63px] bg-white   pt-3 pb-[14.74px] rounded-[5px] overflow-hidden"
              >
                <div className="table mx-auto">
                  <img src={"/images/facebook.png"} alt="" />
                </div>
                <h6 className="mt-3 font-medium xs:font-normal text-[11px] xs:text-[13px] text-[#2B2B30] text-center capitalize">
                  Login with Facebook
                </h6>
              </Link>
              <div className="cursor-pointer w-[130px] xs:w-[180px] sm:w-[150px] lg:w-[169.63px] bg-white   pt-3 pb-[14.74px] rounded-[5px] overflow-hidden">
                <div className="table mx-auto">
                  <img src={"/images/apple.png"} alt="" />
                </div>
                <h6 className="mt-3 font-medium xs:font-normal text-[11px] xs:text-[13px] text-[#2B2B30] text-center capitalize">
                  Login with Apple
                </h6>
              </div>
            </div>
            <div>
              <img src={"/images/continuewithloginorregister.svg"} alt="" />
            </div>
          </div>
          <div className="px-3 sm:px-0">
            <Formik
              initialValues={{
                name: "",
                email: "",
                country_id: "91",
                mobile: "",
                password: "",
                whatsapp_check: "",
              }}
              validationSchema={validationSchema}
              onSubmit={async (values: any, { setErrors, resetForm }) => {
                setLoaderShow(true);
                const { data } = await AxiosHelper.postData("register", values);
                setLoaderShow(false);
                if (data && data.status) {
                  resetForm();
                  toast.success(data.message);
                  router.push("/login");
                } else {
                  toast.error(data.message);
                  setErrors(data.data);
                }
              }}
            >
              {({ isSubmitting, values, setFieldValue, setErrors }) => (
                <Form>
                  <div className="max-w-[461px] mx-auto">
                    <div className="mt-10 mx-auto flex items-center bg-white h-14 md:h-[63px] rounded-[6px]">
                      <span className="mx-4">
                        <LineMdAccount
                          width={25}
                          height={25}
                          className="text-theme"
                        />
                      </span>
                      <Field
                        name="name"
                        type="text"
                        placeholder="*Enter your Name"
                        className="w-full h-full font-lexend placeholder:font-lexend text-sm xs:text-base sm:text-[17px] text-theme placeholder:text-theme placeholder:text-sm xs:placeholder:text-base outline-none "
                      />
                    </div>
                    <ErrorMessage
                      component="div"
                      className="pl-1 text-red-600"
                      name="name"
                    />
                  </div>
                  <div className="max-w-[461px] mx-auto">
                    <div className="mt-10 mx-auto flex items-center bg-white h-14 md:h-[63px] rounded-[6px] relative">
                      <span className="mx-4">
                        <IconParkOutlineMail
                          width={25}
                          height={25}
                          className="text-theme"
                        />
                      </span>
                      <Field
                        name="email"
                        type="email"
                        placeholder="*Enter your Email"
                        className="w-full h-full font-lexend placeholder:font-lexend text-sm xs:text-base sm:text-[17px] text-theme placeholder:text-theme placeholder:text-sm xs:placeholder:text-base outline-none "
                      />
                      {/* <span
                        role="button"
                        onClick={async () => {
                          setLoaderOtp(true);
                          const { data } = await AxiosHelper.postData(
                            "send-otp-email",
                            { email: values.email, is_register: 1 }
                          );
                          setLoaderOtp(false);
                          if (data && data.status) {
                            setFieldValue("otp", data.data || "");
                            toast.success(data.message);
                          } else {
                            toast.error(data.message);
                            setErrors(data.data);
                          }
                        }}
                        className="w-10 h-10 bg-red-600  absolute right-[-20px] top-[-20px] rounded-lg text-white text-2xl flex justify-center items-center"
                      >
                        {loaderOtp ? (
                          <IconParkOutlineLoadingOne className="spin" />
                        ) : (
                          <TablerSend />
                        )}
                      </span> */}
                    </div>
                    <ErrorMessage
                      component="div"
                      className="pl-1 text-red-600"
                      name="email"
                    />
                  </div>
                  <div className="max-w-[461px] mx-auto">
                    <div className=" flex justify-center gap-3.5 mx-auto ">
                      <div className="w-[40%]">
                        {/* <div className="w-full mt-10  flex items-center bg-[#f2f4f8] h-14 md:h-[63px] rounded-[6px]">
                          <span className="mx-4">
                            <IconParkOutlineFlag
                              width={25}
                              height={25}
                              className="text-theme"
                            />
                          </span>
                          <Field
                            as="select"
                            name="country_id"
                            className=" cursor-pointer h-full w-full bg-transparent text-base cxs:text-[18.2px] text-theme placeholder:text-theme placeholder:text-[18.2px] outline-none "
                          >
                            <option value="">Country</option>
                            {country_id.map((row, i) => (
                               value: location.id,
        label: location.name,
                            ))}
                          </Field>
                        </div> */}
                        <div className="w-full mt-10  flex items-center bg-[#f2f4f8] h-14 md:h-[63px] rounded-[6px]">
                          <CustomSelect
                            options={
                              Array.isArray(countryData)
                                ? countryData.map((country: any) => ({
                                    value: country?.id,
                                    label: `${country?.emoji || ""} ${
                                      country?.name || ""
                                    }`.trim(),
                                  }))
                                : []
                            }
                            textClass="text-sm xs:text-base sm:text-[17px] text-theme"
                            parentClass="h-full w-full flex items-center pl-4"
                            placeholder="Country Code"
                          />
                        </div>
                        <ErrorMessage
                          component="div"
                          className="pl-1 text-red-600"
                          name="country_id"
                        />
                      </div>
                      <div className="w-[60%]">
                        <div className="w-full mt-10  flex items-center bg-white h-14 md:h-[63px] rounded-[6px] relative">
                          <span className="mx-4">
                            <IconParkOutlinePhone
                              width={25}
                              height={25}
                              className="text-theme"
                            />
                          </span>
                          <Field
                            name="mobile"
                            type="text"
                            placeholder="Mobile No."
                            className=" w-full h-full font-lexend placeholder:font-lexend text-sm xs:text-base sm:text-[17px] text-theme placeholder:text-theme placeholder:text-sm xs:placeholder:text-base outline-none "
                          />
                          {/* <span role='button' onClick={async () => {
                                                        setLoaderOtp(true);
                                                        const { data } = await AxiosHelper.postData('send-otp', { mobile: values.mobile, is_register: 1 });
                                                        setLoaderOtp(false);
                                                        if (data && data.status) {
                                                            setFieldValue('otp', data.data || '')
                                                            toast.success(data.message);
                                                        } else {
                                                            toast.error(data.message);
                                                            setErrors(data.data);
                                                        }
                                                    }} className='w-10 h-10 bg-red-600 inline-block absolute right-[-20px] top-[-20px] rounded-lg text-white text-2xl flex justify-center items-center'>
                                                        {loaderOtp ? <IconParkOutlineLoadingOne className='spin' /> : <TablerSend />}
                                                    </span> */}
                        </div>
                        <ErrorMessage
                          component="div"
                          className="pl-1 text-red-600"
                          name="mobile"
                        />
                      </div>
                    </div>
                  </div>
                  {/* <div className="max-w-[461px] mx-auto">
                    <div className="mt-10 p-4 cxs:p-0 mx-auto flex flex-col justify-start cxs:flex-row items-start cxs:items-center bg-white cxs:h-14 md:h-[63px] rounded-[6px] cxs:px-4 gap-3">
                      <label
                        htmlFor=""
                        className="text-theme text-base cxs:text-[18.2px] grow-0"
                      >
                        OTP Code:{" "}
                      </label>
                      <OtpInput
                        value={values.otp}
                        onChange={(value) => setFieldValue("otp", value)}
                        numInputs={6}
                        shouldAutoFocus
                        skipDefaultStyles={true}
                        containerStyle="flex gap-2 xs:gap-3 items-center grow justify-start cxs:justify-end"
                        inputStyle="border border-theme border-2 w-8 h-8 xs:w-9 xs:h-9 md:w-10 md:h-10 outline-none text-center rounded-md"
                        renderInput={(props, index) => (
                          <input key={index} {...props} />
                        )}
                      />
                    </div>
                    <ErrorMessage
                      component="div"
                      className="pl-1 text-red-600"
                      name="otp"
                    />
                  </div> */}

                  <div className="max-w-[461px] mx-auto">
                    <div className="mt-7 mx-auto flex items-center bg-white  h-14 md:h-[63px] rounded-[6px]">
                      <span className="mx-4">
                        <IconParkOutlineLock
                          width={25}
                          height={25}
                          className="text-theme"
                        />
                      </span>
                      <Field
                        name="password"
                        type="password"
                        placeholder="Ceate a Password*"
                        className="w-full h-full font-lexend placeholder:font-lexend text-sm xs:text-base sm:text-[17px] text-theme placeholder:text-theme placeholder:text-sm xs:placeholder:text-base outline-none "
                      />
                    </div>
                    <ErrorMessage
                      component="div"
                      className="pl-1 text-red-600"
                      name="password"
                    />
                  </div>
                  <div className="max-w-[461px] mx-auto">
                    <div className=" mx-auto mt-7">
                      <div className="w-full flex justify-between">
                        <div className="flex items-center ml-0.5">
                          <div className="flex items-center h-5">
                            <Field
                              name="whatsapp_check"
                              style={{ background: "#000 !important" }}
                              id="remember"
                              aria-describedby="remember"
                              type="checkbox"
                              className="cursor-pointer w-[22px] h-[22px] border border-[#D9D9D9] rounded-sm ocus:ring-3 focus:ring-primary-300"
                            />
                          </div>
                          <div className="ml-3 relative -top-0.1">
                            <label
                              htmlFor="remember"
                              className="text-[14px] xs:text-base sm:text-[18.21px] text-[#8A8A8A] cursor-pointer"
                            >
                              Enable WhatsApp Communication
                            </label>
                          </div>
                        </div>
                      </div>
                      <ErrorMessage
                        component="div"
                        className="pl-1 text-red-600"
                        name="whatsapp_check"
                      />
                    </div>
                  </div>
                  <p className="mt-16 max-w-[500px] mx-auto text-[#7E7E7E] text-base sm:text-[17px] leading-[20px] sm:leading-[30.33px]  tracking-[-0.36px] text-center">
                    By proceeding, you agree to Adpostman’s{" "}
                    <b className="text-theme-orange font-normal">
                      Terms of Service{" "}
                    </b>
                    and acknowledge Adpostman’s{" "}
                    <b className="text-theme-orange font-normal">
                      Privacy Policy.
                    </b>
                  </p>
                  <div className="mt-[33px] mb-[28px] max-w-[461px] mx-auto rounded-[5.13px] overflow-hidden">
                    <button
                      disabled={loaderShow}
                      type="submit"
                      className="w-full py-[14.54px] uppercase bg-theme tracking-wide text-[19.71px] text-white flex items-center justify-center gap-5 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Register{" "}
                      {loaderShow ? (
                        <IconParkOutlineLoadingOne
                          width={25}
                          height={25}
                          className="animate-spin"
                        />
                      ) : (
                        <IconParkOutlineAdd width={25} height={25} />
                      )}
                    </button>
                  </div>
                  <p className="text-base xs:text-[19.67px] tracking-[-0.36px] text-center text-[#A0A0A0]">
                    New to Adpostman?{" "}
                    <Link
                      href={"/login"}
                      className="font-normal text-theme-orange cursor-pointer hover:underline"
                    >
                      {" "}
                      Login Now{" "}
                    </Link>
                  </p>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
