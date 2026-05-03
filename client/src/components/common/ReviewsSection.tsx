import React, { useEffect, useState } from "react";
import { ProductRatingDisplay } from "./ProductRatingDisplay";
import { ErrorMessage, Field, Form, Formik } from "formik";
import OrangeButton from "./OrangeButton";
import { ProductRatingInteractive } from "./ProductRatingInteractive";
import { toast } from "react-toastify";
import moment from "moment";
import useFetchApiData from "@/hooks/useFetchApiData";
import * as Yup from "yup";
import AxiosHelper from "@/helper/AxiosHelper";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/hooks";

const ReviewsSection = ({
  reference_type,
  reference_id,
}: {
  reference_type: string;
  reference_id: any;
}) => {
  const { isLogin } = useAppSelector((store: any) => store?.user);
  const router = useRouter();
  const numberOfReviews = 5;
  const pageSize = 5;
  const [productRating, setProductRating] = useState(1);
  const [reviews, setReviews] = useState<any>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const {
    data: reviewsData,
    error: reviewsDataError,
    loading: reviewsDataLoading,
  } = useFetchApiData<any>({
    url: `review/?limit=${pageSize}&pageNo=${currentPage}`,

    params: {
      reference_type,
      reference_id,
    },
  });
  
  useEffect(() => {
    if (reviewsData && reviewsData.record) {
      if (currentPage === 1) {
        // Initialize blogs only on the first page
        setReviews(reviewsData.record.slice(0, pageSize));
      } else {
        // Append new data for subsequent pages
        setReviews((prevRevs: any) => [...prevRevs, ...reviewsData.record]);
      }
    }
  }, [reviewsData]);

  // const showMoreReviews = () => {
  //   setDisplayedCount((prev) => prev + numberOfReviews);
  // };
  const showMoreReviews = async () => {
    if (!loadingMore && reviewsData.totalPages > currentPage) {
      setLoadingMore(true);
      // Append new data while keeping the old data
      setReviews((prevReviews: any) => {
        return [...prevReviews];
      });
      // Increment current page
      setCurrentPage((prevPage) => prevPage + 1);
      setLoadingMore(false); // Turn off loading state
    }
  };

  return (
    <>
      <div className="section-gap  col-span-4 justify-center md:px-5 xxs:px-1 ">
        <div className="text-center bg-transparent border-t-4 pb-4">
          <div className="flex flex-row items-center justify-between xxs:p-4 xs:p-4 border-b">
            <div className="flex items-center justify-start flex-row gap-2">
              <p className="sm:text-[20px] xxs:text-[15px] lg:mt-4 lg:mb-4 font-lexend font-bold text-sm xxs:text-xs">
                Reviews
              </p>
              <p className="md:text-[15px] text-white font-lexend font-bold bg-theme rounded-r-[10px] rounded-l-[12px] xxs:px-5 md:px-2 sm:text-sm xxs:text-xs">
                {reviewsData?.count || "0"}
              </p>
            </div>
            <div className="flex items-center justify-start flex-row xxs:gap-1 sm:gap-1">
              <ProductRatingDisplay rating={reviewsData?.avgRating} />
            </div>
          </div>
          {reviews && Array.isArray(reviews) && reviews.length > 0 ? (
            reviews.map((review: any, index: number) => (
              <div
                key={index}
                className="flex flex-col gap-3 md:px-4 xxs:px-0 pt-4 pb-8 border-b"
              >
                <div className="flex flex-row gap-4 mb-2">
                  <div className="h-[60px] w-[60px] rounded-full flex items-center justify-start gap-2 overflow-hidden">
                    <img
                      className="w-full h-full"
                      src={review?.userData?.profile}
                      alt=""
                    />
                  </div>
                  <div className="flex flex-col items-start justify-center">
                    <p className="text-[14px] text-theme font-lexend font-bold">
                      {review?.userData?.name}
                    </p>
                    <p className="text-[14px] text-sub-theme  font-lexend">
                      {moment(review?.createdAt).fromNow()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-start flex-row mb-3 md:gap-1 xxs:gap-0.5">
                  <ProductRatingDisplay rating={review?.rating} />
                </div>
                <div className="text-[14px] text-sub-theme text-left font-lexend mt-2">
                  {review?.comment}
                </div>
              </div>
            ))
          ) : reviewsDataLoading ? (
            <p>Loading reviews...</p>
          ) : (
            <p>No reviews found</p>
          )}

          {reviewsData?.totalPages > currentPage && (
            <div className="flex items-center justify-center mt-5">
              <button
                type="button"
                className="text-white bg-theme-orange font-lexend font-bold rounded-[5px] border border-[#FF8267] px-6 py-2 flex items-center justify-center flex-row gap-2"
                onClick={showMoreReviews}
              >
                Show More Reviews{" "}
                <p className="text-[14px] text-theme font-lexend font-bold bg-white rounded-r-[12px] rounded-l-[12px] px-2">
                  {numberOfReviews}
                </p>
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="col-span-4 justify-center lg:mt-[70px] xxs:mt-[40px] md:mt-[45px]  mb-[55px]">
        <div className="text-[30px] mb-4 md:mb-8 px-4 text-theme font-lexend font-bold">
          Write a Review
        </div>
        <Formik
          initialValues={{
            reference_id,
            reference_type,
            title: "",
            comment: "",
            rating: productRating,
          }}
          validationSchema={Yup.object({
            comment: Yup.string().required("Comment is required"),
            title: Yup.string().required("Title is required"),
          })}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            try {
              if (!isLogin) {
                toast.error("First Login");
                return router.replace("/login");
              }
              const { data } = await AxiosHelper.postData("review", values);
              if (data.status) {
                console.log("Submission successful:", data?.data);
                setReviews((prev: any[]) => [data?.data, ...prev]);
                resetForm();
              } else {
                toast.error(
                  data?.message || "something went wrong, try again later"
                );
              }
            } catch (error) {
              console.error("Submission error:", error);
            }
            setSubmitting(false);
          }}
        >
          {({ isSubmitting, setFieldValue, values }) => {
            useEffect(() => {
              if (reference_id) {
                setFieldValue("reference_id", reference_id);
              }
            }, [reference_id, setFieldValue, isSubmitting]);

            return (
              <Form action="">
                <div className="xs:mt-4 border  rounded-[12px] shadow-allside flex flex-col justify-start bg-white">
                  <div className="flex xs:flex-row xxs:flex-col xs:items-center justify-between gap-2 px-4 md:px-10 md:pt-4 pt-2 xxs:pb-2 md:pb-4">
                    <div className="flex flex-row gap-4 mb-4 mt-4">
                      <div className="h-[60px] w-[60px] rounded-full flex items-center justify-start gap-2 overflow-hidden">
                        <img
                          className="w-full h-full"
                          src="/images/person.png"
                          alt=""
                        />
                      </div>
                      <div className="flex flex-col items-start justify-center">
                        <p className="text-[14px] text-theme font-lexend font-bold">
                          Post as Kanaram
                        </p>
                        <p className="text-[14px] text-[#6E6D6D] font-lexend">
                          Your Opinion matters
                        </p>
                      </div>
                    </div>

                    <div className="flex xxs:flex-row xs:flex-col items-start justify-start gap-2">
                      <div className="text-[14px] text-[#6E6D6D] font-lexend">
                        Your Rating*
                      </div>
                      <div className="flex items-center justify-start flex-row xxs:gap-1 sm:gap-0.5 lg:gap-1.5">
                        <ProductRatingInteractive
                          initialRating={productRating}
                          onRatingChange={(newRating: any) => {
                            setProductRating(newRating);
                            setFieldValue("rating", newRating);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="md:px-10 p-2">
                    <div>
                      <Field
                        type="text"
                        name="title"
                        className="outline-none w-full border bg-[#EAEAEA] rounded-lg p-3 mt-3"
                        placeholder="Enter your title here..."
                      />
                      <ErrorMessage
                        name="title"
                        component="div"
                        className="text-red-500"
                      />
                    </div>
                    <div>
                      <Field
                        as="textarea"
                        name="comment"
                        className="outline-none bg-[#EAEAEA] w-full h-[160px] border rounded-lg p-3 mt-3"
                        placeholder="Enter your comment here..."
                      ></Field>
                      <ErrorMessage
                        name="comment"
                        component="div"
                        className="text-red-500"
                      />
                    </div>
                    <div className="flex flex-row items-center">
                      {/* <div>
              <label
                htmlFor="file-upload"
                className="sm:w-[160px] xxs:w-[140px] text-white bg-theme font-lexend rounded-[8px] xs:px-2 xxs:px-2 py-2 flex items-center justify-center flex-row gap-2 mt-3 cursor-pointer xxs:mb-4 whitespace-nowrap sm:text-[14px] xxs:text-[13px]"
              >
                <MaterialSymbolsAttachFile
                  color="#ffffff"
                  size={24}
                />
                Add Photos
              </label>
              <input
                id="file-upload"
                type="file"
                className="hidden"
              /> 
            </div> */}
                      <p className="xxs:pl-3 flex justify-end sm:hidden text-[#6F6D6D] text-[12px]">
                        Characters limit: 0/500 characters
                      </p>
                    </div>

                    <div className=" flex flex-row mb-5 items-center justify-between">
                      <div className="xxs:hidden mt-0  sm:flex">
                        <p className=" md:mb-3 mt-3 flex text-[#6F6D6D] text-[12px]">
                          Characters limit: 0/500 characters
                        </p>
                      </div>
                      <OrangeButton
                        paddingLeft={"pl-1"}
                        disabled={isSubmitting}
                        text={isSubmitting ? "Submitting..." : "Submit Review"}
                        class_name="w-[220px] mt-4"
                      />
                    </div>
                  </div>
                </div>
              </Form>
            );
          }}
        </Formik>
      </div>
    </>
  );
};

export default ReviewsSection;
