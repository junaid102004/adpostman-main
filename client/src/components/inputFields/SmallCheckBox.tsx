import React from "react";

interface SmallCheckBoxProps {
  text: string;
  currentState: boolean;
  setCurrentState: React.Dispatch<React.SetStateAction<boolean>>;
  name?: any;
}

const SmallCheckBox = ({ text, currentState, setCurrentState, name }: SmallCheckBoxProps) => {
  const handleCheckboxChange = () => {
    setCurrentState(!currentState);
  };

  return (
    <label className="flex items-center space-x-2">
      <input
        type="checkbox"
        name={name}
        className="appearance-none w-[17px] h-[17px] border border-gray-300 rounded-sm checked:bg-theme-orange cursor-pointer"
        checked={currentState}
        onChange={handleCheckboxChange}
      />
      <span
        className={`font-poppins font-medium pl-1.5 ${
          currentState ? "text-theme-orange" : "text-theme"
        } text-[16px]`}
      >
        {text}
      </span>
    </label>
  );
};

export default SmallCheckBox;
