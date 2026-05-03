import React from "react";
import RadioButton from "@/components/inputFields/RadioButton";
import { MaterialSymbolsShieldQuestionOutline } from "@/icons/MaterialSymbolsShieldQuestionOutline";

interface InfoCardProps {
  title: string;
  description: string;
  isShowRadio?: boolean;
}

export const InfoCard: React.FC<InfoCardProps> = ({
  title,
  description,
  isShowRadio = false,
}) => {
  return (
    <div className="section-gap flex flex-row mx-4 md:mx-0 bg-white shadow-allside rounded-[16px] px-5 p-12 gap-4 relative">
      {/* {isShowRadio && (
        <div className="text-theme absolute top-2 right-2">
          <RadioButton
            text=""
            name="course"
            id="course1"
            value="1"
            onChange={(value) => console.log(value)}
          />
        </div>
      )} */}

      <div className="text-theme">
        <MaterialSymbolsShieldQuestionOutline />
      </div>
      <div>
        <h4 className="text-theme text-[20px] font-bold pb-2">{title}</h4>
        <p className="text-sub-theme text-[16px] leading-6">{description}</p>
      </div>
    </div>
  );
};

const CourseInfo: React.FC = () => {
  return (
    <div className=" font-lexend custom-container  md:px-5 mx-auto grid md:grid-rows-1 grid-cols-1 md:grid-cols-2 items-center gap-4 lg:gap-12 justify-center">
      <InfoCard
        title="Free Course"
        description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's."
        isShowRadio={true}
      />
      <InfoCard
        title="Free Course"
        description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's."
      />
    </div>
  );
};

export default CourseInfo;
