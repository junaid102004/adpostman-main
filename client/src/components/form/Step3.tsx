import type React from "react";
import { useEffect, useRef, useState } from "react";
import TextEditor from "@/components/common/TextEditor";
import TagInput from "@/components/inputFields/TagInput";
import Switch from "@/components/inputFields/Switch";
import SelectField from "@/components/inputFields/SelectField";
import CheckBoxField from "@/components/inputFields/CheckBoxField";
import SmallCheckBox from "@/components/inputFields/SmallCheckBox";
import {
  ErrorMessage,
  Field,
  FieldArray,
  Form,
  Formik,
  type FormikProps,
} from "formik";
import * as Yup from "yup";
import {
  MaterialSymbolsInfoOutline,
  MaterialSymbolsAddCircleOutline,
  MdiArrowLeftThin,
  MaterialSymbolsDeleteOutline,
} from "@/icons/MaterialSymbolsCalendarToday";
import RadioButton from "../inputFields/RadioButton";
import { useAppSelector } from "@/lib/hooks";
import { phoneRegExp } from "@/constant/common";
import AxiosHelper from "@/helper/AxiosHelper";
import { toast } from "react-toastify";
import useFetchApiData from "@/hooks/useFetchApiData";
import CustomSelect from "../inputFields/CustomSelect";
import InputSelectField from "@/components/inputFields/InputSelectField";

interface Step3Props {
  headingType?: number;
  triggerApiCall?: (apiCallFn: () => Promise<void>) => void;
  onApiResponse?: (status: boolean, message: string) => void;
}

const times = [
  "12:00",
  "12:30",
  "01:00",
  "01:30",
  "02:00",
  "02:30",
  "03:00",
  "03:30",
  "04:00",
  "04:30",
  "05:00",
  "05:30",
  "06:00",
  "06:30",
  "07:00",
  "07:30",
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
];

const periods = ["AM", "PM"];

type Day =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

// const validationSchema = Yup.object().shape({
//   title: Yup.string()
//     .required("Title is required")
//     .min(2, "Title must be at least 2 characters")
//     .max(50, "Title cannot exceed 50 characters"),
//   description: Yup.string().required("Description is required").min(10, "Description must be at least 10 characters"),
//   advertisement_tag: Yup.array().of(Yup.string()).min(1, "At least one tag is required"),
//   switchPriceValue: Yup.boolean(),
//   pricing: Yup.string().oneOf(["single", "range"], "Invalid pricing option"),
//   price_type: Yup.number().when("switchPriceValue", {
//     test: (value) => value === true,
//     then: Yup.number().oneOf([1, 2], "Invalid price type").required("Price type is required"),
//     otherwise: Yup.number().nullable(),
//   }),
//   currency: Yup.string().when("switchPriceValue", {
//     test: (value) => value === true,
//     then: Yup.string().required("Currency is required"),
//     otherwise: Yup.string().nullable(),
//   }),
//   price_unit: Yup.string().when("switchPriceValue", {
//     test: (value) => value === true,
//     then: Yup.string().required("Price unit is required"),
//     otherwise: Yup.string().nullable(),
//   }),
//   price: Yup.number().when(["switchPriceValue", "pricing"], {
//     test: (switchPriceValue: boolean, pricing: string) => switchPriceValue && pricing === "single",
//     then: Yup.number().required("Price is required").min(0, "Price cannot be negative"),
//     otherwise: Yup.number().nullable(),
//   }),
//   minPrice: Yup.number().when(["switchPriceValue", "pricing"], {
//     test: (switchPriceValue: boolean, pricing: string) => switchPriceValue && pricing === "range",
//     then: Yup.number().required("Minimum price is required").min(0, "Minimum price cannot be negative"),
//     otherwise: Yup.number().nullable(),
//   }),
//   maxPrice: Yup.number().when(["switchPriceValue", "pricing"], {
//     test: (switchPriceValue: boolean, pricing: string) => switchPriceValue && pricing === "range",
//     then: Yup.number().required("Maximum price is required").min(0, "Maximum price cannot be negative"),
//     otherwise: Yup.number().nullable(),
//   }),
//   switchAdBusinessLabelValue: Yup.boolean(),
//   ad_label: Yup.string().when("switchAdBusinessLabelValue", {
//     test: (value) => value === true,
//     then: Yup.string().required("Ad label is required"),
//     otherwise: Yup.string().nullable(),
//   }),
//   switchCondition_TimeInBusinessValue: Yup.boolean(),
//   condition: Yup.string().when("switchCondition_TimeInBusinessValue", {
//     test: (value) => value === true,
//     then: Yup.string().required("Condition is required"),
//     otherwise: Yup.string().nullable(),
//   }),
//   switchHoursValue: Yup.boolean(),
//   hour_type: Yup.string().when("switchHoursValue", {
//     test: (value) => value === true,
//     then: Yup.string().oneOf(["selected", "alwas"], "Invalid hour type").required("Hour type is required"),
//     otherwise: Yup.string().nullable(),
//   }),
//   opening_hours: Yup.array().of(
//     Yup.object().shape({
//       day: Yup.string().required("Day is required"),
//       open: Yup.string().required("Open time is required"),
//       close: Yup.string().required("Close time is required"),
//     }),
//   ),
// })

const Step3: React.FC<Step3Props> = ({
  headingType = 1,
  triggerApiCall,
  onApiResponse,
}) => {
  const formikRef = useRef<FormikProps<any>>(null);
  const constantPriceType = useAppSelector(
    (state) => state.constantData?.PRICETYPE
  );
  const constantPriceType22 = useAppSelector((state) => state.constantData);

  const { ad } = useAppSelector(
    (store: { advertise: { ad: any } }) => store.advertise
  );
  const { business } = useAppSelector((store) => store?.business);
  const { settings } = useAppSelector((store) => store?.theme);
  const [selectFields, setSelectFields] = useState<string[]>([""]);
  const [loaderShow, setLoaderShow] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("AM");
  const selectedData = headingType === 1 ? ad : business;
  const [tagName, setTagName] = useState<any>(
    headingType === 1
      ? selectedData?.advertisement_tag
      : selectedData?.business_tag
  );

  const {
    data: currencyData,
    loading: currencyLoading,
    error: currencyError,
  } = useFetchApiData<any>({ url: "currency-datatable" });
  const {
    data: priceUnitData,
    loading: priceUnitLoading,
    error: priceUnitError,
  } = useFetchApiData<any>({ url: "priceunit-datatable" });
  const {
    data: adBusinessLabelData,
    loading: adBusinessLabelLoading,
    error: adBusinessLabelError,
  } = useFetchApiData<any>({
    url: `adlabel-datatable?label_type=${headingType}`,
  });
  const {
    data: condition_TimeInBusinessData,
    loading: condition_TimeInBusinesssLoading,
    error: condition_TimeInBusinessError,
  } = useFetchApiData<any>({
    url: `condition-datatable?condition_type=${headingType}`,
  });

  const [selectedDays, setSelectedDays] = useState<Record<Day, boolean>>({
    Monday: false,
    Tuesday: false,
    Wednesday: false,
    Thursday: false,
    Friday: false,
    Saturday: false,
    Sunday: false,
  });

  const handleDaySelection = (day: Day, setFieldValue: any, values: any) => {
    const updatedDays = { ...selectedDays, [day]: !selectedDays[day] };
    setSelectedDays(updatedDays);

    if (updatedDays[day]) {
      setFieldValue("opening_hours", [
        ...values.opening_hours,
        { day, open: "09:00 AM", close: "05:00 PM" },
      ]);
    } else {
      setFieldValue(
        "opening_hours",
        values.opening_hours.filter((item: any) => item.day !== day)
      );
    }
  };
  const {
    data: tagData,
    loading: tagLoading,
    error: tagError,
  } = useFetchApiData<any>({ url: "tag-datatable" });

  const handleTimeChange = (
    day: Day,
    type: "open" | "close",
    value: string,
    setFieldValue: any,
    values: any
  ) => {
    setFieldValue(
      "opening_hours",
      values.opening_hours.map((item: any) =>
        item.day === day ? { ...item, [type]: value } : item
      )
    );
  };


  const validationSchema = Yup.object().shape({
    title: headingType === 1 
      ? Yup.string().required("Title is required").min(2, "Title must be at least 2 characters") 
      : Yup.string(),
    
    business_name: headingType === 2 
      ? Yup.string().required("Business Name is required").min(2, "Business Name must be at least 2 characters") 
      : Yup.string(),
    
    description: headingType === 1 
      ? Yup.string().required("Description is required").min(10, "Description must be at least 10 characters") 
      : Yup.string(),
    
    story: headingType === 2 
      ? Yup.string().required("Story is required").min(10, "Story must be at least 10 characters") 
      : Yup.string(),
    
    advertisement_tag: headingType === 1 
      ? Yup.array().of(Yup.string()).min(1, "At least one tag is required") 
      : Yup.array(),
    
    business_tag: headingType === 2 
      ? Yup.array().of(Yup.string()).min(1, "At least one tag is required") 
      : Yup.array(),
  
    pricing: Yup.string().oneOf(["single", "range"], "Invalid pricing option"),
  
    price_type: Yup.number().when("switchPriceValue", {
      is: true,
      then: (schema) => schema.required("Price type is required").oneOf([1, 2], "Invalid price type"),
    }),
  
    currency: Yup.string().when("switchPriceValue", {
      is: true,
      then: (schema) => schema.required("Currency is required"),
    }),
  
    price_unit: Yup.string().when("switchPriceValue", {
      is: true,
      then: (schema) => schema.required("Price unit is required"),
    }),
  
    price: Yup.number().when(["switchPriceValue", "pricing"], {
      is: (switchPriceValue: boolean, pricing: string) => switchPriceValue && pricing === "single",
      then: (schema) => schema.required("Price is required").min(0, "Price cannot be negative"),
    }),
  
    minPrice: Yup.number().when(["switchPriceValue", "pricing"], {
      is: (switchPriceValue: boolean, pricing: string) => switchPriceValue && pricing === "range",
      then: (schema) => schema.required("Minimum price is required").min(0, "Minimum price cannot be negative"),
    }),
  
    maxPrice: Yup.number().when(["switchPriceValue", "pricing"], {
      is: (switchPriceValue: boolean, pricing: string) => switchPriceValue && pricing === "range",
      then: (schema) => schema.required("Maximum price is required").min(Yup.ref("minPrice"), "Maximum price must be greater than minimum price"),
    }),
  
    switchAdBusinessLabelValue: Yup.boolean(),
  
    ad_label: Yup.string().when("switchAdBusinessLabelValue", {
      is: true,
      then: (schema) => schema.required("Ad label is required"),
    }),
  
    business_label: Yup.string().when("switchAdBusinessLabelValue", {
      is: true,
      then: (schema) => schema.required("Business label is required"),
    }),
  
    switchCondition_TimeInBusinessValue: Yup.boolean(),
  
    condition: Yup.string().when("switchCondition_TimeInBusinessValue", {
      is: true,
      then: (schema) => schema.required("Condition is required"),
    }),
  
    time_in_business: Yup.string().when("switchCondition_TimeInBusinessValue", {
      is: true,
      then: (schema) => schema.required("Time in business is required"),
    }),
  
    year_ago: Yup.number().when("switchCondition_TimeInBusinessValue", {
      is: true,
      then: (schema) => schema.required("Years required"),
    }),
  
    switchHoursValue: Yup.boolean(),
  
    hour_type: Yup.string().when("switchHoursValue", {
      is: true,
      then: (schema) => schema.required("Hour type is required").oneOf(["selected", "always"], "Invalid hour type"),
    }),
  
    opening_hours: Yup.array().when(["switchHoursValue", "hour_type"], {
      is: (switchHoursValue: boolean, hour_type: string) => switchHoursValue && hour_type === "selected",
      then: (schema) => schema.of(
        Yup.object().shape({
          day: Yup.string().required("Day is required"),
          open: Yup.string().required("Open time is required"),
          close: Yup.string().required("Close time is required"),
        })
      ).min(1, "At least one opening hour entry is required"),
    }),
  });
  



  const handleSave = (): Promise<void> => {
    return new Promise((resolve) => {
      formikRef.current?.submitForm();
      resolve();
    });
  };

  useEffect(() => {
    if (triggerApiCall) {
      triggerApiCall(handleSave);
    }
  }, [triggerApiCall, handleSave]); // Added handleSave to dependencies

  return (
    <div className="mb-12 px-6 border rounded-[12px] shadow-allside p-4 bg-white">
      <Formik
        innerRef={formikRef}
        initialValues={{
          title: selectedData?.title,
          business_name: selectedData?.business_name,
          description: selectedData?.description,
          story: selectedData?.story,
          advertisement_tag:
            Array.isArray(selectedData?.advertisement_tag) &&
            selectedData?.advertisement_tag.length > 0 &&
            typeof selectedData?.advertisement_tag[0] === "object"
              ? selectedData?.advertisement_tag.map((tag: any) => tag.id)
              : selectedData?.advertisement_tag,

          business_tag:
            Array.isArray(selectedData?.business_tag) &&
            selectedData?.business_tag.length > 0 &&
            typeof selectedData?.business_tag[0] === "object"
              ? selectedData?.business_tag.map((tag: any) => tag.id)
              : selectedData?.business_tag,
          pricing: selectedData?.pricing,
          price_type: selectedData?.price_type,
          currency: selectedData?.currency,
          price_unit: selectedData?.price_unit,
          price: selectedData?.price,
          minPrice: selectedData?.minPrice,
          maxPrice: selectedData?.maxPrice,
          ad_label: selectedData?.ad_label,
          business_label: selectedData?.business_label,
          condition: selectedData?.condition,
          time_in_business: selectedData?.time_in_business,
          year_ago: selectedData?.year_ago,
          hour_type: selectedData?.hour_type,
          opening_hours: selectedData?.opening_hours,
          specialities:
            selectedData?.specialities?.length == 0
              ? [""]
              : selectedData?.specialities,

          switchHoursValue: true,
          switchCondition_TimeInBusinessValue: true,
          switchPriceValue: true,
          switchAdBusinessLabelValue: true,
        }}
        validationSchema={validationSchema}
        onSubmit={async (values: any, { setErrors, resetForm }) => {
          setLoaderShow(true);

          const formattedOpeningHours = values.opening_hours.filter(
            (hour: any) => hour.open && hour.close
          );

          const submissionData = {
            ...values,
            opening_hours: formattedOpeningHours,
          };

          const url =
            headingType === 1
              ? `createAdspreview/3/${selectedData?._id}`
              : `createBusinessPreview/3/${selectedData?._id}`;
          try {
            const { data } = await AxiosHelper.postData(url, submissionData);
            setLoaderShow(false);
            if (data && data.status) {
              resetForm();
              toast.success(data.message);
              if (onApiResponse) {
                onApiResponse(true, data.message);
              }
            } else {
              toast.error(data.message || data.error);
              setErrors(data.data);
              if (onApiResponse) {
                onApiResponse(false, data.message);
              }
            }
          } catch (error) {
            setLoaderShow(false);
            toast.error("An error occurred while submitting the form");
            if (onApiResponse) {
              onApiResponse(
                false,
                "An error occurred while submitting the form"
              );
            }
          }
        }}
      >
        {({ errors, touched, values, setFieldValue, getFieldProps }) => (
          <Form>
            <div className="flex flex-row gap-4 md:mt-5 md:mb-12 mb-5 mt-3 justify-start items-center">
              <div className="w-[40px] h-[40px] rounded-full bg-[#F2F4F8] flex justify-center items-center">
                <span className="text-theme text-[14px] md:text-[19px] font-medium">
                  3
                </span>
              </div>
              <h3 className="text-center text-[14px] md:text-[19px] font-lexend font-semibold text-theme">
                {headingType == 2 ? "Business" : "Ad"} Details
              </h3>
              <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
            </div>

            <div className="mt-4 flex flex-col justify-start">
              <label
                htmlFor={`${headingType === 1 ? "title" : "business_name"}`}
                className="flex flex-row justify-start text-[14px] md:text-[19px] items-center gap-1 mb-2 text-theme dark:text-gray-300 font-medium"
              >
                <span className="text-theme mr-4">
                  {headingType == 2 ? "Business Name" : "Ad Title"}*
                </span>
                <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
              </label>
              <Field
                type="text"
                id={`${headingType === 1 ? "title" : "business_name"}`}
                name={`${headingType === 1 ? "title" : "business_name"}`}
                placeholder={
                  headingType === 2
                    ? "Write your Business Name..."
                    : "Enter Title"
                }
                className="bg-white text-theme placeholder:text-[#B5B3B3] pl-6 py-5 text-[14px] md:text-[17px] rounded-[13px] border-gray-300 border block w-full p-2.5 outline-none"
              />
              <ErrorMessage
                name={`${headingType === 1 ? "title" : "business_name"}`}
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div className="md:mt-14 mt-6 md:mb-14 mb-10 flex flex-col justify-start">
              <label
                htmlFor={`${headingType === 1 ? "description" : "story"}`}
                className="flex flex-row justify-start text-[14px] md:text-[19px] items-center gap-1 py-4 text-theme dark:text-gray-300 font-medium mb-5 md:mb-10"
              >
                <span className="text-theme pr-3">
                  {headingType == 2 ? "Brand Story" : "Description"}*
                </span>
                <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
              </label>

              <TextEditor
                id={`${headingType === 1 ? "description" : "story"}`}
                placeholder={`${
                  headingType === 1 ? "Enter description" : "Enter Story"
                }`}
                value={headingType === 1 ? values.description : values.story}
                onChange={(content) =>
                  setFieldValue(
                    `${headingType === 1 ? "description" : "story"}`,
                    content
                  )
                }
              />
              <ErrorMessage
                name={`${headingType === 1 ? "description" : "story"}`}
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {headingType == 2 && (
              <div className="mt-12 flex flex-col justify-start">
                <label
                  htmlFor="specialities"
                  className="flex flex-row justify-start text-[14px] md:text-[19px] items-center gap-1 py-4 mb-4 text-theme dark:text-gray-300 font-medium"
                >
                  <span className="text-theme mr-2">
                    Business Specialities*
                  </span>
                  <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
                </label>

                <FieldArray
                  name="specialities"
                  render={(arrayHelpers) => (
                    <>
                      {values?.specialities.map((field: any, index: number) => (
                        <div
                          key={index}
                          className="grid grid-cols-8 gap-4 items-center mb-4"
                        >
                          <div className="col-span-7">
                            <div className="w-full">
                              <input
                                type="text"
                                placeholder="Type your specialties"
                                className="w-full px-5 py-5 text-[19px] outline-none border border-[#D9D9D9] rounded-[13px]"
                                {...getFieldProps(`specialities[${index}]`)}
                              />
                            </div>
                            <ErrorMessage
                              name={`specialities[${index}]`}
                              component="div"
                              className="text-red-500 text-xs mt-1"
                            />
                          </div>
                          <div className="col-span-1 h-[61px] flex justify-start items-end">
                            {index === values?.specialities.length - 1 ? (
                              <button
                                type="button"
                                onClick={() => arrayHelpers.push("")}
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
            )}

            <TagInput
              maxTags={3}
              value={tagName || []}
              onChange={(tags) => {
                const formattedTags = tags.map((tag: any) => {
                  return tag?.id;
                });
                setTagName(tags);
                setFieldValue(
                  `${headingType === 1 ? "advertisement_tag" : "business_tag"}`,
                  formattedTags
                );
              }}
            />
            {/* <TagInput
              maxTags={3}
              value={tagName}
              onChange={(tags) => {

                console.log("tags", tags)
                const formattedTags = tags.map((tag) => tag._id);
                setTagName(tags);

                setFieldValue(
                  headingType === 1 ? "advertisement_tag" : "business_tag",
                  formattedTags //
                );
              }}
            /> */}

            <ErrorMessage
              name={`${
                headingType === 1 ? "advertisement_tag" : "business_tag"
              }`}
              component="div"
              className="text-red-500 text-sm mt-1"
            />

            {headingType == 1 && (
              <div className="flex flex-col justify-start">
                <label
                  htmlFor="switchPriceValue"
                  className="flex flex-row justify-between text-[19px] md:mt-10 mt-7 items-center gap-1 mb-2 text-theme dark:text-gray-300 font-medium"
                >
                  <div className="flex flex-row justify-start items-center gap-1 mb-2 text-[14px] md:text-[19px] font-medium text-theme dark:text-gray-300">
                    <span>Pricing*</span>
                    <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
                  </div>
                  <Switch
                    switchNme="switchPriceValue"
                  defaultChecked={true}
                    onSwitchChange={(newValue) =>
                      setFieldValue("switchPriceValue", newValue)
                    }
                  />
                </label>
              </div>
            )}

            {headingType == 1 && values.switchPriceValue && (
              <>
                <div className="grid md:grid-cols-4 grid-cols-2 justify-start items-center mt-4">
                  <RadioButton
                    text="Single Price"
                    font="font-normal"
                    square={true}
                    size="30"
                    textColor="text-sub-theme"
                    textSize="md:text-[19px] text-[14px]"
                    name="pricing"
                    id="single"
                    value={values.pricing}
                    onChange={(value) => setFieldValue("pricing", value)}
                  />
                  <RadioButton
                    text="Price Range"
                    font="font-normal"
                    square={true}
                    size="30"
                    textColor="text-sub-theme"
                    textSize="md:text-[19px] text-[14px]"
                    name="pricing"
                    id="range"
                    value={values.pricing}
                    onChange={(value) => setFieldValue("pricing", value)}
                  />
                </div>
                <ErrorMessage
                  name="pricing"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
                <div className="mt-10 grid grid-cols-2 gap-5">
                  <div className="flex flex-col">
                    <label className="text-[14px] md:text-[19px] font-medium mb-2 text-theme">
                      Price Type*
                    </label>

                    <CustomSelect
                      name="price_type"
                      value={values?.price_type}
                      options={
                        Array.isArray(constantPriceType) &&
                        constantPriceType.length > 0
                          ? constantPriceType.map((item: any) => ({
                              value: item?.id,
                              label: item?.name?.trim() || "",
                            }))
                          : [
                              {
                                value: "",
                                label: "No price type options available",
                              },
                            ]
                      }
                      onChange={(option: any) =>
                        setFieldValue("price_type", option?.value)
                      }
                      textClass="text-sm xs:text-base sm:text-[17px] text-sub-theme"
                      parentClass="w-full appearance-none rounded-lg border border-stroke dark:border-dark-3 bg-transparent py-5 px-5 font-lexend font-normal text-[14px] md:text-[19px] text-sub-theme outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-gray-2"
                      arrowColor="#83909B"
                      arrowRight="right-5"
                      placeholder="Select Price Type"
                    />

                    <ErrorMessage
                      name="price_type"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[14px] md:text-[19px] mb-2 font-medium text-theme">
                      Currency*
                    </label>
                    {currencyLoading ? (
                      <p>Loading...</p>
                    ) : currencyError ? (
                      <p className="text-red-500">
                        Error loading currency data
                      </p>
                    ) : (
                      <CustomSelect
                        value={values?.currency}
                        name="currency"
                        options={
                          Array.isArray(currencyData?.record)
                            ? currencyData?.record?.map((item: any) => ({
                                value: item?.id,
                                label: item?.name?.trim() || "",
                              }))
                            : []
                        }
                        onChange={(option: any) =>
                          setFieldValue("currency", option?.value)
                        }
                        textClass="text-sm xs:text-base sm:text-[17px] text-sub-theme"
                        parentClass="w-full appearance-none rounded-lg border border-stroke dark:border-dark-3 bg-transparent py-5 px-5 font-lexend font-normal text-[14px] md:text-[19px] text-sub-theme outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-gray-2"
                        arrowColor="#83909B"
                        arrowRight="right-5"
                        placeholder="Country Code"
                      />
                    )}
                    <ErrorMessage
                      name="currency"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>
                </div>

                <div className="mt-10 mb-12 grid grid-cols-2 gap-5">
                  <div className="flex flex-col relative">
                    <label className="text-[14px] md:text-[19px] mb-2 font-lexend font-medium text-theme">
                      {values.pricing === "single"
                        ? "Price*"
                        : "Minimum Price*"}
                    </label>
                    <div className="relative flex rounded-[12px] overflow-hidden border border-[#D9D9D9]">
                      <div className="h-full w-[90px] font-poppins font-medium px-8 bg-[#F2F4F8] flex justify-center items-center text-[41px] text-[#777777]">
                        ₹
                      </div>
                      <Field
                        name={
                          values.pricing === "single" ? "price" : "minPrice"
                        }
                        type="number"
                        placeholder={
                          values.pricing === "single"
                            ? "Enter Price"
                            : "Enter Minimum Price"
                        }
                        className="w-full py-5 px-5 outline-none text-[14px] md:text-[17px] text-theme font-normal rounded-r-[12px]"
                      />
                    </div>
                    <ErrorMessage
                      name={values.pricing === "single" ? "price" : "minPrice"}
                      component="div"
                      className="text-red-500 text-sm mt-1 absolute top-full"
                    />
                  </div>
                  {values.pricing === "range" && (
                    <div className="flex flex-col relative">
                      <label className="text-[14px] md:text-[19px] mb-2 font-lexend font-medium text-theme">
                        Maximum Price*
                      </label>
                      <div className="relative flex rounded-[12px] overflow-hidden border border-[#D9D9D9]">
                        <div className="h-full w-[90px] font-poppins font-medium px-8 bg-[#F2F4F8] flex justify-center items-center text-[41px] text-[#777777]">
                          ₹
                        </div>
                        <Field
                          name="maxPrice"
                          type="number"
                          placeholder="Enter Maximum Price"
                          className="w-full py-5 px-5 outline-none text-[14px] md:text-[17px] text-theme font-normal rounded-r-[12px]"
                        />
                      </div>
                      <ErrorMessage
                        name="maxPrice"
                        component="div"
                        className="text-red-500 text-sm mt-1 absolute top-full"
                      />
                    </div>
                  )}
                  <div className="flex flex-col">
                    <label className="text-[14px] md:text-[19px] mb-2 font-medium text-theme">
                      Price Unit*
                    </label>
                    {priceUnitLoading ? (
                      <p>Loading...</p>
                    ) : priceUnitError ? (
                      <p className="text-red-500">
                        Error loading price unit data
                      </p>
                    ) : (
                      <CustomSelect
                        name="price_unit"
                        value={values?.price_unit}
                        options={
                          Array.isArray(priceUnitData?.record)
                            ? priceUnitData?.record?.map((item: any) => ({
                                value: item?.id,
                                label: item?.name?.trim() || "",
                              }))
                            : []
                        }
                        onChange={(option: any) =>
                          setFieldValue("price_unit", option?.value)
                        }
                        textClass="text-sm xs:text-base sm:text-[17px] text-sub-theme"
                        parentClass="w-full appearance-none rounded-lg border border-stroke dark:border-dark-3 bg-transparent py-5 px-5 font-lexend font-normal text-[14px] md:text-[19px] text-sub-theme outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-gray-2"
                        arrowColor="#83909B"
                        arrowRight="right-5"
                        placeholder="Select Price Unit"
                      />
                    )}
                    <ErrorMessage
                      name="price_unit"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>
                </div>
              </>
            )}

            <div className="md:mt-12 mt-6 flex flex-col justify-start">
              <label
                htmlFor="switchAdBusinessLabelValue"
                className="flex flex-row justify-between items-center gap-1 mb-2 text-sm font-medium text-gray-900 dark:text-gray-300"
              >
                <div className="flex flex-row justify-start items-center gap-1 mb-2 text-[14px] md:text-[19px] font-lexend font-medium text-theme dark:text-gray-300">
                  <span className="text-theme mr-2">
                    {headingType == 1 ? "Ad Label" : "Business Label"}
                  </span>
                  <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
                </div>

                <Switch
                  switchNme="switchAdBusinessLabelValue"
                  defaultChecked={true}
                  onSwitchChange={(newValue) =>
                    setFieldValue("switchAdBusinessLabelValue", newValue)
                  }
                />
              </label>
              {values.switchAdBusinessLabelValue && (
                <>
                  <div className="grid grid-cols-1 gap-2 md:grid-cols-4 cxs:grid-cols-3 justify-start items-center mt-4">
                    {values.switchAdBusinessLabelValue && (
                      <>
                        {adBusinessLabelLoading ? (
                          <p>Loading...</p>
                        ) : adBusinessLabelError ? (
                          <p className="text-red-500">
                            Error loading ad label data
                          </p>
                        ) : (
                          Array.isArray(adBusinessLabelData?.record) &&
                          adBusinessLabelData?.record?.map((item: any) => (
                            <RadioButton
                              key={item?.id}
                              text={item?.name}
                              name={`${
                                headingType === 1
                                  ? "ad_label"
                                  : "business_label"
                              }`}
                              square={true}
                              size="30"
                              font="font-normal"
                              textColor="text-sub-theme"
                              textSize="md:text-[19px] text-[14px]"
                              id={`${item?.id}`}
                              value={
                                headingType === 1
                                  ? values?.ad_label
                                  : values?.business_label
                              }
                              onChange={(value) =>
                                setFieldValue(
                                  `${
                                    headingType === 1
                                      ? "ad_label"
                                      : "business_label"
                                  }`,
                                  value
                                )
                              }
                            />
                          ))
                        )}
                      </>
                    )}
                  </div>
                  <ErrorMessage
                    name={`${
                      headingType === 1 ? "ad_label" : "business_label"
                    }`}
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </>
              )}
            </div>

            <div className="md:mt-12 mt-8 flex flex-col justify-start">
              <label
                htmlFor="switchCondition_TimeInBusinessValue"
                className="flex flex-row justify-between items-center gap-1 mb-2 text-[19px] font-lexend font-medium text-theme dark:text-gray-300"
              >
                <div className="flex flex-row justify-between items-center gap-1 mb-2 text-[14px] md:text-[19px] font-lexend font-medium text-theme dark:text-gray-300">
                  <span>
                    {headingType === 1 ? "Condition" : "Time in Business"}
                  </span>
                  <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
                </div>
                <Switch
                  switchNme="switchCondition_TimeInBusinessValue"
                  defaultChecked={true}
                  onSwitchChange={(newValue) =>
                    setFieldValue(
                      "switchCondition_TimeInBusinessValue",
                      newValue
                    )
                  }
                />
              </label>
              {values.switchCondition_TimeInBusinessValue && (
                <>
                  <div className="grid grid-cols-2 mb-4 md:mb-8 md:grid-cols-4 justify-start items-center mt-4">
                    {values.switchCondition_TimeInBusinessValue && (
                      <>
                        {condition_TimeInBusinesssLoading ? (
                          <p>Loading...</p>
                        ) : condition_TimeInBusinessError ? (
                          <p className="text-red-500">
                            Error loading{" "}
                            {headingType === 1
                              ? "Condition"
                              : "Time in Business"}{" "}
                            data
                          </p>
                        ) : (
                          Array.isArray(condition_TimeInBusinessData?.record) &&
                          condition_TimeInBusinessData?.record.map(
                            (item: any) => (
                              <RadioButton
                                key={item.id}
                                text={item.name}
                                name={`${
                                  headingType === 1
                                    ? "condition"
                                    : "time_in_business"
                                }`}
                                square={true}
                                size="30"
                                font="font-normal"
                                textColor="text-sub-theme"
                                textSize="md:text-[19px] text-[14px]"
                                id={item.id.toString()}
                                value={
                                  headingType === 1
                                    ? values.condition
                                    : values.time_in_business
                                }
                                onChange={(value) => {
                                  setFieldValue(
                                    `${
                                      headingType === 1
                                        ? "condition"
                                        : "time_in_business"
                                    }`,
                                    value
                                  );
                                }}
                              />
                            )
                          )
                        )}
                        {headingType === 2 && (
                          <div className="w-[140px]">
                            <CustomSelect
                              name="year_ago"
                              value={values?.year_ago}
                              options={[
                                {
                                  value: 1,
                                  label: "1 Years",
                                },
                                {
                                  value: 2,
                                  label: "2 Years",
                                },
                                {
                                  value: 3,
                                  label: "3 Years",
                                },
                                {
                                  value: 4,
                                  label: "4 Years",
                                },
                              ]}
                              onChange={(option: any) =>
                                setFieldValue("year_ago", option?.value)
                              }
                              textClass="text-sm xs:text-base sm:text-[17px] text-sub-theme"
                              parentClass="w-full appearance-none rounded-lg border border-stroke dark:border-dark-3 bg-transparent py-2.5 px-5 font-lexend font-normal text-[14px] md:text-[19px] text-sub-theme outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-gray-2"
                              arrowColor="#83909B"
                              arrowRight="right-5"
                              placeholder="Select years"
                            />
                          </div>
                        )}
                      </>
                    )}
                  </div>
                  <ErrorMessage
                    name={`${
                      headingType === 1 ? "condition" : "time_in_business"
                    }`}
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </>
              )}
            </div>

            <div className="md:mt-14 mt-3 flex flex-col justify-start">
              <label
                htmlFor="switchHoursValue"
                className="flex flex-row justify-between items-center gap-1 mb-2 text-[14px] md:text-[19px] font-lexend font-semibold text-theme dark:text-gray-300"
              >
                <div className="flex flex-row justify-start items-center gap-1 mb-2 text-[14px] md:text-[19px] font-medium text-theme dark:text-gray-300">
                  <span className="text-theme">
                    {headingType == 2 ? "Business Hours" : "Opening Hours"}
                  </span>
                  <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
                </div>
                <Switch
                  switchNme="switchHoursValue"
                  defaultChecked={true}
                  onSwitchChange={(newValue) =>
                    setFieldValue("switchHoursValue", newValue)
                  }
                />
              </label>
              {values.switchHoursValue && (
                <>
                  <div className="text-theme grid grid-cols-1 xs:grid-cols-2 gap-2 cmd:grid-cols-4 mb-3 md:mb-6 justify-start items-center mt-4">
                    <RadioButton
                      text="Selected Hours"
                      name="hour_type"
                      id="selected"
                      font="font-normal"
                      square={true}
                      size="30"
                      textColor="text-sub-theme"
                      textSize="md:text-[19px] text-[14px]"
                      value={values.hour_type}
                      onChange={(value) => setFieldValue("hour_type", value)}
                    />
                    <RadioButton
                      text="Always Open"
                      name="hour_type"
                      square={true}
                      size="30"
                      id="alwas"
                      font="font-normal"
                      textColor="text-sub-theme"
                      textSize="md:text-[19px] text-[14px]"
                      value={values.hour_type}
                      onChange={(value) => setFieldValue("hour_type", value)}
                    />
                  </div>
                  <ErrorMessage
                    name="hour_type"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                  {values.hour_type === "selected" && (
                    <div className="grid grid-cols-1 mt-8">
                      {[
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday",
                        "Sunday",
                      ].map((day) => {
                        const isSelected =
                          selectedDays[day as Day] ||
                          values?.opening_hours?.some(
                            (item: any) => item.day === day
                          );
                        const dayData =
                          values?.opening_hours?.find(
                            (item: any) => item.day === day
                          ) || {};
                        return (
                          <div
                            key={day}
                            className="flex flex-wrap justify-between gap-2 sm:gap-0 xl:grid grid-cols-2 mb-4 sm:p-3"
                          >
                            <div className="mb-1 sm:mb-0 flex items-center min-w-[150px] xl:w-auto">
                              <SmallCheckBox
                                name="day"
                                text={day}
                                currentState={isSelected}
                                setCurrentState={() =>
                                  handleDaySelection(
                                    day as Day,
                                    setFieldValue,
                                    values
                                  )
                                }
                              />
                            </div>
                            <div className="w-full sm:w-auto flex items-center gap-2 xs:gap-3 sm:gap-4">
                              <div className="w-[45%] sm:w-[240px] cmd:w-[267px] flex py-1 border rounded-[13px]">
                                {/* Time Select Field */}
                                <div className="w-[60%] cmd:w-[65%]">
                                  <CustomSelect
                                    options={times.map((time) => ({
                                      label: time,
                                      value: time,
                                    }))} // Convert times array to options format
                                    value={
                                      dayData.open?.split(" ")[0] || "09:00"
                                    } // Default to "09:00" if no time is set
                                    onChange={(option: any) => {
                                      const selectedTime = option.value;
                                      const currentPeriod =
                                        dayData.open?.split(" ")[1] || "AM"; // Default to "AM" if no period is set
                                      handleTimeChange(
                                        day as Day,
                                        "open",
                                        `${selectedTime} ${currentPeriod}`, // Combine selected time with current period
                                        setFieldValue,
                                        values
                                      );
                                    }}
                                    placeholder="Select Time"
                                    textClass="text-sm xs:text-base sm:text-[17px] text-theme"
                                    parentClass="border-r border-r-[#B6B6B6] rounded-l-[13px] gap-1 vxs:gap-4 xs:gap-5 w-full bg-transparent py-2.5  pl-2.5 pr-3 xs:px-5 font-lexend font-normal text-[14px] md:text-[19px] text-sub-theme outline-none"
                                    arrowColor="#83909B"
                                    arrowAbsolute={false}
                                    arrowSizeWidth={"15"}
                                    arrowSizeHeight={"7"}
                                  />
                                </div>
                                <div className="w-[40%] cmd:w-[35%]">
                                  {/* Period Select Field */}
                                  <CustomSelect
                                    options={periods.map((period) => ({
                                      label: period,
                                      value: period,
                                    }))} // Convert periods array to options format
                                    value={dayData.open?.split(" ")[1] || "AM"} // Default to "AM" if no period is set
                                    onChange={(option: any) => {
                                      const selectedPeriod = option.value;
                                      const currentTime =
                                        dayData.open?.split(" ")[0] || "09:00"; // Default to "09:00" if no time is set
                                      handleTimeChange(
                                        day as Day,
                                        "open",
                                        `${currentTime} ${selectedPeriod}`, // Combine current time with selected period
                                        setFieldValue,
                                        values
                                      );
                                    }}
                                    placeholder="Select Period"
                                    textClass="text-sm xs:text-base sm:text-[17px] text-theme"
                                    parentClass="w-full bg-transparent py-2.5 pl-2 xs:px-3 rounded-r-[13px] font-lexend font-normal text-[14px] md:text-[19px] text-sub-theme outline-none"
                                    arrowColor="#83909B"
                                    arrowRight="right-0.5 vxs:right-1.5 md:right-3"
                                    arrowSizeWidth={"15"}
                                    arrowSizeHeight={"7"}
                                  />
                                </div>
                              </div>

                              <span className="text-theme font-poppins">
                                to
                              </span>

                              <div className="w-[45%] sm:w-[240px] cmd:w-[267px] flex py-1 border rounded-[13px]">
                                {/* Time Select Field for Close Time */}
                                <div className="w-[60%] cmd:w-[65%]">
                                  <CustomSelect
                                    options={times.map((time) => ({
                                      label: time,
                                      value: time,
                                    }))}
                                    value={
                                      dayData.close?.split(" ")[0] || "05:00"
                                    } // Default to "05:00" if no time is set
                                    onChange={(option: any) => {
                                      const selectedTime = option.value;
                                      const currentPeriod =
                                        dayData.close?.split(" ")[1] || "PM"; // Default to "PM" if no period is set
                                      handleTimeChange(
                                        day as Day,
                                        "close",
                                        `${selectedTime} ${currentPeriod}`, // Combine selected time with current period
                                        setFieldValue,
                                        values
                                      );
                                    }}
                                    placeholder="Select Time"
                                    textClass="text-sm xs:text-base sm:text-[17px] text-theme"
                                    parentClass="border-r border-r-[#B6B6B6] rounded-l-[13px] gap-1 vxs:gap-4 xs:gap-5 w-full bg-transparent py-2.5 pl-2.5 pr-3 xs:px-5 font-lexend font-normal text-[14px] md:text-[19px] text-sub-theme outline-none"
                                    arrowColor="#83909B"
                                    arrowSizeWidth={"15"}
                                    arrowSizeHeight={"7"}
                                    arrowAbsolute={false}
                                  />
                                </div>
                                {/* Period Select Field for Close Time */}
                                <div className="w-[40%] cmd:w-[35%]">
                                  <CustomSelect
                                    options={periods.map((period) => ({
                                      label: period,
                                      value: period,
                                    }))}
                                    value={dayData.close?.split(" ")[1] || "PM"} // Default to "PM" if no period is set
                                    onChange={(option: any) => {
                                      const selectedPeriod = option.value;
                                      const currentTime =
                                        dayData.close?.split(" ")[0] || "05:00"; // Default to "05:00" if no time is set
                                      handleTimeChange(
                                        day as Day,
                                        "close",
                                        `${currentTime} ${selectedPeriod}`, // Combine current time with selected period
                                        setFieldValue,
                                        values
                                      );
                                    }}
                                    placeholder="Select Period"
                                    textClass="text-sm xs:text-base sm:text-[17px] text-theme"
                                    parentClass="w-full bg-transparent py-2.5 pl-2 xs:px-3 font-lexend rounded-r-[13px] font-normal text-[14px] md:text-[19px] text-sub-theme outline-none"
                                    arrowColor="#83909B"
                                    arrowSizeWidth={"15"}
                                    arrowSizeHeight={"7"}
                                    arrowRight="right-0.5 vxs:right-1.5 md:right-3"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="mt-10 mb-7 flex flex-col md:flex-row xxs:gap-4 xxs:justify-center md:justify-between items-center">
              <div className="flex justify-center">
                <img
                  className="w-[40px] h-[35px] "
                  src="/images/new_image.png.svg"
                  alt="Success icon"
                />
                <h5 className="text-theme flex justify-center items-center pl-4 md:text-[18px] ">
                  You have successfully submitted all ad details
                </h5>
              </div>
              <button
                type="submit"
                className="bg-theme font-lexend font-medium text-[18px] text-white px-4 py-1 rounded-[4px]"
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

export default Step3;
