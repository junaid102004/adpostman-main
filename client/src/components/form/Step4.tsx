import React, { useEffect, useRef, useState } from "react";
import * as Yup from "yup";
import VideoPlayer from "@/components/common/VideoPlayer";
import UploadFile from "@/components/inputFields/UploadFile";
import {
  MaterialSymbolsInfoOutline,
  MaterialSymbolsAttachFileRounded,
} from "@/icons/MaterialSymbolsCalendarToday";
import { FormikProps, useFormik } from "formik";
import AxiosHelper from "@/helper/AxiosHelper";
import { toast } from "react-toastify";
import { useAppSelector } from "@/lib/hooks";
import { base64ToFile } from "@/helper/StringHelper";

interface Step4Props {
  headingType?: number;
  triggerApiCall?: (apiCallFn: () => Promise<void>) => void;
  onApiResponse?: (status: boolean, message: string) => void;
}

const Step4: React.FC<Step4Props> = ({
  headingType = 1,
  triggerApiCall,
  onApiResponse,
}) => {
  const formikRef = useRef<FormikProps<any>>(null);
  const { ad } = useAppSelector(
    (store: { advertise: { ad: any } }) => store.advertise
  );
  const { business } = useAppSelector((store) => store?.business);
  const [images, setImages] = useState<File[]>([]);
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [error, setError] = useState<string>("");
  const [videoUrl, setVideoUrl] = useState(""); // State to store video URL

  const selectedData = headingType === 1 ? ad : business;

  const validationSchema = Yup.object().shape({
    video: Yup.string()
    .url("Enter a valid URL").required("Video URL is required"),
    image:
      headingType === 1
        ? Yup.array().min(1, "At least one image is required")
        : Yup.mixed().nullable(),
    logo:
      headingType === 2
        ? Yup.mixed().required("Logo is required")
        : Yup.mixed().nullable(),
    banner:
      headingType === 2
        ? Yup.mixed().required("Banner is required")
        : Yup.mixed().nullable(),
    gallery:
      headingType === 2
        ? Yup.mixed().required("Gallery is required")
        : Yup.mixed().nullable(),
    attachments: Yup.mixed().required("Attachment is required"),
  });

  const handleImageChange = (files: File[]) => {
    // setImages((prev)=> ...prev, files);
    setImages((prev) => [...prev, ...files]);
    formik.setFieldValue("image", [...images, ...files]);
  };

  const handleLogoChange = (file: File | null) => {
    formik.setFieldValue("logo", file);
  };

  const handleBannerChange = (file: File | null) => {
    formik.setFieldValue("banner", file);
  };

  const handleGalleryChange = (file: File | null) => {
    formik.setFieldValue("gallery", file);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files ? event.target.files[0] : null;
    formik.setFieldValue("attachments", file);
  };

  const handleSave = (): Promise<void> => {
    return new Promise((resolve) => {
      formikRef.current?.submitForm();
      resolve();
    });
  };

  useEffect(() => {
    if (triggerApiCall && formikRef.current) {
      triggerApiCall(handleSave);
    }
  }, [triggerApiCall]);

  const formik = useFormik({
    innerRef: formikRef,
    initialValues: {
      video: selectedData?.video,
      image: selectedData?.image,
      logo: selectedData?.logo,
      banner: selectedData?.banner,
      gallery: selectedData?.gallery,
      attachments: selectedData?.attachments,
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        console.log("values||||", values);
        const formData = new FormData();

        // Add video URL
        formData.append("video", values.video);

        // Add images for advertisement
        if (values?.image || values?.gallery) {
          const imageFiles = [
            ...(Array.isArray(values.image)
              ? values.image
              : values.image
              ? [values.image]
              : []),
            ...(Array.isArray(values.gallery)
              ? values.gallery
              : values.gallery
              ? [values.gallery]
              : []),
          ];

          imageFiles.forEach((file) => {
            if (file) {
              formData.append(headingType === 1 ? "image" : "gallery", file);
            }
          });
        }

        // Add business media files
        if (headingType === 2) {
          if (values.logo) formData.append("logo", values.logo);
          if (values.banner) formData.append("banner", values.banner);
        }

        // Add attachment
        if (values.attachments) {
          formData.append("attachments", values.attachments);
        }
        const url =
          headingType === 1
            ? `createAdspreview/4/${ad?._id}`
            : `createBusinessPreview/4/${business?._id}`;

        const { data } = await AxiosHelper.postData(url, formData, true);

        if (data && data.status) {
          resetForm();
          setImages([]);
          toast.success(data.message);
          if (onApiResponse) {
            onApiResponse(true, data.message);
          }
        } else {
          toast.error(data.message || data.error);
          setError(data.data);
          if (onApiResponse) {
            onApiResponse(false, data.message);
          }
        }
      } catch (error) {
        toast.error("Failed to submit data. Please try again.");
        console.error(error);
      }
    },
  });
  const getYouTubeThumbnail = (url?: string) => {
    if (!url) return "/images/default_thumbnail.jpg"; // Default thumbnail

    const match = url.match(
      /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
    );
    return match
      ? `https://img.youtube.com/vi/${match[1]}/maxresdefault.jpg`
      : "/images/default_thumbnail.jpg";
  };
  return (
    <div className="mb-12 px-6 border rounded-[12px] shadow-allside p-4 bg-white">
      <form onSubmit={formik.handleSubmit}>
        <div className="flex flex-row gap-4 md:mt-5 md:mb-8 mb-5 mt-3 justify-start items-center">
          <div className="w-[40px] h-[40px] rounded-full bg-[#F2F4F8] flex justify-center items-center">
            <span className="text-theme text-[16px] font-medium">4</span>
          </div>
          <h3 className="text-center text-[14px] md:text-[19px] pl-2 font-semibold font-lexend text-theme">
            {headingType == 2 ? "Business Media" : "Ad Media"}
          </h3>
          <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
        </div>

        {headingType == 1 && (
          <>
            <div className="mt-8 flex flex-col justify-start">
              <label
                htmlFor="image"
                className="flex flex-row justify-start items-center mb-8 gap-1 text-[14px] md:text-[19px] font-medium text-theme dark:text-gray-300"
              >
                <span className="text-theme">Images*</span>
                <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
              </label>
              <div className="relative w-full">
                <UploadFile
                  text="Upload Image"
                  inputName="image"
                  onFileChange={(files: any) => {
                    formik.setFieldValue("image", files);
                  }}
                  accept="image/*"
                  multipleImages={true}
                  maxImages={5}
                  enableCropping={true}
                  aspectRatio={16 / 9}
                  resImagesArray={true}
                  height="264"
                  initialImage={formik?.values?.image}
                />
              </div>
            </div>
            {formik.errors.image && (
              <p className="text-red-500">{String(formik.errors.image)}</p>
            )}
            <div className="w-full mt-12">
              <ul className="space-y-3">
                <li className="text-sub-theme font-normal text-[14px] md:text-[19px] flex">
                  <span className="bg-[#7F8E9B] mr-2 mt-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                  Lorem Ipsum is simply dummy text of the printing
                </li>
                <li className="text-sub-theme font-normal text-[14px] md:text-[19px] flex">
                  <span className="bg-[#7F8E9B] mr-2 mt-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                  Typesetting industry. Lorem Ipsum has
                </li>
                <li className="text-sub-theme font-normal text-[14px] md:text-[19px] flex">
                  <span className="bg-[#7F8E9B] mr-2 mt-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                  Lorem Ipsum is simply dummy text of the printing
                </li>
              </ul>
            </div>
          </>
        )}

        {headingType == 2 && (
          <div className="mt-16 flex flex-col justify-start">
            <label
              htmlFor="video_url"
              className="flex flex-row justify-start items-center gap-1 text-theme font-lexend font-medium text-[14px] md:text-[19px] dark:text-gray-300 mb-4 md:mb-8"
            >
              <span className="text-theme mr-2">Brand Logo</span>
              <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
            </label>
            <div className="flex flex-col-reverse md:flex-row justify-between xl:grid grid-cols-3 gap-4 ">
              <div className="col-span-2 flex flex-col justify-start items-center">
                <div className="w-full mt-8">
                  <ul className="space-y-3 text-sub-theme">
                    <li className="font-normal text-[14px] md:text-[19px] flex items-center">
                      <span className="bg-sub-theme mr-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                      Lorem Ipsum is simply dummy text of the printing
                    </li>
                    <li className="font-normal text-[14px] md:text-[19px] flex items-center">
                      <span className="bg-sub-theme mr-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                      Typesetting industry. Lorem Ipsum has
                    </li>
                    <li className="font-normal text-[14px] md:text-[19px] flex items-center">
                      <span className="bg-sub-theme mr-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                      Lorem Ipsum is simply dummy text of the printing
                    </li>
                  </ul>
                </div>
              </div>
              <div className="xl:ml-10 mt-5 xl:mt-0 w-[270px] h-[214px] flex flex-col justify-end items-center">
                <UploadFile
                  text="Upload Image"
                  inputName="logo"
                  onFileChange={(files: any) => {
                    formik.setFieldValue("logo", files);
                  }}
                  accept="image/*"
                  multipleImages={false}
                  maxImages={1}
                  enableCropping={true}
                  aspectRatio={16 / 9}
                  height="214"
                  initialImage={[formik?.values?.logo]}
                />
                {formik.errors.logo && (
                  <p className="w-full text-red-500 text-left pt-1 pl-1">
                    {String(formik.errors.logo)}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {headingType == 2 && (
          <>
            <div className="mt-8 flex flex-col justify-start">
              <label
                htmlFor="title"
                className="flex flex-row justify-start items-center gap-1 text-theme font-lexend font-medium text-[14px] md:text-[19px] dark:text-gray-300 mb-4 md:mb-8"
              >
                <span className="text-theme">Banner Image*</span>
                <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
              </label>
              <UploadFile
                text="Upload Image"
                inputName="banner"
                onFileChange={(files: any) => {
                  formik.setFieldValue("banner", files);
                }}
                accept="image/*"
                multipleImages={false}
                maxImages={1}
                enableCropping={true}
                aspectRatio={16 / 9}
                height="264"
                initialImage={[formik?.values?.banner]}
              />
              {formik.errors.banner && (
                <p className="text-red-500">{String(formik.errors.banner)}</p>
              )}
            </div>
            <div className="w-full mt-8">
              <ul className="space-y-3">
                <li className="text-sub-theme font-normal text-[14px] md:text-[19px] flex items-center">
                  <span className="bg-[#7F8E9B] mr-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                  Lorem Ipsum is simply dummy text of the printing
                </li>
                <li className="text-sub-theme font-normal text-[14px] md:text-[19px] flex items-center">
                  <span className="bg-[#7F8E9B] mr-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                  Typesetting industry. Lorem Ipsum has
                </li>
                <li className="text-sub-theme font-normal text-[14px] md:text-[19px] flex items-center">
                  <span className="bg-[#7F8E9B] mr-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                  Lorem Ipsum is simply dummy text of the printing
                </li>
              </ul>
            </div>
          </>
        )}

        {headingType == 2 && (
          <>
            <div className="mt-8 flex flex-col justify-start">
              <label
                htmlFor="title"
                className="flex flex-row justify-start items-center gap-1 text-theme font-lexend font-medium text-[14px] md:text-[19px] dark:text-gray-300 mb-4 md:mb-8"
              >
                <span className="text-theme">Business Gallery*</span>
                <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
              </label>
              <UploadFile
                text="Upload Image"
                inputName="gallery"
                onFileChange={(files: any) => {
                  formik.setFieldValue("gallery", files);
                }}
                accept="image/*"
                multipleImages={true}
                maxImages={5}
                enableCropping={true}
                aspectRatio={16 / 9}
                resImagesArray={true}
                height="264"
                initialImage={formik?.values?.gallery}
              />
              {formik.errors.gallery && (
                <p className="text-red-500">{String(formik.errors.gallery)}</p>
              )}
            </div>
            <div className="w-full mt-8">
              <ul className="space-y-3">
                <li className="text-sub-theme font-normal text-[14px] md:text-[19px] flex items-center">
                  <span className="bg-[#7F8E9B] mr-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                  Lorem Ipsum is simply dummy text of the printing
                </li>
                <li className="text-sub-theme font-normal text-[14px] md:text-[19px] flex items-center">
                  <span className="bg-[#7F8E9B] mr-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                  Typesetting industry. Lorem Ipsum has
                </li>
                <li className="text-sub-theme font-normal text-[14px] md:text-[19px] flex items-center">
                  <span className="bg-[#7F8E9B] mr-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                  Lorem Ipsum is simply dummy text of the printing
                </li>
              </ul>
            </div>
          </>
        )}

        <div className="mt-16 flex flex-col justify-start">
          <label
            htmlFor="video"
            className="flex flex-row justify-start items-center gap-1 text-theme font-lexend font-semibold text-[14px] md:text-[19px] dark:text-gray-300 mb-4 md:mb-8"
          >
            <span className="text-theme">Video URL*</span>
            <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
          </label>
          <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
            <div className="flex flex-col justify-start items-center">
              <input
                type="text"
                id="video"
                name="video"
                onChange={formik.handleChange}
                value={formik.values.video} 
                // onChange={(e) => setVideoUrl(e.target.value)} // Update state on change
                // value={videoUrl}
                placeholder="Enter YouTube or Vimeo URL here..."
                className="bg-white text-theme placeholder:text-sub-theme text-[14px] md:text-[17px] rounded-lg border border-gray-300 block w-full px-4 py-5 outline-none"
              />

              <div className="w-full mt-8">
                <ul className="space-y-3">
                  <li className="text-sub-theme font-normal text-[14px] md:text-[19px] flex items-center">
                    <span className="bg-[#7F8E9B] mr-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                    Lorem Ipsum is simply dummy text of the printing
                  </li>
                  <li className="text-sub-theme font-normal text-[14px] md:text-[19px] flex items-center">
                    <span className="bg-[#7F8E9B] mr-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                    Typesetting industry. Lorem Ipsum has
                  </li>
                  <li className="text-sub-theme font-normal text-[14px] md:text-[19px] flex items-center">
                    <span className="bg-[#7F8E9B] mr-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                    Lorem Ipsum is simply dummy text of the printing
                  </li>
                </ul>
              </div>
            </div>
            {formik.values.video ? (
              <div className="flex flex-col justify-start items-center">
                <VideoPlayer
                  videoUrl={formik.values.video} // Use the entered URL
                  thumbnail={getYouTubeThumbnail(formik.values.video)} // Generate thumbnail dynamically
                  autoPlayDelay={5000}
                  width="100%"
                  height="294px"
                  borderRadius="11px"
                />
              </div>
            ) : (
              <div className="w-full text-[32px] animate-pulse bg-gray-200 rounded-lg h-[300px] xl:w-[520px] flex items-center justify-center text-gray-400">
                No Url provided
              </div>
            )}
          </div>
          {formik.errors.video && (
            <p className="text-red-500">{String(formik.errors.video)}</p>
          )}
        </div>

        <div className="md:mt-20 mt-8 flex flex-col justify-start">
          <label
            htmlFor="attachments"
            className="flex flex-row justify-start items-center gap-1 text-sm font-medium text-gray-900 dark:text-gray-300 mb-4 md:mb-10"
          >
            <span className="font-lexend font-semibold text-theme text-[14px] md:text-[19px]">
              Attachments*
            </span>
            <MaterialSymbolsInfoOutline color="#FF8267" size={20} />
          </label>
          <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
            <div className="flex flex-col justify-start items-center">
              <div className="w-full relative">
                <label
                  htmlFor="attachments"
                  className="shadow-allsideThick flex w-full cursor-pointer items-center justify-start rounded-[13px] border border-solid border-primary p-2"
                >
                  <div className="flex flex-row flex-wrap gap-3 text-[14px] md:text-[19px] py-2 justify-start items-center">
                    <input
                      type="file"
                      name="attachments"
                      id="attachments"
                      accept="application/pdf"
                      className="sr-only"
                      onChange={handleFileChange}
                    />
                    <span className="mx-auto flex h-[50px] w-[50px] items-center justify-center bg-white text-sub-theme">
                      <MaterialSymbolsAttachFileRounded
                        color="#7F8E9B"
                        size={34}
                      />
                    </span>
                    <span className="text-base text-sub-theme text-[19px] text-center font-medium">
                      Upload your PDF, Document & more
                    </span>
                  </div>
                </label>
              </div>
              {formik.errors.attachments && (
                <p className="text-red-500 w-full text-left pt-1 pl-1">
                  {String(formik.errors.attachments)}
                </p>
              )}
              <div className="w-full mt-8">
                <ul className="space-y-3">
                  <li className="text-sub-theme font-normal text-[14px] md:text-[19px] flex items-center">
                    <span className="bg-[#7F8E9B] mr-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                    Lorem Ipsum is simply dummy text of the printing
                  </li>
                  <li className="text-sub-theme font-normal text-[14px] md:text-[19px] flex items-center">
                    <span className="bg-[#7F8E9B] mr-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                    Typesetting industry. Lorem Ipsum has
                  </li>
                  <li className="text-sub-theme font-normal text-[14px] md:text-[19px] flex items-center">
                    <span className="bg-[#7F8E9B] mr-2 flex h-2 w-full max-w-[8px] items-center justify-center rounded-full text-base"></span>
                    Lorem Ipsum is simply dummy text of the printing
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex flex-row justify-center items-center gap-12">
              <div className="flex items-center justify-center w-[110px] h-[110px]">
                <img
                  className="w-full h-full"
                  src="/images/pdf_logo.png"
                  alt=""
                />
              </div>
              <div className="flex items-center justify-center w-[110px] h-[110px]">
                <img
                  className="w-full h-full"
                  src="/images/file_logo.png"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 mb-8 flex flex-col md:flex-row xxs:gap-4 xxs:justify-center md:justify-between items-center">
          <div className="flex justify-center">
            <img
              className="w-[40px] h-[35px]"
              src="/images/new_image.png.svg"
              alt=""
            />
            <h5 className="text-theme flex justify-center items-center pl-4 md:text-[18px]">
              You have successfully submitted all media files
            </h5>
          </div>
          <button
            type="submit"
            className="bg-theme font-lexend font-medium text-[18px] text-white px-4 py-1 rounded-[4px]"
            onClick={handleSave}
          >
            Save
          </button>
        </div>
        {error && <p className="text-red-500">{error}</p>}
      </form>
    </div>
  );
};

export default Step4;
