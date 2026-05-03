"use client"
import type React from "react"
import { useEffect, useState, useRef } from "react"
import type { Socket } from "socket.io-client"
import {
  BsEmojiSmile,
  BsPaperclip,
  BsMic,
  BsThreeDotsVertical,
  BsTelephone,
  BsCameraVideo,
  BsSearch,
} from "react-icons/bs"
import { IoSend } from "react-icons/io5"
import type { User, Message } from "./types"
import MessageStatus from "@/components/chat/MessageStatus"
import TypingIndicator from "@/components/chat/TypingIndicator"
import { formatMessageTime } from "@/utils/time-format"
import dummyUser from "@/user.svg";

interface ChatWindowProps {
  user: User
  selectedUser: User
  messages: Message[]
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>
  socket: Socket
}

const ChatWindow: React.FC<ChatWindowProps> = ({ user, selectedUser, messages, setMessages, socket }) => {
  const [message, setMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const chatContainerRef = useRef<HTMLDivElement>(null)
  const [showScrollButton, setShowScrollButton] = useState(false)
  const typingTimeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    const chatContainer = chatContainerRef.current
    if (chatContainer) {
      const handleScroll = () => {
        const { scrollTop, scrollHeight, clientHeight } = chatContainer
        setShowScrollButton(scrollHeight - scrollTop - clientHeight > 100)
      }

      chatContainer.addEventListener("scroll", handleScroll)
      return () => chatContainer.removeEventListener("scroll", handleScroll)
    }
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages]) 

  useEffect(() => {
    const receiveMessageHandler = (msg: Message) => {
      if (msg.receiver === user._id && msg.sender === selectedUser._id) {
        setMessages((prev) => [...prev, msg])
        socket.emit("mark_read", { sender: msg.sender, receiver: user._id })
      }
    }

    socket.on("receive_message", receiveMessageHandler)
    socket.on("message_read", ({ sender }) => {
      setMessages((prevMessages) =>
        prevMessages.map((msg) => (msg.sender === sender ? { ...msg, status: "read" } : msg)),
      )
    })

    socket.on("user_typing", ({ sender }) => {
      if (sender === selectedUser._id) {
        setIsTyping(true)
        if (typingTimeoutRef.current) {
          clearTimeout(typingTimeoutRef.current)
        }
        typingTimeoutRef.current = setTimeout(() => setIsTyping(false), 2000)
      }
    })

    return () => {
      socket.off("receive_message", receiveMessageHandler)
      socket.off("message_read")
      socket.off("user_typing")
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current)
      }
    }
  }, [selectedUser._id, setMessages, socket, user._id])

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };

  const handleScrollToBottom = () => {
    scrollToBottom()
  }

  const sendMessage = () => {
    if (!message.trim()) return

    const newMessage: Message = {
      _id: Date.now().toString(),
      sender: user._id,
      receiver: selectedUser._id,
      message: message.trim(),
      createdAt: new Date().toISOString(),
      status: "sent",
      senderProfile: user.profile,
      receiverProfile: selectedUser.profile,
    }

    socket.emit("send_message", newMessage)
    setMessages((prev) => [...prev, newMessage])
    setMessage("")
  }

  const handleTyping = () => {
    socket.emit("typing", { sender: user._id, receiver: selectedUser._id })
  }

  // console.log("selectedUser", selectedUser)
  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="px-6 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={selectedUser.profile || dummyUser?.src}
            alt={selectedUser.name}
            onError={(e) => (e.currentTarget.src = dummyUser?.src)}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-medium text-theme">{selectedUser.name}</h3>
            <p className="text-sm text-gray-500">
              {/* {selectedUser.online ? "Online" : formatMessageTime(selectedUser.lastSeen || "")} */}
              {/* {selectedUser.online ? "Online" : "Offline"} */}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <BsTelephone className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <BsCameraVideo className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <BsSearch className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <BsThreeDotsVertical className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto  p-6" ref={chatContainerRef}>
        <div className="space-y-4">
          {messages.map((msg) => {
            const isSent = msg.sender === user._id
            return (
              <div key={msg._id} className={`flex items-end gap-2 ${isSent ? "justify-end" : "justify-start"}`}>
                {!isSent && (
                  <img
                    src={msg.senderProfile || selectedUser.profile || dummyUser?.src}
            onError={(e) => (e.currentTarget.src = dummyUser?.src)}
                    alt=""
                    className="w-8 h-8 rounded-full object-cover"
                  />
                )}
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                    isSent ? "bg-[#4B96F8] text-white rounded-br-none" : "bg-gray-100 text-theme rounded-bl-none"
                  }`}
                >
                  <p className="text-[14px] leading-relaxed">{msg.message}</p>
                  <div className={`text-xs mt-1 flex items-center gap-1 ${isSent ? "text-blue-100" : "text-gray-500"}`}>
                    {formatMessageTime(msg.createdAt)}
                    {isSent && <MessageStatus status={msg.status} className="w-4 h-4" />}
                  </div>
                </div>
                {isSent && (
                  <img
                    src={msg.senderProfile || user.profile || dummyUser?.src}
                    onError={(e) => (e.currentTarget.src = dummyUser?.src)}
                    alt=""
                    className="w-8 h-8 rounded-full object-cover"
                  />
                )}
              </div>
            )
          })}
          {isTyping && (
            <div className="flex items-end gap-2">
              <img
                src={selectedUser.profile || dummyUser?.src}
                alt=""
                onError={(e) => (e.currentTarget.src = dummyUser?.src)}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="bg-gray-100 rounded-2xl px-4 py-2 rounded-bl-none">
                <TypingIndicator />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {showScrollButton && (
        <button
          onClick={handleScrollToBottom}
          className="absolute bottom-20 right-8 p-2 bg-white shadow-lg rounded-full hover:bg-gray-50"
        >
          <IoSend className="w-5 h-5 text-[#4B96F8] rotate-90" />
        </button>
      )}

      {/* Input Area */}
      <div className="px-6 py-4 border-t border-[#E5E5E5]">
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <BsPaperclip className="w-5 h-5 text-gray-500" />
          </button>
          <div className="flex-1 relative">
            <input
              type="text"
              className="w-full pl-4 pr-12 py-3 bg-gray-100 rounded-full text-[13px] focus:outline-none"
              placeholder="Type your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") sendMessage()
                handleTyping()
              }}
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 hover:bg-gray-200 rounded-full">
              <BsEmojiSmile className="w-5 h-5 text-gray-500" />
            </button>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <BsMic className="w-5 h-5 text-gray-500" />
          </button>
          <button
            className={`p-3 rounded-full transition-colors ${
              message.trim() ? "bg-[#4B96F8] hover:bg-[#4B96F8]/90 text-white" : "bg-gray-100 text-gray-400"
            }`}
            onClick={sendMessage}
            disabled={!message.trim()}
          >
            <IoSend className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatWindow

