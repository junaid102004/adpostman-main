import React from "react";

interface TagsListButtonProps {
  tags?: string[]; // Accept tags as an array of strings
}

const BusinessTags: React.FC<TagsListButtonProps> = ({ tags }) => {
  return (
    <div className="flex  flex-wrap gap-x-3 gap-y-3 justify-around">
      {tags?.map((label:any, index:number) => (
        <button
          key={index}
          className=" bg-[#F2F4F8]   text-sm py-2 px-4 text-sub-theme  rounded-md font-semibold"
        >
          {label.name}
        </button>
      ))}
    </div>
  );
};

export default BusinessTags;
