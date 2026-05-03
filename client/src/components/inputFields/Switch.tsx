import React, { useState } from "react";

interface SwitchProps {
  switchNme?: string;
  onSwitchChange: (newValue: boolean) => void;
  defaultChecked?:boolean;
}

const Switch: React.FC<SwitchProps> = ({ switchNme = "default", onSwitchChange, defaultChecked }) => {
  const [isChecked, setIsChecked] = useState(defaultChecked || false);

  const handleCheckboxChange = () => {
    const newValue = !isChecked;
    setIsChecked(newValue);
    onSwitchChange(newValue); 
  };

  return (
    <>
      <label className="flex cursor-pointer select-none items-center">
        <div className="relative">
          <input
            type="checkbox"
            checked={isChecked}
            onChange={handleCheckboxChange}
            className="sr-only"
            name={switchNme}
          />
          <div
            className={`block h-8 w-14 rounded-full transition-colors duration-300 ${
              isChecked ? "bg-theme-orange" : "bg-[#E5E7EB]"
            }`}
          ></div>
          <div
            className={`dot absolute transition-all duration-300 ${
              isChecked ? "right-1" : "left-1"
            } top-1 h-6 w-6 rounded-full bg-white`}
          ></div>
        </div>
      </label>
    </>
  );
};

export default Switch;
