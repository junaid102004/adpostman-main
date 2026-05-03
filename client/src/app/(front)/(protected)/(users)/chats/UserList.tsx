"use client";
import type React from "react";
import MessageStatus from "@/components/chat/MessageStatus";
import { formatMessageTime } from "@/utils/time-format";
import { NotificationType, User } from "./types";
import dummyUser from "@/user.svg";
import { useState } from "react";

interface UserListProps {
  users: User[];
  onSelectUser: (user: User) => void;
  selectedUserId: string | null;
  activeTab: "chats" | "contacts";
  notifications: NotificationType[];
}

const UserList: React.FC<UserListProps> = ({
  users,
  onSelectUser,
  selectedUserId,
  activeTab,
  notifications,
}) => {
  return (
    <div className="flex-1 overflow-y-auto">
      {users.map((user) => {
        const [imgSrc, setImgSrc] = useState<any>(user?.profile);
        const userNotifications = notifications.filter(
          (n) => n.userId === user._id
        );
        const isTyping = userNotifications.some((n) => n.type === "typing");
        return (
          <div
            key={user._id}
            onClick={() => onSelectUser(user)}
            className={`flex items-center gap-3 p-4 cursor-pointer hover:bg-gray-50 transition-colors border-b border-[#E5E5E5]
              ${selectedUserId === user._id ? "bg-[#EBF5FF]" : ""}`}
          >
            <div className="relative">
              <img
                src={imgSrc?.src || imgSrc || dummyUser}
                onError={() => setImgSrc(dummyUser)}
                alt={user.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <span
                className={`absolute bottom-0 right-0 w-3 h-3 border-2 border-white rounded-full
                  ${user.online ? "bg-green-500" : "bg-gray-300"}`}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <h3 className="font-medium text-[#1A1A1A] truncate">
                  {user.name}
                </h3>
                {activeTab === "chats" && user.lastMessageTime && (
                  <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                    {formatMessageTime(user.lastMessageTime)}
                  </span>
                )}
              </div>
              {activeTab === "chats" ? (
                <div className="flex justify-between items-center mt-1">
                  <p className="text-sm text-gray-500 truncate flex items-center gap-1">
                    {isTyping ? (
                      <span className="text-[#4B96F8]">Typing...</span>
                    ) : (
                      <>
                        {user.lastMessage && (
                          <MessageStatus
                            status={
                              userNotifications.some((n) => n.type === "read")
                                ? "read"
                                : "delivered"
                            }
                            className="w-4 h-4"
                          />
                        )}
                        {user.lastMessage || "No messages yet"}
                      </>
                    )}
                  </p>
                  {user.unreadMessages > 0 && (
                    <span className="ml-2 px-2 py-0.5 bg-[#4B96F8] text-white text-xs rounded-full min-w-[20px] text-center">
                      {user.unreadMessages}
                    </span>
                  )}
                </div>
              ) : (
                <p className="text-sm text-gray-500">
                  {user.designation || "User"}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default UserList;
