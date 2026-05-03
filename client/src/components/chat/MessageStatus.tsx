import type React from "react"
import { BsCheck, BsCheckAll } from "react-icons/bs"

interface MessageStatusProps {
  status: "sent" | "delivered" | "read"
  className?: string
}

const MessageStatus: React.FC<MessageStatusProps> = ({ status, className = "" }) => {
  if (status === "sent") {
    return <BsCheck className={`${className} text-current`} />
  }

  return <BsCheckAll className={`${className} ${status === "read" ? "text-[#4B96F8]" : "text-current"}`} />
}

export default MessageStatus

