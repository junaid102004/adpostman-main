import React from "react";

interface SelectFieldProps {
  name?: string;
  value?: string;
  placeholder?: string;
  options: Record<string, string> | Array<string>;
  onChange: (value: string) => void;
}

const SelectField = ({
  name,
  value,
  placeholder,
  options,
  onChange,
}: SelectFieldProps) => {
  return (
    <div className="relative z-20">
      <select
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="relative z-20 w-full appearance-none rounded-lg border border-stroke dark:border-dark-3 bg-transparent py-5 px-5 font-lexend font-normal text-[14px] md:text-[19px] text-sub-theme outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-gray-2"
      >
        <option value="" className="dark:bg-dark-2">
          {placeholder}
        </option>
        {options &&
          Object.entries(options).map(([key, val]) => (
            <option key={key} value={key} className="dark:bg-dark-2">
              {val}
            </option>
          ))}
      </select>
      <span className="absolute right-4 top-1/2 z-10 mt-[-2px] h-[10px] w-[10px] -translate-y-1/2 rotate-45 border-r-2 border-b-2 text-sub -theme border-body-color"></span>
    </div>
  );
};

export default SelectField;
