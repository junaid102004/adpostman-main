"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import SubHeading from "../home/SubHeading";
import AxiosHelper from "@/helper/AxiosHelper";

const AccordionItem = ({
  faq,
  isOpen,
  onClick,
}: {
  faq: { question: string; answer: string };
  isOpen: boolean;
  onClick: () => void;
}) => (
  <div
    className={`${
      isOpen
        ? "pl-[29px] pr-[19.05px] pt-[27.16px] pb-[32.92px]"
        : "pt-[14px] pb-[12.05px] pl-[20px] pr-[18.91px]"
    } relative mb-4 rounded-[11.03px] bg-white shadow-xl w-full`}
  >
    <button
      onClick={onClick}
      aria-expanded={isOpen}
      className={`flex  justify-between items-center w-full text-left focus:outline-none ${
        isOpen ? "text-theme-orange" : "text-[#7C848A]"
      }`}
    >
      {/* Dot on the left side of the question */}
      <div
        className={`w-2.5 h-2.5  bg-[#FF8267] rounded-full mr-4 ${
          isOpen ? "inline-block" : "inline-block"
        }`}
        // The dot stays inline with the question
      />
      
      <span className="text-[16.97px] font-figtree font-bold tracking-[-1%]">
        {faq.question}
      </span>

      <span
  className={`${
    isOpen ? "-mt-4" : ""
  } rounded-md ml-auto font-figtree font-bold text-[16.97px] text-theme w-[33.95px] h-[33.95px] bg-[#F2F4F8] flex items-center justify-center`}
>
  {isOpen ? "-" : "+"}
</span>

    </button>
    
    {isOpen && (
      <div
        className={`${
          isOpen ? "mt-5" : "mt-0"
        } transition-max-height duration-1000 ease-in-out w-full xl:w-[517px]`}
      >
        <p className="font-figtree font-semibold text-[#777A7D] text-[16.97px] leading-[20.37px] tracking-[-1%]">
          {faq.answer}
        </p>
      </div>
    )}
  </div>
);



const Faqs = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
  }, []);
  const buttonClickHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (isClient) {
      router.push("/faqs");
    }
  };

  const [faqs, setFaqs] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await AxiosHelper.getData("faqs");
        setFaqs(data?.data);
      } catch (error) {
        console.error("Error fetching featured advertisements:", error);
      }
    };

    fetchData();
  }, []);

  const handleToggle = (index: any) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="section-gap">
      <div className="custom-container mx-auto pb-[50px] px-3 xl:px-0">
      <div className="flex flex-col sm:flex-row justify-between">
        <div>
          <SubHeading
            text={"How it works"}
            backgroundColor={"#f2f4f8"}
            textColor={"#93979a"}
          />
          <h3 className="mr-4 sm:mr-0 text-left text-[28px] sm:text-3xl md:text-4xl lg:text-[40px] font-figtree font-extrabold text-theme mt-5 mb-6">
            Frequently Asked{" "}
            <span className="text-theme-orange">Questions</span>
          </h3>
          <p className="font-medium text-base sm:text-[18px] md:text-[20px] text-[#898B96] mb-8 sm:mb-0 mt-2 sm:mt-10 text-left">
            Lorem Ipsum is simply dummy text.
          </p>
        </div>
        <button className="self-end" onClick={buttonClickHandler}>
          <div className="w-[140px] sm:w-[170px] h-[40px] sm:h-[48.73px] flex items-center bg-[#ff8267] rounded-[7.50px]">
            <span className="flex items-center ml-5 text-center rounded-[4.78px] w-full h-full text-[14.45px] capitalize text-theme overflow-hidden font-medium relative">
              View all
              <div className="flex items-center justify-center bg-[#fc8f78] w-[50px] h-[60px] absolute -right-[4px] -top-[7px] sm:-top-[5px] rotate-[375deg] text-[11.50px]">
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
      <div className="flex justify-center flex-col gap-3 py-10 w-full">
        {faqs.map((faq, index) => (
          <AccordionItem
            key={index}
            faq={faq}
            isOpen={openIndex === index}
            onClick={() => handleToggle(index)}
          />
        ))}
      </div >
    </div>
   
    </div>
  );
};

export default Faqs;
