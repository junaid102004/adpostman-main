import React from "react";

interface TagsListButtonProps {
  tags?: string[]; // Accept tags as an array of strings
}

const BlogsTagsListButton: React.FC<TagsListButtonProps> = ({ tags }) => {
  return (
    <div className="flex flex-wrap gap-x-2 gap-y-3  ">
      {tags?.map((label:any, index:number) => (
        <button
          key={index}
          className="bg-white hover:bg-[#FF8267] text-sm py-1 px-4 text-sub-theme hover:text-white rounded-md font-semibold"
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default BlogsTagsListButton;
