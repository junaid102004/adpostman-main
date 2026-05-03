import { IcBaselineMailOutline } from "@/icons/IcBaselineMailOutline";
import React, { useState } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import AxiosHelper from "@/helper/AxiosHelper";
import { toast } from "react-toastify";
import * as Yup from "yup";
import IconParkOutlineLoadingOne from "@/icons/IconParkOutlineLoadingOne";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required")
    .min(5)
    .max(50),
});

const NewsLetterSubscribe = () => {
  const [loaderShow, setLoaderShow] = useState(false);
  return (
    <div className="section-gap bg-theme px-10 py-16 rounded-[12px]">
      <h3 className="text-center text-3xl sm:text-5xl  lg:text-[41px] leading-10 font-figtree font-extrabold  text-white mb-6">
        Get the latest updates through <br /> our{" "}
        <span className="text-theme-orange">newsletter</span>
      </h3>
      <Formik
        initialValues={{
          email: "",
        }}
        validationSchema={validationSchema}
        onSubmit={async (values: any, { setErrors, resetForm }) => {
          setLoaderShow(true);
          const { data } = await AxiosHelper.postData("newsletter", values);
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
          <div className="flex items-center justify-center mt-6 max-w-[460px] mx-auto rounded overflow-hidden">
            <div className="flex items-center bg-[#F2F4F880] pl-4 w-full">
              <IcBaselineMailOutline />
              <Field
                name="email"
                type="email"
                placeholder="Enter your Email*"
                className="bg-transparent w-full text-white placeholder:text-white p-2 pl-3 focus:outline-none"
              />
            </div>
            <button
              disabled={loaderShow}
              className=" bg-theme-orange text-white py-2 px-2 sm:px-8 font-semibold"
            >
              {loaderShow ? (
                <IconParkOutlineLoadingOne
                  width={25}
                  height={25}
                  className="animate-spin"
                />
              ) : (
                "Subscribe"
              )}
            </button>
          </div>
          <ErrorMessage
            component="div"
            className="pl-1 text-red-600 text-center"
            name="email"
          />
        </Form>
      </Formik>
    </div>
  );
};

export default NewsLetterSubscribe;
