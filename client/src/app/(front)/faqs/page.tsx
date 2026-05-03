"use client";

import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import CommonBanner from "@/components/home/CommonBanner";
import SubHeading from "@/components/home/SubHeading";
import AxiosHelper from "@/helper/AxiosHelper";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useFetchApiData from "@/hooks/useFetchApiData";
import { pageAPI } from "@/constant/common";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required")
    .min(5)
    .max(50),
  question: Yup.string().required("Question is required").min(10).max(200),
});

interface FAQ {
  question: string;
  answer: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  id: number;
  name: string;
  description: string | null;
  image: string | null;
}

interface FAQData {
  faqs: FAQItem[] | any;
  category: FAQCategory;
}

interface AccordionItemProps {
  faq: FAQ;
  isOpen: boolean;
  onClick: () => void;
  bgColor: string;
  quesColor: string;
  onFaqOpenQuesColor: string;
  quesDot: boolean;
  shadow: string;
}

const AccordionItem: React.FC<AccordionItemProps> = ({
  faq,
  isOpen,
  onClick,
  bgColor,
  quesColor,
  onFaqOpenQuesColor,
  quesDot,
  shadow,
}) => (
  <div
    className={`${
      isOpen
        ? "pl-[29px] pr-[19.05px] pt-[27.16px] pb-[32.92px]"
        : "pt-[12px] pb-[10.05px] pl-[29px] pr-[18.91px]"
    } mb-4 rounded-[11.03px] ${shadow} bg-[${bgColor}]  w-full `}
  >
    <button
      onClick={onClick}
      aria-expanded={isOpen}
      className={`flex justify-between items-center w-full  text-left focus:outline-none ${
        quesDot ? `pl-3.5` : ``
      } ${isOpen ? "text-theme-orange" : "text-[#7C848A]"}`}
    >
      <span
        className={`${
          isOpen ? `text-[${onFaqOpenQuesColor}]` : `text-[${quesColor}]`
        } relative text-[15.3px] font-figtree font-bold tracking-[-1%]`}
      >
        {quesDot && (
          <span
            className={`inline-block w-[9px] h-[9px] rounded-full absolute left-[-30px] top-[50%] translate-y-[-50%] bg-[${onFaqOpenQuesColor}]`}
          ></span>
        )}
        {faq.question}
      </span>
      <span
        className={`${
          isOpen ? "-mt-4" : ""
        } rounded-md ml-4 font-figtree font-bold text-[16.97px] text-theme w-[33.95px] h-[33.95px] bg-[#F2F4F8]   flex items-center justify-center`}
      >
        {isOpen ? "-" : "+"}
      </span>
    </button>
    {isOpen && (
      <div
        className={`${isOpen ? "mt-5" : "mt-0"} ${
          quesDot ? `pl-3.5` : ``
        } transition-max-height duration-1000 ease-in-out w-full `}
      >
        <p className="font-figtree font-semibold text-[#777A7D] text-[16.97px] leading-[20.37px] tracking-[-1%]">
          {faq.answer}
        </p>
      </div>
    )}
  </div>
);

const page = () => {
  const pageSize = 10;
  const [tabs, setTabs] = useState(1);
  const [openIndex, setOpenIndex] = useState(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loaderShow, setLoaderShow] = useState(false);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [categories, setCategories] = useState<FAQCategory[]>([]);
  // const [categoryFaqs, setCategoryFaqs] = useState<any>([]);
  const [visibleFaqs, setVisibleFaqs] = useState<number>(10);
  const [allLoaded, setAllLoaded] = useState<boolean>(false);
  const [catgHeadingData, setCatgHeadingData] = useState({
    name: "",
    description: "",
  });
  const [productRating, setProductRating] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const {
    data: faqsData,
    error: faqsError,
    loading: faqsLoading,
  } = useFetchApiData<any>({
    url: `faqs/?limit=${pageSize}`,
  });

  const loadMoreFaqs = async () => {
    if (!loadingMore && faqsDataCategory?.length >= pageSize) {
      setLoadingMore(true);
      
      // Increment current page
      setCurrentPage((prevPage) => prevPage + 1);
      
      setLoadingMore(false); // Turn off loading state
    }
  };
  const handleToggle = (index: any) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const {
    data: faqsDataCategory,
    error: faqsCategoryError,
    loading: faqsCategoryLoading,
  } = useFetchApiData<any>({
    url: `faqs/${tabs}?limit=${pageSize}&pageNo=${currentPage}`,
  });
  const hasFaqs = faqsDataCategory?.length > 0;

  useEffect(() => {
    setCurrentPage(1); // Reset page number when category (tabs) changes
  }, [tabs]);
  
 
  useEffect(() => {
    if (faqsDataCategory && faqsDataCategory) {
      if (currentPage === 1) {
        setFaqs(faqsDataCategory.slice(0, pageSize));
      } else {
        setFaqs((prevFaqs: any) => [...prevFaqs, ...faqsDataCategory]);
      }
    }
  }, [faqsDataCategory]);

  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      try {
        const { data } = await AxiosHelper.getData(`faqCategory`);
        setCategories(data?.data);
        setCatgHeadingData({
          name: data?.data[0]?.name,
          description: data?.data[0]?.description,
        });
        setTabs(data?.data[0]?.id);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);


  return (
    <div>
      <CommonBanner pageAPI={pageAPI?.faq2} />

      <div className="custom-container mx-auto">
        <div className=" flex flex-col items-center justify-center px-0.5 xs:px-0">
          <div className="section-gap flex flex-col items-center justify-center">
            <div className="mx-auto mb-4">
              <SubHeading
                text={`How it works`}
                backgroundColor={"#f2f4f8"}
                textColor={"#93979a"}
              />
            </div>
            <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold  text-theme">
              Frequently Asked{" "}
              <span className="text-theme-orange">Questions</span>
            </h3>
            <p className="subHeading-gap-top font-medium text-base sm:text-[20px] text-theme text-center px-0.5 md:px-0">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. 
            </p>
          </div>

          <div className="mx-2 px-2.5 w-full relative  mt-[85px]">
            <div className="w-full rounded-tl-8 rounded-bl-8 overflow-hidden border-l-[3px] border-l-[#b5babeaf]">
              <div className="w-full bg-[#f2f4f8] py-4 px-2 sm:px-5 rounded-br-xl  rounded-tr-xl xs:rounded-br-full xs:rounded-tr-full  flex flex-col items-center lg:flex-row space-x-4 space-y-4 lg:space-y-0 border-[0.5px] border-l-[0px] border-[#b5babeaf]">
                <div className=" flex sm:space-x-1 lg:space-x-5 items-center gap-2 cmd:gap-0 w-full flex-wrap cxs:flex-nowrap pr-5 cxs:pr-0">
                  <div className="w-full flex items-center bg-white  py-[18px] pl-3 pr-1.5 rounded rounded-r-full cmd:rounded-r-[4px] shadow-sm border border-[#E1E1E1] flex-grow lg:flex-grow-0">
                    <div className="mr-3">
                      <img src={"/images/faqsearchicon.svg"} alt="" />
                    </div>
                    <input
                      type="text"
                      placeholder="Type your question here"
                      className="placeholder:text-theme bg-transparent focus:outline-none flex-grow font-bold text-xs sm:text-[15.04px] text-theme w-full"
                    />
                  </div>
                  <div className="flex items-center justify-around sm:justify-between w-full cxs:w-auto ">
                    <div className="flex -pl-2 pr-2 ">
                      <button className="w-[38px] h-[38px]">
                        <img
                          src={"/images/miceicon.svg"}
                          className="w-full h-full"
                          alt="mic"
                        />
                      </button>
                    </div>
                    <button className="pl-0 lg:pl-[8px] ">
                      <div className="rounded-l-[4px] overflow-hidden">
                        <div className="w-[150px] sm:w-[157.21px] h-[60.03px] flex items-center bg-[#ff8267] rounded-r-full ">
                          <span className="flex items-center ml-3.5 sm:ml-4 text-center rounded-r-full  w-full h-full text-sm sm:text-[20.12px] capitalize text-theme overflow-hidden font-medium relative">
                            Search
                            <div className="flex items-center pl-3.5 bg-[#ff957e] w-[55px] h-[70px] absolute right-[3px] top-[0px] rotate-[375deg] text-[20.12px]">
                              <svg
                                width="25"
                                height="24"
                                className="rotate-[340deg] relative bottom-1"
                                viewBox="0 0 25 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M9.45497 0.15979C11.7759 0.15979 14.0018 1.08178 15.6429 2.72293C17.2841 4.36408 18.2061 6.58996 18.2061 8.9109C18.2061 11.0785 17.4117 13.071 16.1058 14.6059L16.4693 14.9694H17.5329L24.2645 21.701L22.245 23.7205L15.5134 16.9888V15.9252L15.1499 15.5617C13.5618 16.9168 11.5426 17.6614 9.45497 17.662C7.13403 17.662 4.90815 16.74 3.267 15.0989C1.62585 13.4577 0.703857 11.2318 0.703857 8.9109C0.703857 6.58996 1.62585 4.36408 3.267 2.72293C4.90815 1.08178 7.13403 0.15979 9.45497 0.15979ZM9.45497 2.85244C6.08916 2.85244 3.39651 5.54509 3.39651 8.9109C3.39651 12.2767 6.08916 14.9694 9.45497 14.9694C12.8208 14.9694 15.5134 12.2767 15.5134 8.9109C15.5134 5.54509 12.8208 2.85244 9.45497 2.85244Z"
                                  fill="#3A4E5F"
                                />
                              </svg>
                            </div>
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-3 xl:px-0 section-gap">
          <h3 className="text-theme font-figtree font-extrabold text-[30px]  text-center lg:text-left">
            Popular Questions
          </h3>

          <div className="w-full mt-14  sm:grid grid-cols-2 grid-flow-row  gap-x-8 md:gap-x-16 gap-y-4">
            {faqsData?.map((faq: any, index: number) => (
              <AccordionItem
                key={index}
                faq={faq}
                isOpen={openIndex === index}
                bgColor={"#f2f4f8"}
                quesColor={"#3A4E5F"}
                shadow={"shadow-lg"}
                onClick={() => {
                  handleToggle(index);
                }}
                onFaqOpenQuesColor={""}
                quesDot={false}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-20 overflow-hidden">
        <h5 className="text-center font-medium  px-2 text-[17px] cxs:text-[20px] md:text-[25.85px] text-theme mb-6">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry.
        </h5>

        <div>
          <Swiper
            slidesPerView={3}
            centeredSlides={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            loop={true}
            spaceBetween={0}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              768: {
                slidesPerView: 4,
                spaceBetween: 40,
              },
              1024: {
                slidesPerView: 5,
                spaceBetween: 0,
              },
            }}
            modules={[Autoplay, Navigation]}
            style={{ overflow: "visible" }}
            className="mySwiper relative left-0 cxs:left-0.5"
          >
            {categories?.map((category, index) => (
              <SwiperSlide key={index} className="overflow-hidden">
                <div
                  className={`max-w-[239px] my-5 md:my-10 group overflow-hidden mx-1 xs:mx-4 shadow-allside py-[23.3px] rounded-[13px] ${
                    tabs === category.id
                      ? "border-[0.5px] border-[#FF8267]"
                      : "hover:border-[0.5px] hover:border-[#FF8267]"
                  }`}
                  onClick={() => {
                    setTabs(category.id);
                    setCatgHeadingData({
                      name: category?.name || "",
                      description: category?.description || "",
                    });
                  }}
                >
                  <div className="w-[30px] xs:w-[40px] mx-auto">
                    <img
                      src={
                        category.image
                          ? category.image
                          : "/images/faqquestionIcon.svg"
                      }
                      className="w-full mx-auto grayscale-[100%] group-hover:grayscale-0"
                      alt=""
                    />
                  </div>
                  <h6 className="text-[16px] cxs:text-[20px] text-center text-theme font-medium mt-1">
                    {category.name}
                  </h6>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      <div className="custom-container mx-auto my-10">
        {faqs && (
          <div>
            <div>
              <h5 className="text-center font-bold text-[30px] lg:text-[40px] text-theme mb-4 cxs:mb-5 md:mb-6">
                {catgHeadingData?.name}
              </h5>
              <p className="font-medium text-[16px] sm:text-[20px] text-theme text-center">
                {catgHeadingData.description}
              </p>
            </div>
            <div className="flex  flex-col items-center px-2 xl:px-0">
              <div className="w-full mt-14 md:mt-20 grid grid-cols-1 grid-flow-row gap-y-4">
                {hasFaqs ? (
                  faqs?.length > 0 ? (
                    faqs
                      .map((faq: FAQ, index: number) => (
                        <AccordionItem
                          key={index}
                          faq={faq}
                          quesColor="#7C848A"
                          onFaqOpenQuesColor="#FF8267"
                          quesDot={true}
                          shadow="shadow-allside"
                          isOpen={openIndex === index}
                          onClick={() => handleToggle(index)}
                          bgColor="#ffffff" // Set a default background color
                        />
                      ))
                  ) : (
                    <div className="text-center font-medium text-[16px] text-theme">
                      No FAQs Found
                    </div>
                  )
                ) : (
                  <div className="text-center font-medium text-[16px] text-theme">
                    No FAQs Found
                  </div>
                )}
              </div>
              {faqsDataCategory?.length >= pageSize  && (
                <button
                  onClick={loadMoreFaqs}
                  aria-label="Load more FAQs"
                  role="button"
                  className="mt-[55px] w-full cxs:w-auto "
                >
                  <div className="w-full cxs:w-[239px] h-[50.01px] flex items-center justify-center bg-theme rounded-[8.62px] ">
                    <span className=" flex items-center ml-3.5 pl-10 text-center rounded-[8.62px]  w-full h-full text-[14.45px] text-theme-orange overflow-hidden font-medium relative">
                      More FAQ's
                      <div className="flex items-center pl-3.5 bg-[#4F6679] w-[55px] h-[65px] absolute -right-[3px] -top-[5px] rotate-[375deg] text-[24.12px]">
                        <b className="font-medium -rotate-12">
                          <svg
                            width="12"
                            height="10"
                            viewBox="0 0 12 10"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M6.64603 9.85337C6.59954 9.80693 6.56267 9.75179 6.53751 9.6911C6.51234 9.6304 6.49939 9.56534 6.49939 9.49964C6.49939 9.43394 6.51234 9.36888 6.53751 9.30818C6.56267 9.24749 6.59954 9.19235 6.64603 9.14591L10.2928 5.49991L0.499984 5.49991C0.367379 5.49991 0.240206 5.44723 0.146441 5.35347C0.052676 5.25971 -2.24351e-07 5.13254 -2.18554e-07 4.99994C-2.12758e-07 4.86734 0.052676 4.74017 0.146441 4.64641C0.240207 4.55265 0.367379 4.49998 0.499984 4.49998L10.2928 4.49998L6.64603 0.85397C6.55221 0.760156 6.49951 0.632917 6.49951 0.500244C6.49951 0.367571 6.55221 0.240332 6.64603 0.146518C6.73985 0.0527039 6.86709 -2.23378e-07 6.99977 -2.18567e-07C7.13245 -2.13756e-07 7.25969 0.0527039 7.35351 0.146518L11.8534 4.64622C11.8998 4.69265 11.9367 4.74779 11.9619 4.80849C11.987 4.86918 12 4.93424 12 4.99994C12 5.06565 11.987 5.1307 11.9619 5.1914C11.9367 5.25209 11.8998 5.30724 11.8534 5.35367L7.35351 9.85337C7.30707 9.89985 7.25193 9.93673 7.19123 9.96189C7.13054 9.98705 7.06548 10 6.99977 10C6.93406 10 6.869 9.98705 6.80831 9.96189C6.74761 9.93673 6.69247 9.89985 6.64603 9.85337Z"
                              fill="#FF8267"
                            />
                          </svg>
                        </b>
                      </div>
                    </span>
                  </div>
                </button>
              )}
            </div>
          </div>
        )}

        <div className="mx-2 lg:mx-0">
          <div className="mt-40 mb-32 mx-auto rounded-[20px] max-w-[877.65px] shadow-allside pt-[61px] pb-[69px] px-[10px] sm:px-[20px] md:px-[55px]">
            <h5 className="text-center font-figtree font-extrabold text-[35px] leading-[40px] md:text-[40px] tracking-[-1%] text-theme">
              Didn't find an <span className="text-theme-orange">Answer?</span>
            </h5>
            <p className="mt-7 text-center font-medium text-[16px] cxs:text-[18px] md:text-[20px] text-theme">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>

            <Formik
              initialValues={{
                email: "",
                question: "",
              }}
              validationSchema={validationSchema}
              onSubmit={async (values: any, { setErrors, resetForm }) => {
                setLoaderShow(true);
                const { data } = await AxiosHelper.postData("send-faq", values);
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
                <div className="grid grid-cols-1 my-6">
                  <div className="relative flex bg-[#F2F4F8] py-4 pl-4 xs:pl-10  rounded-[6px]">
                    <span className="pr-4 xs:pr-10">
                      <svg
                        width="22"
                        height="21"
                        viewBox="0 0 22 21"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M1.70444 17.5676C1.70444 16.33 2.1961 15.143 3.07127 14.2678C3.94644 13.3926 5.13343 12.901 6.3711 12.901H15.7044C16.9421 12.901 18.1291 13.3926 19.0043 14.2678C19.8794 15.143 20.3711 16.33 20.3711 17.5676C20.3711 18.1865 20.1253 18.78 19.6877 19.2176C19.2501 19.6551 18.6566 19.901 18.0378 19.901H4.03777C3.41893 19.901 2.82544 19.6551 2.38785 19.2176C1.95027 18.78 1.70444 18.1865 1.70444 17.5676Z"
                          stroke="#3A4E5F"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M11.0378 8.23431C12.9708 8.23431 14.5378 6.66731 14.5378 4.73431C14.5378 2.80132 12.9708 1.23431 11.0378 1.23431C9.10477 1.23431 7.53777 2.80132 7.53777 4.73431C7.53777 6.66731 9.10477 8.23431 11.0378 8.23431Z"
                          stroke="#3A4E5F"
                          strokeWidth="2"
                        />
                      </svg>
                    </span>
                    <Field
                      name="email"
                      type="email"
                      placeholder="Enter your Email"
                      className=" relative outline-none text-[18px] placeholder:text-theme text-theme bg-[#F2F4F8]"
                    />
                  </div>
                  <ErrorMessage
                    component="div"
                    className="absolute pl-1 mt-[60px]  text-red-600  mb-2"
                    name="email"
                  />
                </div>
                <div className="grid grid-cols-1 my-6">
                  <div className="flex bg-[#F2F4F8] py-4 pl-4 xs:pl-10  rounded-[6px]">
                    <span className="pr-4 xs:pr-10">
                      <svg
                        width="22"
                        height="21"
                        viewBox="0 0 22 21"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M1.70444 17.5676C1.70444 16.33 2.1961 15.143 3.07127 14.2678C3.94644 13.3926 5.13343 12.901 6.3711 12.901H15.7044C16.9421 12.901 18.1291 13.3926 19.0043 14.2678C19.8794 15.143 20.3711 16.33 20.3711 17.5676C20.3711 18.1865 20.1253 18.78 19.6877 19.2176C19.2501 19.6551 18.6566 19.901 18.0378 19.901H4.03777C3.41893 19.901 2.82544 19.6551 2.38785 19.2176C1.95027 18.78 1.70444 18.1865 1.70444 17.5676Z"
                          stroke="#3A4E5F"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M11.0378 8.23431C12.9708 8.23431 14.5378 6.66731 14.5378 4.73431C14.5378 2.80132 12.9708 1.23431 11.0378 1.23431C9.10477 1.23431 7.53777 2.80132 7.53777 4.73431C7.53777 6.66731 9.10477 8.23431 11.0378 8.23431Z"
                          stroke="#3A4E5F"
                          strokeWidth="2"
                        />
                      </svg>
                    </span>

                    <Field
                      as="textarea"
                      rows="4"
                      cols="50"
                      name="question"
                      placeholder="Type your Question"
                      className="outline-none h-[118px] w-full placeholder:text-[18px] placeholder:text-theme bg-[#F2F4F8]"
                    />
                  </div>
                  <ErrorMessage
                    component="div"
                    className="pl-1 text-red-600 mt-2 mb-2"
                    name="question"
                  />
                </div>
                <div className="max-w-[540px] mx-auto">
                  <button
                    type="submit"
                    className="w-full text-[20px] sm:text-[23px] text-[#FFFFFF] bg-[#FF8267] uppercase py-2.5 rounded-[6px]"
                  >
                    Submit
                  </button>
                </div>
              </Form>
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
