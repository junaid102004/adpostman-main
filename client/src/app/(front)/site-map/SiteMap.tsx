'use client'

import React from 'react'

interface TreeNodeProps {
  title: string
  isFirst?: boolean
  isSecondRow?: boolean
  children?: TreeNodeProps[]
}

const siteMapData = {
  topRow: [
    { title: "Home", isFirst: true },
    { title: "About us" },
    { title: "Contact us" },
    { title: "Privacy Policy" },
    { title: "Terms of Services" },
    { title: "Login" }
  ],
  secondRow: [
    {
      title: "Ads",
      children: Array(4).fill({ title: "Home" })
    },
    {
      title: "Categories",
      children: Array(6).fill({ title: "Home" })
    },
    {
      title: "Locations",
      children: Array(9).fill({ title: "Home" })
    },
    {
      title: "Blog",
      children: Array(4).fill({ title: "Home" })
    },
    {
      title: "Business",
      children: Array(5).fill({ title: "Home" })
    }
  ]
}

const Button: React.FC<{ title: string; isFirst?: boolean; isSecondRow?: boolean }> = ({
  title,
  isFirst,
  isSecondRow
}) => (
  <button
    className={`
      px-6 py-2 rounded-md text-white text-sm font-medium min-w-[120px]
      ${isFirst ? "bg-[#FF7F6F]" : "bg-[#8B5CF6]"}
      ${isFirst ? "hover:bg-[#FF6B5B]" : "hover:bg-[#7C3AED]"}
      transition-colors duration-200
    `}
  >
    {title}
  </button>
)

const VerticalLine = () => (
  <div className="w-px h-4 bg-gray-300" />
)

const HorizontalLine = () => (
  <div className="w-4 h-px bg-gray-300" />
)

const TopRow = () => (
  <div className="flex items-center">
    {siteMapData.topRow.map((item, index) => (
      <React.Fragment key={index}>
        <Button title={item.title} isFirst={item.isFirst} />
        {index < siteMapData.topRow.length - 1 && <HorizontalLine />}
      </React.Fragment>
    ))}
  </div>
)

const SecondRow = () => (
  <div className="flex items-start gap-4">
    {siteMapData.secondRow.map((item, index) => (
      <div key={index} className="flex flex-col items-center">
        <Button title={item.title} isSecondRow />
        {item.children && (
          <>
            <VerticalLine />
            <div className="flex flex-col gap-4">
              {item.children.map((child, childIndex) => (
                <Button key={childIndex} title={child.title} />
              ))}
            </div>
          </>
        )}
        {index < siteMapData.secondRow.length - 1 && (
          <div className="absolute w-4 h-px bg-gray-300 translate-x-[calc(100%+8px)] translate-y-[22px]" />
        )}
      </div>
    ))}
  </div>
)

const LShapedConnector = () => (
  <div className="relative h-8 w-8">
    <div className="absolute left-[60px] h-full w-px bg-gray-300" />
    <div className="absolute bottom-0 left-[60px] w-8 h-px bg-gray-300" />
  </div>
)

export default function SiteMap() {
  return (
    <div className="w-full max-w-7xl mx-auto overflow-x-auto">
      
      <div className="flex flex-col items-center gap-8">
        <div className="relative ml-[60px]">
          <TopRow />
          <LShapedConnector />
          <div className="ml-8">
            <SecondRow />
          </div>
        </div>
      </div>
    </div>
  )
}

