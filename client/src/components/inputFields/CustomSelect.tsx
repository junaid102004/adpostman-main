import React, { useState } from "react";

interface Option {
  label: string;
  value: string | number;
}

interface CustomSelectProps {
  options: Option[];
  value?: any;
  onlyPlaceholderShow?: boolean;
  placeholder?: string;
  defaultValue?: string | number;
  textClass?: string;
  parentClass?: string;
  name?: string;
  id?: string;
  arrowRight?: string;
  arrowColor?: string;
  arrowSizeWidth?: any;
  arrowSizeHeight?: any;
  rounded?: any;
  backgroundColor?: any;
  arrowAbsolute?: any;
  optionDisable?: any;
  onChange?: any;
  onClick?: (event: any) => void;
  [key: string]: any; // Allow any additional props
}

const CustomSelect: React.FC<CustomSelectProps> = ({
  options,
  value,
  onlyPlaceholderShow = false,
  placeholder = "Select an option",
  textClass,
  parentClass,
  defaultValue,
  name,
  id,
  onChange,
  onClick,
  arrowRight,
  arrowColor,
  arrowSizeWidth,
  arrowSizeHeight,
  rounded,
  backgroundColor,
  arrowAbsolute = true,
  optionDisable = false,
  ...rest
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<
    string | number | undefined
  >(value);
  const [searchText, setSearchText] = useState("");
  const toggleOptions = () => {
    setIsOpen(!isOpen);
    if (onClick) onClick(event);
  };

  const handleOptionClick = (option: Option) => {
    setSelectedOption(option?.value);
    setIsOpen(false);
    setSearchText("");
    if (onChange) onChange(option);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  };

  const filteredOptions = options?.filter((option) =>
    option?.label?.toLowerCase()?.includes(searchText.toLowerCase())
  );

  return (
    <div className={`relative block w-full h-full`} {...rest}>
      <div
        className={`${
          backgroundColor ? backgroundColor : "bg-white"
        } rounded-[${rounded}] cursor-pointer w-full h-full overflow-hidden ${
          arrowAbsolute ? "" : "flex items-center"
        } ${parentClass} ${isOpen ? "" : ""}`}
        onClick={toggleOptions}
      >
        <div
          className={`${
            arrowAbsolute ? "w-full h-full" : ""
          } flex items-center`}
        >
          <span
            className={`${textClass} text-wrap overflow-hidden text-ellipsis line-clamp-1`}
          >
            {!onlyPlaceholderShow ? (
              <>
                {selectedOption !== undefined && value != null && value != ""
                  ? options.find((opt) => opt.value === selectedOption)?.label
                  : placeholder}
              </>
            ) : (
              <>{placeholder}</>
            )}
          </span>
        </div>
        {!optionDisable && (
          <span
            className={`${
              arrowAbsolute
                ? `absolute top-[50%] translate-y-[-50%] transform ${
                    arrowRight ? arrowRight : "right-3"
                  }`
                : ""
            } ${isOpen ? "rotate-[180deg]" : "rotate-0"} transition-transform`}
          >
            <svg
              width={arrowSizeWidth ? arrowSizeWidth : "17"}
              height={arrowSizeHeight ? arrowSizeHeight : "9"}
              viewBox="0 0 17 9"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16.0489 1.89872C16.0495 2.06618 16.0121 2.23163 15.9395 2.38293C15.867 2.53423 15.761 2.66753 15.6295 2.77303L8.8284 8.18702C8.62558 8.35189 8.37117 8.44202 8.10862 8.44202C7.84606 8.44202 7.59165 8.35189 7.38883 8.18702L0.587709 2.58247C0.356226 2.39221 0.210654 2.11881 0.183019 1.82241C0.155384 1.52601 0.247949 1.2309 0.440351 1.00199C0.632753 0.773083 0.909232 0.629131 1.20896 0.601804C1.5087 0.574476 1.80713 0.666011 2.03861 0.856273L8.11428 5.86674L14.19 1.02441C14.3563 0.887341 14.5589 0.800272 14.7738 0.773505C14.9887 0.746738 15.2068 0.781393 15.4023 0.87337C15.5979 0.965348 15.7627 1.1108 15.8773 1.29251C15.9919 1.47422 16.0515 1.68459 16.0489 1.89872Z"
                fill={`${arrowColor ? arrowColor : "#3A4E5F"}`}
              />
            </svg>
          </span>
        )}
      </div>
      {isOpen && !optionDisable && (
        <div
          className="absolute top-[120%] bg-white border rounded-md mt-1 w-full shadow-lg z-10 overflow-hidden animate-dropdown"
          style={{ maxHeight: "300px" }}
        >
          <input
            type="text"
            placeholder="Search..."
            value={searchText}
            autoFocus
            onChange={handleSearchChange}
            onClick={(e) => e}
            className="w-full px-4 py-2 border-b outline-none"
          />
          <div className="max-h-60 overflow-y-auto">
            {filteredOptions.map((option, index) => (
              <div
                key={index}
                className={`px-4 py-2 cursor-pointer text-gray-600 ${
                  selectedOption === option.value
                    ? "bg-[#3a4e5f] text-white"
                    : "hover:bg-[#f2f4f8]"
                }`}
                onClick={() => handleOptionClick(option)}
              >
                {option.label}
              </div>
            ))}
            {filteredOptions.length === 0 && (
              <div className="px-4 py-2 text-gray-500">No results found</div>
            )}
          </div>
        </div>
      )}
      {(name || id) && (
        <select
          name={name}
          id={id}
          value={selectedOption}
          onChange={(e: any) => handleOptionClick(e.target.value)}
          className="sr-only"
        >
          <option value="">{placeholder}</option>
          {options.map((option, index) => (
            <option key={index} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </div>
  );
};

export default CustomSelect;
