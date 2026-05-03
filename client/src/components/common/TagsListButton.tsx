import React from "react";

interface TagsListButtonProps {
  tags?: string[]; // Accept tags as an array of strings
}

const TagsListButton: React.FC<TagsListButtonProps> = ({ tags }) => {
  return (
    <div className="flex  flex-wrap gap-x-3 gap-y-3 justify-around">
      {tags?.map((label:any, index:number) => (
        <button
          key={index}
          className="bg-[#FFFFFF]  text-sm py-1 px-4 text-sub-theme mb-2 rounded-md font-semibold"
        >
          {label.name}
        </button>
      ))}
    </div>
  );
};

export default TagsListButton;
