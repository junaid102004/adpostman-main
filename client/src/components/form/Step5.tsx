import React, { useEffect, useRef, useState } from "react";
import {
  Formik,
  Field,
  Form,
  ErrorMessage,
  FieldArray,
  FormikProps,
} from "formik";
import * as Yup from "yup";
import { GoogleMapsEmbed } from "@next/third-parties/google";
import SelectField from "@/components/inputFields/SelectField";
import InputSelectField from "@/components/inputFields/InputSelectField";
import SmallCheckBox from "@/components/inputFields/SmallCheckBox";
import {
  MaterialSymbolsInfoOutline,
  MaterialSymbolsAddCircleOutline,
  MaterialSymbolsLightLockOpenRightOutline,
  MaterialSymbolsLightLockOutline,
  MaterialSymbolsDeleteOutline,
} from "@/icons/MaterialSymbolsCalendarToday";
import { toast } from "react-toastify";
import AxiosHelper from "@/helper/AxiosHelper";
import { useAppSelector } from "@/lib/hooks";
import CustomSelect from "../inputFields/CustomSelect";
import useFetchApiData from "@/hooks/useFetchApiData";

// Updated validation schema to match backend model
const validationSchema = Yup.object({
  name: Yup.string().trim().required("Name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .trim()
    .required("Email is required"),
  website: Yup.string().trim().required("Website is required"),
  phone: Yup.string().trim().required("Phone number is required"),
  whatsapp: Yup.string().trim().required("WhatsApp number is required"),
  phone_code: Yup.string().trim().required("Country code is required"),
  // social_profile: Yup.object({
  //   facebook: Yup.string(),
  //   linkedin: Yup.string(),
  //   instagram: Yup.string(),
  //   youtube: Yup.string(),
  //   x: Yup.string(),
  // }),
  social_profile: Yup.array().of(
    Yup.object().shape({
      platform: Yup.string().required("Platform is required"),
      link: Yup.string().url("Invalid URL").required("Link is required"),
    })
  ),
  address: Yup.string().trim().required("Address is required"),
  zip: Yup.string().trim().required("Zip Code is required"),
  lat: Yup.string(),
  long: Yup.string(),
});

interface Step5Props {
  headingType?: number;
  triggerApiCall?: (apiCallFn: () => Promise<void>) => void;
  onApiResponse?: (status: boolean, message: string) => void;
}

const Step5: React.FC<Step5Props> = ({
  headingType = 1,
  triggerApiCall,
  onApiResponse,
}) => {
  const {
    data: countryData,
    loading: countryLoading,
    error: countryError,
  } = useFetchApiData<any>({
    url: "country-list",
  });
  const formikRef = useRef<FormikProps<any>>(null);
  const { ad } = useAppSelector(
    (store: { advertise: { ad: any } }) => store.advertise
  );
  const { business } = useAppSelector((store) => store?.business);
  const [isLocked, setIsLocked] = useState(false);
  const [isMapShow, setIsMapShow] = useState(true);
  const selectedData = headingType === 1 ? ad : business;

  const apiKey = "AIzaSyDOtPPlkcFthnWLYlcXCIfDakO3tM-GHPY";

  const handleLockPinLocation = () => {
    setIsLocked(!isLocked);
  };

  const handleSave = async (): Promise<void> => {
    return new Promise((resolve) => {
      formikRef.current?.submitForm();
      resolve();
    });
  };

  useEffect(() => {
    if (triggerApiCall) {
      triggerApiCall(handleSave);
    }
  }, [triggerApiCall]);

  return (
    <div className="mb-12 px-6 border rounded-[12px] shadow-allside p-4 bg-white">
      <Formik
        innerRef={formikRef}
        initialValues={{
          name: selectedData?.name,
          email: selectedData?.email,
          website: selectedData?.website,
          phone: selectedData?.phone,
          whatsapp: selectedData?.whatsapp,
          phone_code: selectedData?.phone_code,
          // social_profile: {
          //   facebook: "",
          //   linkedin: "",
          //   instagram: "",
          //   youtube: "",
          //   x: "",
          // },
          social_profile: Object.entries(selectedData?.social_profile || {})
          .filter(([_, link]) => link)
          .map(([platform, link]) => ({ platform, link }))
          .concat(
            Object.values(selectedData?.social_profile || {}).some(link => link) ? [] : [{ platform: "", link: "" }]
          ),
          address: selectedData?.address,
          zip: selectedData?.zip,
          lat: selectedData?.lat,
          long: selectedData?.long,
        }}
        validationSchema={validationSchema}
        onSubmit={async (values, { setErrors, resetForm }) => {
          try {
            const socialProfileData = {
              facebook: "",
              linkedin: "",
              instagram: "",
              youtube: "",
              x: "",
              ...values.social_profile.reduce((acc: any, curr: any) => {
                acc[curr.platform.toLowerCase()] = curr.link || "";
                return acc;
              }, {}),
            };

            const payload = {
              ...values,
              social_profile: socialProfileData,
            };

            const url =
              headingType === 1
                ? `createAdspreview/5/${ad?._id}`
                : `createBusinessPreview/5/${business?._id}`;
            const { data } = await AxiosHelper.postData(url, payload);

            if (data && data.status) {
              toast.success(data.message);
              if (onApiResponse) {
                onApiResponse(true, data.message);
              }
            } else {
              toast.error(data.message);
              setErrors(data.data);
              if (onApiResponse) {
                onApiResponse(false, data.message);
              }
            }
          } catch (error) {
            toast.error("Something went wrong. Please try again.");
          }
        }}
      >
        {({ setFieldValue, values, errors, touched }) => (
          <Form>
            <div className="flex flex-row gap-4 md:mt-5 md:mb-8 mb-5 mt-3 justify-start items-center">
              <div className="w-[40px] h-[40px] rounded-full bg-[#F2F4F8] flex justify-center items-center">
                <span className="text-[14px] md:text-[19px] font-lexend font-semibold text-theme">
                  5
                </span>
              </div>
              <h3 className="text-center text-[14px] md:text-[19px] font-lexend font-semibold text-theme">
                Contact Details
              </h3>
              <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
            </div>

            <div className="mt-8 mb-4 sm:mb-0 sm:mt-5 flex flex-col justify-start">
              <label
                htmlFor="name"
                className="flex flex-row justify-start items-center gap-1 mb-2 font-lexend font-medium text-theme dark:text-gray-300 text-[14px] md:text-[19px]"
              >
                <span>Name*</span>
                <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
              </label>
              <Field
                type="text"
                id="name"
                name="name"
                placeholder="Enter Name"
                className="bg-white text-theme py-4 px-3 outline-none text-[14px] md:text-[17px] rounded-lg border border-gray-300 block w-full p-2.5"
              />
              <ErrorMessage
                name="name"
                component="div"
                className="text-red-500 text-xs mt-[85px] md:mt-[100px] absolute"
              />
            </div>

            <div className="mt-5 mb-6 sm:mb-0 grid sm:grid-cols-2 grid-cols-1 justify-start items-center gap-8">
              <div className="mt-5 flex flex-col justify-start">
                <label
                  htmlFor="email"
                  className="flex flex-row justify-start items-center gap-1 mb-2 font-lexend font-medium text-theme dark:text-gray-300 text-[14px] md:text-[19px]"
                >
                  <span>Email*</span>
                  <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
                </label>
                <Field
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter Email Address"
                  className="bg-white py-4 px-3 outline-none text-theme text-[14px] md:text-[17px] font-normal rounded-lg border border-gray-300 block w-full p-2.5"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-xs mt-[85px] md:mt-[100px] absolute"
                />
              </div>
              <div className="mt-5 mb-4 sm:mb-0 flex flex-col justify-start">
                <label
                  htmlFor="website"
                  className="flex flex-row justify-start items-center gap-1 mb-2 font-lexend font-medium text-theme dark:text-gray-300 text-[14px] md:text-[19px]"
                >
                  <span>Website*</span>
                  <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
                </label>
                <Field
                  type="text"
                  id="website"
                  name="website"
                  placeholder="Enter Website URL"
                  className="bg-white py-4 px-3 outline-none text-theme text-[14px] md:text-[17px] font-normal rounded-lg border border-gray-300 block w-full p-2.5"
                />
                <ErrorMessage
                  name="website"
                  component="div"
                  className="text-red-500 text-xs mt-[90px] md:mt-[100px] absolute"
                />
              </div>
            </div>

            <div className="mt-5 mb-4 sm:mb-0 grid sm:grid-cols-2 grid-cols-1 justify-start items-center gap-8">
              <div className="sm:mt-8 mt-5 flex flex-col justify-start">
                <label
                  htmlFor="phone"
                  className="flex flex-row justify-start items-center gap-1 mb-2 font-lexend font-medium text-theme dark:text-gray-300 text-[14px] md:text-[19px]"
                >
                  <span>Phone*</span>
                  <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
                </label>
                <Field
                  type="text"
                  id="phone"
                  name="phone"
                  placeholder="Enter Phone Number"
                  className="bg-white text-theme py-4 outline-none px-3 text-[14px] md:text-[17px] rounded-lg border border-gray-300 block w-full p-2.5"
                />
                <ErrorMessage
                  name="phone"
                  component="div"
                  className="text-red-500 text-xs mt-[85px] md:mt-[100px] absolute"
                />
              </div>
              <div className="mt-5 mb-4 sm:mb-0 sm:mt-8 flex flex-col justify-start">
                <label
                  htmlFor="whatsapp"
                  className="flex flex-row justify-start items-center gap-1 mb-2 font-lexend font-medium text-theme dark:text-gray-300 text-[14px] md:text-[19px]"
                >
                  <span>Whatsapp*</span>
                  <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
                </label>
                <div className="grid grid-cols-3 gap-4 justify-around items-center">
                  <CustomSelect
                    options={
                      countryLoading
                        ? [{ value: "", label: "Loading..." }]
                        : countryError
                        ? [{ value: "", label: "Failed to load countries" }]
                        : Array.isArray(countryData)
                        ? countryData.map((country: any) => ({
                            value: country?.phone_code,
                            label: `${country?.emoji || ""} ${
                              country?.name || ""
                            }`.trim(),
                          }))
                        : []
                    }
                    value={values?.phone_code}
                    name="phone_code"
                    textClass="text-sm xs:text-base sm:text-[17px] text-sub-theme"
                    parentClass="w-full py-4 pl-2 outline-none rounded-lg border border-stroke bg-transparent"
                    placeholder="Country Code"
                    onChange={(option: any) =>
                      setFieldValue("phone_code", option?.value)
                    }
                  />
                  <Field
                    type="text"
                    id="whatsapp"
                    name="whatsapp"
                    placeholder="Enter Whatsapp No."
                    className="bg-white py-4 outline-none placeholder:text-sub-theme text-theme px-3 text-[14px] md:text-[17px] font-normal rounded-lg border border-gray-300 block w-full p-2.5 col-span-2"
                  />
                </div>
                <ErrorMessage
                  name="whatsapp"
                  component="div"
                  className="text-red-500 text-xs mt-[90px] absolute"
                />
              </div>
            </div>

            <div className="mt-12 flex flex-col justify-start">
              <label
                htmlFor="social_profile"
                className="flex flex-row justify-start items-center gap-1 mb-2 text-[14px] md:text-[20px] font-semibold text-theme font-lexend dark:text-gray-300"
              >
                <span>Social Media Profile*</span>
                <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
              </label>

              <FieldArray
                name="social_profile"
                render={(arrayHelpers) => (
                  <>
                    {values.social_profile.map((field: any, index: any) => (
                      <div
                        key={index}
                        className="grid grid-cols-8 gap-4 items-center mb-4"
                      >
                        <div className="col-span-7">
                          <InputSelectField
                            placeholder="Select a social media"
                            options={["facebook", "linkedin", "instagram", "youtube", "x"]}
                            value={field.platform}
                            linkValue={field.link}
                            onPlatformChange={(value) => {
                              setFieldValue(
                                `social_profile[${index}].platform`,
                                value
                              );
                            }}
                            onLinkChange={(value) => {
                              setFieldValue(
                                `social_profile[${index}].link`,
                                value
                              );
                            }}
                          />
                          <ErrorMessage
                            name={`social_profile[${index}].platform`}
                            component="div"
                            className="text-red-500 text-xs mt-1"
                          />
                          <ErrorMessage
                            name={`social_profile[${index}].link`}
                            component="div"
                            className="text-red-500 text-xs mt-1"
                          />
                        </div>
                        <div className="col-span-1 h-[61px] flex justify-start items-end">
                          {index === values.social_profile.length - 1 ? (
                            <button
                              type="button"
                              onClick={() =>
                                arrayHelpers.push({ platform: "", link: "" })
                              }
                            >
                              <MaterialSymbolsAddCircleOutline
                                color="#949494"
                                size={50}
                              />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => arrayHelpers.remove(index)}
                            >
                              <MaterialSymbolsDeleteOutline
                                color="#FF8267"
                                size={50}
                              />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </>
                )}
              />
            </div>

            <div className="mt-12 flex flex-col justify-start">
              <label
                htmlFor="address"
                className="flex flex-row justify-start items-center gap-1 mb-2 text-theme font-semibold text-[14px] md:text-[20px] dark:text-gray-300"
              >
                <span>Address*</span>
                <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
              </label>
              <Field
                as="textarea"
                id="address"
                name="address"
                placeholder="Type your full address.."
                className="min-h-[140px] bg-white text-theme outline-none pt-[20px] pb-[10px] px-3 text-[14px] md:text-[17px] rounded-lg border border-gray-300 block w-full p-2.5"
              />
              <ErrorMessage
                name="address"
                component="div"
                className="text-red-500 text-xs mt-[165px] md:mt-[185px] absolute"
              />
            </div>

            <div className="mt-12 grid grid-cols-2 justify-start items-center">
              <div className="flex flex-col justify-start">
                <label
                  htmlFor="map"
                  className="flex flex-row justify-start items-center gap-1 mb-4 text-theme md:text-[19px] text-[14px] font-semibold dark:text-gray-300"
                >
                  <span>Map</span>
                  <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
                </label>
              </div>
              <div className="flex flex-col md:flex-row justify-start md:items-center gap-2">
                <label
                  htmlFor="zip"
                  className="w-[50%] flex flex-row justify-start items-center gap-1 text-theme text-[14px] md:text-[19px] font-semibold xxs:pr-3 md:pr-0 dark:text-gray-300"
                >
                  <span className="whitespace-nowrap">
                    Zip Code/Postal Code
                  </span>
                  <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
                </label>

                <div className="w-full flex flex-col">
                  <Field
                    type="text"
                    id="zip"
                    name="zip"
                    placeholder="Enter Zip Code"
                    className="bg-white text-theme outline-none px-3 text-[14px] md:text-[17px] py-4 rounded-lg border border-gray-300 block w-full p-2.5"
                  />
                  <ErrorMessage
                    name="zip"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col justify-start">
              {isMapShow && values.address && (
                <GoogleMapsEmbed
                  apiKey={apiKey}
                  height={350}
                  width="100%"
                  mode="place"
                  q={values.address}
                />
              )}
              {!isMapShow && (
                <div className="bg-gray-300 w-full h-[300px]"></div>
              )}

              <div className="mt-8 flex flex-row justify-between items-center gap-4">
                <SmallCheckBox
                  text="Don't Show the Map"
                  currentState={isMapShow}
                  setCurrentState={setIsMapShow}
                />
                <button
                  type="button"
                  className="flex flex-row justify-center items-center gap-2"
                  onClick={handleLockPinLocation}
                >
                  <span className="w-[20px] h-[20px] flex justify-center items-center border shadow-sm">
                    {!isLocked && (
                      <MaterialSymbolsLightLockOpenRightOutline
                        color="#9A9999"
                        size={16}
                      />
                    )}
                    {isLocked && (
                      <MaterialSymbolsLightLockOutline
                        color="#9A9999"
                        size={16}
                      />
                    )}
                  </span>
                  <span className="text-[14px] md:text-[19px] whitespace-nowrap font-normal font-lexend text-sub-theme dark:text-gray-300">
                    Lock Pin Location
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-14 mb-7 flex flex-col md:flex-row xxs:gap-4 xxs:justify-center md:justify-between items-center">
              <div className="flex justify-center">
                <img
                  className="w-[40px] h-[35px]"
                  src="/images/new_image.png.svg"
                  alt="Success"
                />
                <h5 className="text-theme flex justify-center items-center pl-4 md:text-[18px]">
                  You have successfully submitted your contact details
                </h5>
              </div>
              <button
                type="button"
                className="bg-theme font-lexend font-medium text-[18px] text-white px-4 py-1 rounded-[4px]"
                onClick={handleSave}
              >
                Save
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Step5;
