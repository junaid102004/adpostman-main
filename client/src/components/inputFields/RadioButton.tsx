import React from "react";

const RadioButton = ({
  text = "Default",
  name = "default",
  id = "default",
  font = "normal",
  textColor = "",
  textSize = "",
  size="",
  square = false,
  value,
  onChange,
}: {
  text?: string;
  name?: string;
  font?: string;
  id?: string;
  value: string;
  textColor?: string;
  size?: string;
  textSize?: string;
  square?: boolean;
  onChange: (value: string) => void;
}) => {
  return (
    <div className="inline-flex items-center">
      <label className="relative flex items-center cursor-pointer" htmlFor={id}>
        <input
          name={name}
          type="radio"
          className={`peer ${size ? `min-w-[${size}px] min-h-[${size}px]` : "min-h-5 min-w-5" } cursor-pointer appearance-none ${
            square ? "rounded" : "rounded-full"
          } pr-3  border border-slate-300 checked:border-theme-orange transition-all`}
          id={id}
          checked={value === id.toString()}
          onChange={() => onChange(id)}
        />
        <span className="absolute bg-theme-orange w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></span>
      </label>
      <label
        className={`ml-4 ${
          textColor ? textColor : "text-slate-600"
        } cursor-pointer  ${textSize ? textSize : "text-[14px]"}  ${
          font ? font : "font-medium"
        } whitespace-nowrap`}
        htmlFor={id}
      >
        {text}
      </label>
    </div>
  );
};

export default RadioButton;
