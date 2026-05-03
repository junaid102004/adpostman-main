import { useEffect, useState } from "react";
import CustomSelect from "./CustomSelect";

interface InputSelectFieldProps {
  placeholder: string;
  options: string[];
  value?: string;
  linkValue?: string;
  onPlatformChange?: (value: string) => void;
  onLinkChange?: (value: string) => void;
}

const InputSelectField: React.FC<InputSelectFieldProps> = ({
  placeholder,
  options,
  value,
  linkValue,
  onPlatformChange,
  onLinkChange,
}: InputSelectFieldProps) => {
  // Set default value to first option if no value is provided and options exist
  const [selectedOption, setSelectedOption] = useState<string>(value || (options.length > 0 ? options[0] : ""));
  const [inputValue, setInputValue] = useState<string>(linkValue || "");


  useEffect(() => {
    // If no value is provided and options exist, trigger onPlatformChange with first option
    if (!value && options.length > 0 && onPlatformChange) {
      onPlatformChange(options[0]);
    }
  }, []); // Run only once on mount

  useEffect(() => {
    if (value) setSelectedOption(value);
    if (linkValue) setInputValue(linkValue);
  }, [value, linkValue]);

  const handleSelectChange = (option: { label: string; value: string }) => {
    setSelectedOption(option.value);
    if (onPlatformChange) onPlatformChange(option.value);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newLinkValue = e.target.value;
    setInputValue(newLinkValue);
    if (onLinkChange) onLinkChange(newLinkValue);
  };

  // Transform string options to the format expected by CustomSelect
  const transformedOptions = options.map(opt => ({
    label: opt,
    value: opt
  }));

  return (
    <div className="flex flex-col justify-start">
      <div className="flex flex-wrap items-center gap-2 border border-gray-300 rounded-md mt-4">
        <div className="relative z-20 w-[20%]">
          <CustomSelect
            options={transformedOptions}
            value={value || selectedOption}
            onChange={handleSelectChange}
            placeholder={value || placeholder}
            parentClass="w-full text-sub-theme appearance-none bg-transparent py-[18px] px-[30px] outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-gray-2"
            textClass="text-dark-6"
            arrowRight="right-4"
            arrowColor="#64748b"
            arrowSizeWidth="10"
            arrowSizeHeight="10"
            backgroundColor="transparent"
          />
        </div>
        <input
          type="text"
          placeholder={`https://${value}.com/`}
          value={inputValue}
          onChange={handleInputChange}
          className="flex-grow bg-transparent text-sub-theme outline-none text-sm border-l-2 ps-4"
        />
      </div>
    </div>
  );
};

export default InputSelectField;