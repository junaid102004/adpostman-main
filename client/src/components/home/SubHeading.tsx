import React from 'react'

const SubHeading = ({ text, backgroundColor, textColor, className }: {
    text: string, backgroundColor: string, textColor: string, className?:string
}) => {
    return (
        <div style={{ backgroundColor: `${backgroundColor}`, color: `${textColor}` }} className={`${className} text-[14px] lg:text-[15.52px] px-3 cmd:px-4 py-1 table rounded-md `}>
            {text}
        </div>
    )
}

export default SubHeading
