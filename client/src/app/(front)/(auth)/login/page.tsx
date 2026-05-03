"use client";

import React, { useEffect, useState } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import Link from "next/link";
import CommonBanner from "@/components/home/CommonBanner";
import { toast } from "react-toastify";
import AxiosHelper from "@/helper/AxiosHelper";
import IconParkOutlineLoadingOne from "@/icons/IconParkOutlineLoadingOne";
import IconParkOutlineLock from "@/icons/IconParkOutlineLock";
import IconParkOutlineMail from "@/icons/IconParkOutlineMail";
import LaArrowRight from "@/icons/LaArrowRight";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/lib/hooks";
import { login } from "@/lib/features/user/userSlice";
import { pageAPI } from "@/constant/common";

const validationSchema = Yup.object({
  mobile: Yup.string().required("Email is required"),
  password: Yup.string().required("Password is required"),
});

const page = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [loaderShow, setLoaderShow] = useState(false);

  return (
    <div>
 <CommonBanner pageAPI={pageAPI?.login1} />

      {/* Other content */}
   
      <div className="custom-container section-gap mx-auto flex  items-center w-full">
        <div className=" w-[41%] hidden cmd:flex justify-center">
          <div className="w-[250px] lg:w-[300.33px]">
            <img src={"/images/authsideimg.png"} className="w-full" alt="" />
          </div>
        </div>
        <div className="w-[95%] cmd:w-[59%] mx-auto  cmd:mx-0 bg-[#f2f4f8] pt-[35.43px] pb-[46px] rounded-[17.35px]">
          <div className="mx-auto table">
            <img src={"/images/logomic-part.png"} alt="logo" />
          </div>
          <h4 className="font-figtree font-semibold text-[30px] text-theme text-center">
            Login to Adpostman
          </h4>
          <p className="text-[17.11px] font-normal font-lexend text-center text-[#A0A0A0] tracking-wide mt-1">
            Connect with great local businesses
          </p>
          <div className="flex flex-col items-center">
            <div className="flex flex-wrap sm:flex-nowrap justify-around sm:justify-center gap-3 xs:gap-5  sm:gap-[9px] mt-[45px] mb-[28.5px]">
              <Link href={`${process?.env?.NEXT_PUBLIC_API_BASE_URL}google`} className="cursor-pointer w-[130px] xs:w-[180px] sm:w-[150px] lg:w-[169.63px] bg-white   pt-3 pb-[14.74px] rounded-[5px] overflow-hidden">
                <div className="table mx-auto">
                  <img src={"/images/google.png"} alt="" />
                </div>
                <h6 className="mt-3 font-medium xs:font-normal font-lexend text-[11px] xs:text-[13px] text-[#2B2B30] text-center capitalize">
                  Login with google
                </h6>
              </Link>
              <Link href={`${process?.env?.NEXT_PUBLIC_API_BASE_URL}facebook`} className="cursor-pointer w-[130px] xs:w-[180px] sm:w-[150px] lg:w-[169.63px] bg-white   pt-3 pb-[14.74px] rounded-[5px] overflow-hidden">
                <div className="table mx-auto">
                  <img src={"/images/facebook.png"} alt="" />
                </div>
                <h6 className="mt-3 font-medium xs:font-normal font-lexend text-[11px] xs:text-[13px] text-[#2B2B30] text-center capitalize">
                  Login with Facebook
                </h6>
              </Link>
              <div className="cursor-pointer w-[130px] xs:w-[180px] sm:w-[150px] lg:w-[169.63px] bg-white   pt-3 pb-[14.74px] rounded-[5px] overflow-hidden">
                <div className="table mx-auto">
                  <img src={"/images/apple.png"} alt="" />
                </div>
                <h6 className="mt-3 font-medium xs:font-normal font-lexend text-[11px] xs:text-[13px] text-[#2B2B30] text-center capitalize">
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
                mobile: "",
                password: "",
              }}
              validationSchema={validationSchema}
              onSubmit={async (values: any, { setErrors, resetForm }) => {
                setLoaderShow(true);
                const { data } = await AxiosHelper.postData("login", values);
                setLoaderShow(false);
                if (data && data.status) {
                  resetForm();
                  router.push(`/dashboard`);
                  toast.success(data.message);
                } else {
                  toast.error(data.message);
                  setErrors(data.data);
                }
              }}
            >
              <Form action="">
                <div className="max-w-[461px] mx-auto">
                  <div className="mt-10  flex items-center bg-white w-full h-14 md:h-[63px] rounded-[6px]">
                    <span className="ml-5 mr-4 sm:ml-8 sm:mr-6">
                      <IconParkOutlineMail
                        width={25}
                        height={25}
                        className="text-theme"
                      />
                    </span>
                    <Field
                      name="mobile"
                      type="text"
                      placeholder="Enter your Mobile or Email"
                      className="w-full h-full font-lexend placeholder:font-lexend text-sm xs:text-base sm:text-[17px] text-theme placeholder:text-theme placeholder:text-sm xs:placeholder:text-base outline-none "
                    />
                  </div>
                  <ErrorMessage
                    component="div"
                    className="pl-1 text-red-600"
                    name="mobile"
                  />
                </div>
                <div className="max-w-[461px] mx-auto">
                  <div className="mt-7  flex items-center bg-white w-full h-14 md:h-[63px] rounded-[6px]">
                    <span className="ml-5 mr-4 sm:ml-8 sm:mr-6">
                      <IconParkOutlineLock
                        width={25}
                        height={25}
                        className="text-theme"
                      />
                    </span>
                    <Field
                      name="password"
                      type="password"
                      placeholder="Enter your Password"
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
                  <div className="mx-auto mt-10 flex justify-between items-center">
                    <div className="flex items-center ml-0.5">
                      <div className="flex items-center h-5">
                        <Field
                          name="agree"
                          style={{ background: "#000 !important" }}
                          id="remember"
                          aria-describedby="remember"
                          type="checkbox"
                          className="cursor-pointer w-[18px] h-[18px] border border-[#D9D9D9] rounded-sm ocus:ring-3 focus:ring-primary-300"
                        />
                      </div>
                      <div className="ml-3 relative">
                        <label
                          htmlFor="remember"
                          className="font-lexend text-[14px] xs:text-base sm:text-[18.21px] text-[#8A8A8A] cursor-pointer"
                        >
                          Remember me
                        </label>
                      </div>
                    </div>
                    <div className="font-lexend cursor-pointer hover:underline text-[13px] tracking-[-0.26px] text-theme-orange">
                      Forgot your password?
                    </div>
                  </div>
                </div>

                <p className="font-lexend mt-16 max-w-[500px] mx-auto text-[#7E7E7E] text-base sm:text-[17px] leading-[20px] sm:leading-[30.33px] tracking-[-0.36px] text-center">
                  By proceeding, you agree to Adpostman’s{" "}
                  <Link href={"/terms-of-service"} className="text-theme-orange font-normal hover:underline">
                    Terms of Service{" "}
                  </Link>
                  and acknowledge Adpostman’s{" "}
                  <Link href={"/privacy-policy"} className="text-theme-orange font-normal hover:underline">
                    Privacy Policy.
                  </Link>
                </p>
                <div className="mt-[33px] mb-[28px] max-w-[461px] mx-auto rounded-[5.13px] overflow-hidden">
                  <button
                    type="submit"
                    className="w-full py-[14.54px] uppercase bg-theme text-[19.71px] text-white flex justify-center items-center gap-5 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Login{" "}
                    {loaderShow ? (
                      <IconParkOutlineLoadingOne
                        width={25}
                        height={25}
                        className="animate-spin"
                      />
                    ) : (
                      <LaArrowRight
                        className="font-bold"
                        width={25}
                        height={25}
                      />
                    )}
                  </button>
                </div>
                <p className="font-lexend text-base xs:text-[19.67px] tracking-[-0.36px] text-center text-[#A0A0A0]">
                  New to Adpostman?{" "}
                  <Link
                    href={"/register"}
                    className="font-normal text-theme-orange cursor-pointer hover:underline"
                  >
                    {" "}
                    Register Now{" "}
                  </Link>
                </p>
              </Form>
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
