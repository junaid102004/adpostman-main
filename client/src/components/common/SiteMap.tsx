import React from "react";
import { Tree, TreeNode } from "react-organizational-chart";

interface SitemapItemProps {
  item: MenuItem;
  level: number;
}

// Define the MenuItem type
interface MenuItem {
  label: string;
  children?: MenuItem[];
}

interface SitemapProps {
  items: MenuItem[];
}

const SiteMap: React.FC <SitemapProps> = ({ items }) => {
  return (
    <div className="flex justify-center mt-10">
      <Tree
        lineWidth={"3px"}
        lineColor={"#888"}
        lineBorderRadius={"8px"}
        label={<div className="text-xl font-bold mb-4">Sitemap</div>}
      >
        {items.map((item, index) => (
          <SitemapItem key={index} item={item} level={0} />
        ))}
      </Tree>
    </div>
  );
};

const SitemapItem: React.FC<SitemapItemProps> = ({ item, level }) => {
  return (
    <TreeNode
      label={
        <div className={`node-container ${level === 0 ? "top-level-node" : ""}`}>
          <span className="node-text">{item.label}</span>
        </div>
      }
    >
      {item.children &&
        item.children.map((child, index) => (
          <SitemapItem key={index} item={child} level={level + 1} />
        ))}
    </TreeNode>
  );
};

export default SiteMap;
