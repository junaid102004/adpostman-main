"use client"
import type React from "react"

interface ChatSearchProps {
  onSearch: (query: string) => void
}

const ChatSearch: React.FC<ChatSearchProps> = ({ onSearch }) => {
  return (
    <div className="px-4 py-3 border-b border-gray-200">
      <div className="relative">
        <input
          type="text"
          className="w-full pl-4 pr-4 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Search chats"
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
    </div>
  )
}

export default ChatSearch

