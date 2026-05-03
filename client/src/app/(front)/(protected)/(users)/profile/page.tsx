"use client";

import React, { useState, useCallback, memo, useEffect } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../../../../lib/store";
import { Formik, Form, Field } from "formik";
import AxiosHelper from "@/helper/AxiosHelper";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { updateUser } from "../../../../../lib/features/user/userSlice";
import Image from "next/image";
import dummyUser from "../../../../../../public/images/user.svg";
import CustomSelect from "@/components/inputFields/CustomSelect";
import { socketIo } from "../../../../../helper/socketIo";
import debounce from "lodash/debounce";

type Link = {
  platform: string;
  url: string;
};

const availablePlatforms = [
  "website",
  "facebook",
  "linkedin",
  "instagram",
  "youtube",
  "X"
];

const Page: React.FC = memo(() => {
  const user = useSelector((state: RootState) => state.user.user);
  const dispatch = useDispatch();
  const [links, setLinks] = useState<Link[]>([]);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [newLink, setNewLink] = useState({ platform: "", url: "" });

  useEffect(() => {
    if (user?.social_profile) {
      const socialLinks = Object.entries(user.social_profile)
        .filter(([_, url]) => url) // Filter out empty URLs
        .map(([platform, url]) => ({ platform, url }));
      setLinks(socialLinks);
    }
  }, [user]);

  const getAvailablePlatforms = () => {
    const usedPlatforms = links.map((link) => link.platform);
    return availablePlatforms.filter(
      (platform) => !usedPlatforms.includes(platform)
    );
  };

  const initialValues = {
    image: user?.profile || "",
    name: user?.name || "",
    email: user?.email || "",
    mobile: user?.mobile || "",
    whatsapp_number: user?.whatsapp_number || "",
    address:
      user?.address ||
      "2nd floor, Soni tower, Plot no 276, opp. Rajasthan Patrika Office, Bhadwasiya, Paota, Jodhpur",
    zipCode: user?.zipCode || "342001",
    about:
      user?.about ||
      "Lorem ipsum dolor sit amet consectetur. Erat auctor a aliquam vel congue luctus. Leo diam cras neque mauris ac arcu elit ipsum dolor sit amet consectetur.",
    // about1: user?.about || (
    //   <>
    //     Lorem ipsum dolor sit amet consectetur. Erat auctor a aliquam vel congue
    //     luctus. Leo diam cras neque mauris ac arcu elit ipsum dolor sit amet
    //     consectetur.
    //     <br /> <br />
    //     Lorem ipsum dolor sit amet consectetur. Erat auctor a aliquam vel congue
    //     luctus. Leo diam cras neque mauris ac arcu elit ipsum dolor sit amet
    //     consectetur.
    //   </>
    // ),
    // website: user?.social_profile?.website || "www.adpostman.com",
    // facebook: user?.social_profile?.facebook || "https://facebook.com",
    // X: user?.social_profile?.X || "https://X.com/",
    // instagram: user?.social_profile?.instagram || "https://instagram.com",
    ...Object.entries(user?.social_profile || {}).reduce((acc: Record<string, string>, [key, value]) => {
      return {
        ...acc,
        [key]: value as string,
      };
    }, {}),
  };
  

  let isOnline = socketIo(user);

  const handleEdit = useCallback((field: string) => {
    setEditingField(field);
  }, []);

  const handleSave = useCallback(
    debounce(async (field: string, value: File | string | Link[]) => {
      try {
        const formData = new FormData();

        // Handle nested fields (e.g., social_profile.website)
        const key = field.startsWith("social_profile.") ? field : field;

        formData.append("key", key);

        if (value instanceof File) {
          formData.append("file", value);
        } else if (Array.isArray(value)) {
          // Convert links array to social_profile object
          const socialProfile = value.reduce((acc: any, link: any) => {
            acc[link.platform.toLowerCase()] = link.url;
            return acc;
          }, {});
          formData.append("value", JSON.stringify(socialProfile)); // Send as JSON string
        } else {
          formData.append("value", value);
        }

        const response = await AxiosHelper.postData(
          "/update-profile-field",
          formData,
          true
        );

        if (response.status === 200) {
          toast.success(response.data.message);
          dispatch(updateUser({ ...response.data.data }));
          setEditingField(null);
        } else {
          toast.error("Failed to save profile data");
        }
      } catch (error) {
        console.error("Error saving profile data:", error);
        toast.error("An error occurred while saving your data.");
      }
    }, 300),
    [dispatch]
  );

  const handleCancel = useCallback(() => {
    setEditingField(null);
  }, []);

  const handleNewLinkAdd = useCallback(() => {
    if (newLink.platform && newLink.url) {
      const updatedLinks = [...links, newLink];
      setLinks(updatedLinks);
      handleSave("social_profile", updatedLinks);
      setNewLink({ platform: "", url: "" });
    }
  }, [newLink, links, handleSave]);

  const handleUpdateLink = (
    index: number,
    field: "platform" | "url",
    value: string
  ) => {
    setLinks((prevLinks) =>
      prevLinks.map((link, i) =>
        i === index ? { ...link, [field]: value } : link
      )
    );
    handleSave("social_profile", links); // Save changes immediately
  };

  const handleSubmit = async (values: typeof initialValues) => {
    try {
      const response = await AxiosHelper.postData("/update-profile", values);

      if (response.status === 200) {
        toast.success("Profile updated successfully");
        dispatch(updateUser({ ...response.data.data }));
      } else {
        toast.error("Failed to update profile");
      }
    } catch (error) {
      console.error("Error updating profile: >>>>", error);
      toast.error("An error occurred while updating your profile.");
    }
  };

  const renderField = useCallback(
    ({
      field,
      label,
      values,
      include = '',
      multiline = false,
      allSideBorder = false,
      labelTextColor = "",
      labelTextSize = "",
      fieldValueColor = "",
      fieldValueSize = "",
      fieldValueWeight,
    }: {
      field: string;
      label: string;
      values: any;
      include?:any;
      multiline?: boolean;
      allSideBorder?: boolean;
      labelTextColor?: string;
      labelTextSize?: string;
      fieldValueColor?: string;
      fieldValueSize?: string;
      fieldValueWeight?: string;
    }) => (
      <div className="w-full mb-[22px]">
        <label
          className={`mb-[5px] block text-[${
            labelTextColor ? labelTextColor : "#222222E5"
          }] ${labelTextSize ? labelTextSize : "text-[17px]"} font-medium`}
        >
          {label}
        </label>
        {editingField === field ? (
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <Field
              as={multiline ? "textarea" : "input"}
              name={field}
              rows={multiline ? 4 : undefined}
              autoFocus
              placeholder="write here..."
              className={`${
                multiline ? "w-full" : ""
              } w-full md:w-[50%] outline-none bg-transparent text-[#B2B2B2E5] text-[16px] ${
                allSideBorder
                  ? "max-w-full md:max-w-[255px] w-full border rounded-[5px] pl-[20px] pt-[3px] pb-[3px] font-normal"
                  : "border-b pt-[2px] pb-[2px] pr-1"
              } border-stroke  focus:border-[#DCDCDC]`}
            />
            <div className="flex gap-5 justify-start md:justify-center items-center mt-4 md:mt-0">
              <button
                type="button"
                className="min-w-[65px] w-full bg-transparent hover:bg-[#263238] border-[1.4px] border-[#263238] rounded-full inline-flex items-center justify-center py-1 px-4 text-center text-[12px] font-medium hover:font-normal tracking-wide text-theme hover:text-white"
                onClick={handleCancel}
              >
                Cancel
              </button>
              <button
                type="button"
                className="min-w-[65px] w-full bg-transparent hover:bg-[#263238] border-[1.4px] border-[#263238] rounded-full inline-flex items-center justify-center py-1 px-4 text-center text-[12px] font-medium hover:font-normal tracking-wide text-theme hover:text-white"
                onClick={() => handleSave(`${include}${field}`, values[field])}
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div
              style={{ color: fieldValueColor ? fieldValueColor : "#222222E5" }}
              className={`${
                allSideBorder
                  ? "max-w-full md:max-w-[255px] w-full border rounded-[5px] pl-[20px] pt-[3px] pb-[3px] font-normal"
                  : ""
              } ${fieldValueSize ? fieldValueSize : "text-[17px]"} ${
                fieldValueWeight ? fieldValueWeight : "font-medium"
              } mt-[2px]`}
            >
              {values[field] || "---"}
            </div>
            <button
              type="button"
              className="border-primary bg-[#F0EFFA] outline-none rounded-full inline-flex items-center justify-center py-[5px] px-[21px] text-center text-[12px] font-medium text-[#1F1F1FCC] mt-0 md:mt-0"
              onClick={() => handleEdit(field)}
            >
              Edit
            </button>
          </div>
        )}
      </div>
    ),
    [editingField, handleCancel, handleSave, handleEdit]
  );

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {({ values, setFieldValue, isSubmitting }) => (
        <Form className="grid grid-cols-1 md:grid-cols-12 mt-12 gap-4">
          {/* Start Left Section */}
          <div className="col-span-1 md:col-span-6">
            <div className="grid grid-cols-1 gap-4">
              {/* Image Section */}
              <div className="col-span-1 w-full border rounded-[10px] pt-5 pb-4 px-5">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="w-[100px] h-[100px] rounded-full overflow-hidden bg-white relative">
                    <Image
                      src={values?.image || dummyUser}
                      alt="Profile Image"
                      fill
                      className="object-cover"
                    />
                  </div>
                  {isOnline ? " Online " : "Offline"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e: any) => {
                      if (e.target.files?.[0]) {
                        handleSave("image", e.target.files[0]);
                      }
                    }}
                    className="hidden"
                    id="upload-image"
                  />

                  <label
                    htmlFor="upload-image"
                    className="cursor-pointer border-primary bg-[#F0EFFA] border rounded-full inline-flex items-center justify-center py-2 px-7 text-center text-[14px] font-medium text-theme mt-4 md:mt-0"
                  >
                    Edit Profile Image
                  </label>
                </div>
              </div>
              {/* Profile Section */}
              <div className="col-span-1 w-full border rounded-[10px] pt-5 pb-4 px-5">
                {renderField({
                  field: "name",
                  label: "Your Name",
                  values,
                  labelTextColor: "#1F1F1FB2",
                })}
                {renderField({
                  field: "email",
                  label: "Email",
                  values,
                  labelTextColor: "#1F1F1FB2",
                })}
                {renderField({
                  field: "mobile",
                  label: "Phone Number",
                  values,
                  labelTextColor: "#1F1F1FB2",
                })}
                {renderField({
                  field: "whatsapp_number",
                  label: "Whatsapp Number",
                  values,
                  labelTextColor: "#1F1F1FB2",
                })}
              </div>
              {/* Address Section */}
              <div className="col-span-1 w-full rounded-[10px] pt-4 pb-4 px-5">
                {renderField({
                  field: "address",
                  label: "Address",
                  values,
                  multiline: true,
                  labelTextColor: "#222222E5",
                  labelTextSize: "text-[22px]",
                  fieldValueColor: "#49454FCC",
                  fieldValueSize: "text-[16px]",
                  fieldValueWeight: "font-normal",
                })}
                <div className="w-full pt-2 mb-4 flex flex-col md:flex-row justify-between items-start md:items-center">
                  <label className="block text-[18px] font-medium text-[#222222E5] mb-2 md:mb-0">
                    Zip Code/Postal Code
                  </label>
                  <Field
                    type="text"
                    name="zipCode"
                    placeholder="Enter Your Zip Code"
                    className="max-w-full md:max-w-[160px] w-full bg-transparent outline-none border border-[#D9D9D9] rounded-[9px] py-[6px] px-6 text-[17px] text-[#B5B3B3]"
                  />
                </div>
                <div className="mt-8 w-full h-[181px] bg-gray-200 rounded-[14px]"></div>
              </div>
            </div>
          </div>
          {/* End Left Section */}

          {/* Start Right Section */}
          <div className="col-span-1 md:col-span-6">
            <div className="grid grid-cols-1 gap-4">
              {/* About Section */}
              <div className="col-span-1 w-full border rounded-[10px] pt-5 pb-4 px-5">
                {renderField({
                  field: "about",
                  label: "About",
                  values,
                  multiline: true,
                  labelTextColor: "#222222E5",
                  labelTextSize: "text-[22px]",
                  fieldValueColor: "#49454FCC",
                  fieldValueSize: "text-[16px]",
                  fieldValueWeight: "font-normal",
                })}
              </div>
              {/* Legal Section */}
              <div className="col-span-1 w-full border rounded-[10px] pt-5 pb-4 px-5">
                <div className="text-[#222222E5] text-[22px] font-medium mb-4">
                  Legal
                </div>
                <div className="w-full mb-4 grid grid-cols-1 md:grid-cols-3 gap-2">
                  <div className="text-[#222222E5] font-medium text-[16px]">
                    Phone
                  </div>
                  <div></div>
                  <div className="flex flex-row justify-start md:justify-center items-center mt-2 md:mt-0">
                    <span className="text-[#1F1F1FCC] text-[12px] bg-[#99FDD2] px-5 py-1 rounded-full">
                      Verified
                    </span>
                  </div>
                </div>
                <div className="w-full mb-4 grid grid-cols-1 md:grid-cols-3 gap-2 justify-between items-center">
                  <div className="text-[#222222E5] font-medium text-[16px]">
                    Email
                  </div>
                  <div className="text-[#FF8267] text-[12px]">Not Verified</div>
                  <div className="flex flex-row justify-start md:justify-center items-center mt-2 md:mt-0">
                    <span className="text-[#1F1F1FCC] text-[12px] border-[1px] border-[#99FDD2] px-3 py-1 rounded-full">
                      Verify Now
                    </span>
                  </div>
                </div>
              </div>
              {/* Links Section */}
              <div className="col-span-1 w-full border rounded-[10px] pt-5 pb-4 px-5">
                <div className="w-full text-[#222222E5] text-[22px] font-medium mb-4">
                  Links
                </div>
                {/* {renderField({
                  field: "website",
                  label: "Website",
                  values,
                  allSideBorder: true,
                  fieldValueSize: "text-[16px]",
                  fieldValueColor: "#A19F9FE5",
                })}
                {renderField({
                  field: "instagram",
                  label: "Instagram",
                  values,
                  allSideBorder: true,
                  fieldValueSize: "text-[16px]",
                  fieldValueColor: "#A19F9FE5",
                })}
                {renderField({
                  field: "facebook",
                  label: "Facebook",
                  values,
                  allSideBorder: true,
                  fieldValueSize: "text-[16px]",
                  fieldValueColor: "#A19F9FE5",
                })} */}
                <div className="pt-1.5">
                  {links?.map((link, index) => (
                    <div
                      key={index}
                      className="w-full flex flex-col md:flex-row items-start md:items-center justify-between space-y-2 md:space-y-0 md:space-x-2 pr-2"
                    >
                      <div className="flex w-full flex-col md:flex-row gap-2 items-start md:items-center">
                        {renderField({
                          field: `${link?.platform}`,
                          label: `${link?.platform}`,
                          values,
                          include:'social_profile.',
                          allSideBorder: true,
                          fieldValueSize: "text-[16px]",
                          fieldValueColor: "#A19F9FE5",
                        })}
                        {/* <div className="w-full md:w-[120px]">
                          <CustomSelect
                            options={getAvailablePlatforms().map(platform => ({
                              label: platform,
                              value: platform,
                            }))}
                            value={newLink.platform}
                            // onChange={(e: any) => {
                            //   const updatedLinks = [...links];
                            //   updatedLinks[index].platform = e.target.value;
                            //   setLinks(updatedLinks);
                            // }}
                            onChange={(e: any) =>
                              setNewLink({ ...newLink, platform: e.target.value })
                            }
                            arrowColor={"#8A8383"}
                            arrowRight={"right-1.5 sm:right-0 p-2"}
                            parentClass="bg-[#f0f1f5] pl-1.5 py-1.5 text-[#222222E5] border rounded-md text-sm md:text-[16px] font-medium w-full md:w-auto"
                            placeholder="Most Relevant"
                          />
                        </div> */}
                        {/* <input
                          type="text"
                          value={link.url}
                          onChange={(e) => {
                            const updatedLinks = [...links];
                            updatedLinks[index].url = e.target.value;
                            setLinks(updatedLinks);
                          }}
                          className="pr-2 pl-[20px] py-1 border rounded-md w-full md:max-w-[256px] text-[16px] text-[#A19F9FE5] outline-none"
                          placeholder="Enter URL"
                        /> */}
                      </div>
                      {/* <button
                        type="button"
                        onClick={() => {
                          const updatedLinks = links.filter(
                            (_, i) => i !== index
                          );
                          setLinks(updatedLinks);
                        }}
                        className="w-[42px] h-[37px] flex justify-center items-center bg-[#F0EFFA] hover:bg-theme hover:text-[#F0EFFA] pb-1 text-[#626262CC] font-normal text-[28px] leading-[1] rounded"
                      >
                        -
                      </button> */}
                    </div>
                  ))}
                  <div className="mt-4 w-full flex flex-col md:flex-row items-start md:items-center justify-between space-y-2 md:space-y-0 md:space-x-2 mb-4 pr-2">
                    <div className="flex w-full flex-col md:flex-row gap-2 items-start md:items-center">
                      <div className="w-full md:w-[120px]">
                        <CustomSelect
                         options={getAvailablePlatforms().map((platform) => ({
                          label: platform,
                          value: platform,
                        }))}
                          value={newLink.platform}
                          onChange={(option: any) =>
                            setNewLink({ ...newLink, platform: option.value })
                          }
                          arrowColor={"#8A8383"}
                          arrowRight={"right-1.5 sm:right-0 p-2"}
                          parentClass="bg-[#f0f1f5] pl-1.5 py-1.5 text-[#222222E5] border rounded-md text-sm md:text-[16px] font-medium w-full md:w-auto"
                          placeholder="Select Platform"
                        />
                      </div>
                      <input
                        type="text"
                        value={newLink.url}
                        onChange={(e) =>
                          setNewLink({ ...newLink, url: e.target.value })
                        }
                        className="pr-2 pl-[20px] py-1 border rounded-md w-full md:max-w-[256px] text-[16px] text-[#A19F9FE5] outline-none"
                        placeholder="Enter URL"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (newLink.platform && newLink.url) {
                          const updatedLinks = [...links, newLink];
                          setLinks(updatedLinks);

                          // Convert links array to social_profile object
                          const socialProfile = updatedLinks.reduce(
                            (acc:any, link:any) => {
                              acc[link.platform.toLowerCase()] = link.url;
                              return acc;
                            },
                            {}
                          );
                          // Save the updated social_profile object to the backend
                          handleSave(newLink.platform, newLink.url);

                          // Reset the newLink state
                          setNewLink({ platform: "", url: "" });
                        }
                      }}
                      className="w-[42px] h-[37px] flex justify-center items-center bg-[#F0EFFA] hover:bg-theme hover:text-[#F0EFFA] pb-1 text-[#626262CC] font-normal text-[28px] leading-[1] rounded"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
              {/* About Section */}
              <div className="col-span-1 w-full border rounded-[10px] pt-5 pb-4 px-5">
                {renderField({
                  field: "about1",
                  label: "About",
                  values,
                  multiline: true,
                  labelTextColor: "#222222E5",
                  labelTextSize: "text-[22px]",
                  fieldValueColor: "#49454FCC",
                  fieldValueSize: "text-[16px]",
                  fieldValueWeight: "font-normal",
                })}
              </div>
            </div>
          </div>
          {/* End Right Section */}
          <div className="col-span-1 md:col-span-12 flex justify-center mt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-theme text-white font-medium text-[16px] rounded-full py-2 px-8 hover:bg-opacity-90 transition-all duration-300"
            >
              {isSubmitting ? "Saving..." : "Save All Changes"}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
});

export default Page;
