import React from "react";

interface OrangeButtonProps {
  text: string;
  paddingLeft?: string;
  class_name?: string;
  disabled?: boolean;
  icon?: React.ReactNode;
  onClick?: () => void;
}

const DefaultSvg = () => (
  <svg
    width="12"
    height="10"
    viewBox="0 0 12 10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6.64603 9.85337C6.59954 9.80693 6.56267 9.75179 6.53751 9.6911C6.51234 9.6304 6.49939 9.56534 6.49939 9.49964C6.49939 9.43394 6.51234 9.36888 6.53751 9.30818C6.56267 9.24749 6.59954 9.19235 6.64603 9.14591L10.2928 5.49991L0.499984 5.49991C0.367379 5.49991 0.240206 5.44723 0.146441 5.35347C0.052676 5.25971 -2.24351e-07 5.13254 -2.18554e-07 4.99994C-2.12758e-07 4.86734 0.052676 4.74017 0.146441 4.64641C0.240207 4.55265 0.367379 4.49998 0.499984 4.49998L10.2928 4.49998L6.64603 0.85397C6.55221 0.760156 6.49951 0.632917 6.49951 0.500244C6.49951 0.367571 6.55221 0.240332 6.64603 0.146518C6.73985 0.0527039 6.86709 -2.23378e-07 6.99977 -2.18567e-07C7.13245 -2.13756e-07 7.25969 0.0527039 7.35351 0.146518L11.8534 4.64622C11.8998 4.69265 11.9367 4.74779 11.9619 4.80849C11.987 4.86918 12 4.93424 12 4.99994C12 5.06565 11.987 5.1307 11.9619 5.1914C11.9367 5.25209 11.8998 5.30724 11.8534 5.35367L7.35351 9.85337C7.30707 9.89985 7.25193 9.93673 7.19123 9.96189C7.13054 9.98705 7.06548 10 6.99977 10C6.93406 10 6.869 9.98705 6.80831 9.96189C6.74761 9.93673 6.69247 9.89985 6.64603 9.85337Z"
      fill="#000000"  
    />
  </svg>
);

const OrangeButton = ({
  text,
  paddingLeft,
  class_name = "sm:mt-[40px] lg:mt-[40px] md:mt-[40px] xs:mt-[10px] w-full max-w-[240px]",
  disabled = false,
  icon = <DefaultSvg />,
  onClick,
}: OrangeButtonProps) => {
  return (
    <button className={class_name} onClick={onClick} disabled={disabled}>
      <div className="max-w-[240px] w-full h-[50.01px] flex items-center justify-center bg-[#ff8267]  rounded-[8.62px] ">
        <span className={`${paddingLeft ? paddingLeft : 'pl-10'} flex items-center ml-3.5 text-center rounded-[8.62px]  w-full h-full text-[14.45px] text-theme overflow-hidden font-medium relative`}>
          {text}
          <div className="flex items-center pl-3.5 bg-[#fc8f78] w-[55px] h-[65px] absolute -right-[3px] -top-[5px] rotate-[375deg] text-[24.12px]">
            <b className="font-medium rotate-[-15deg]">
              {icon}
            </b>
          </div>
        </span>
      </div>
    </button>
  );
};

export default OrangeButton;
