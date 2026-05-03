import React from "react";
import { useField } from "formik";

interface CheckBoxFieldProps {
  text: string;
  name: string;
}

const CheckBoxField: React.FC<CheckBoxFieldProps> = ({ text, name }) => {
  const [field, , helpers] = useField(name);
  const isChecked = field.value;

  const handleCheckboxChange = () => {
    helpers.setValue(!isChecked);
  };

  return (
    <label className="flex items-center space-x-2">
      <input
        type="checkbox"
        className="appearance-none w-6 h-6 border-2 border-gray-300 rounded-md checked:bg-theme-orange cursor-pointer"
        checked={isChecked}
        onChange={handleCheckboxChange}
      />
      <span
        className={`${
          isChecked ? "text-theme-orange" : "text-theme"
        } text-[14px] font-figtree font-medium`}
      >
        {text}
      </span>
    </label>
  );
};

export default CheckBoxField;
