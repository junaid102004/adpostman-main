"use client";
import { useState, useEffect } from "react";
import { useAppSelector } from "@/lib/hooks";
import UserList from "./UserList";
import ChatWindow from "./ChatWindow";
import socket from "@/utils/socket";
import AxiosHelper from "@/helper/AxiosHelper";
import { IoSearchOutline } from "react-icons/io5";
import { BsThreeDotsVertical } from "react-icons/bs";
import { NotificationType } from "./types";
import { RootState } from "@/lib/store";

interface User {
  _id: string;
  name: string;
  profile: string;
  online: boolean;
  lastMessage?: string;
  lastMessageTime?: string;
  unreadMessages: number;
  designation?: string;
  lastSeen?: string;
}

interface Message {
  _id: string;
  sender: string;
  receiver: string;
  message: string;
  createdAt: string;
  status: "sent" | "delivered" | "read";
}

export default function Page() {
  const { user } = useAppSelector((store) => (store as any)?.user);
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeTab, setActiveTab] = useState<"chats" | "contacts">("chats");
  const [notifications, setNotifications] = useState<NotificationType[]>([]);

  useEffect(() => {
    fetchUserList();

    if (user?._id) {
      socket.auth = { userId: user._id };
      socket.connect();
      socket.emit("user_connected", user._id);

      // Listen for new messages
      socket.on("receive_message", handleNewMessage);
      socket.on("message_status_update", handleMessageStatusUpdate);
      socket.on("user_status_update", handleUserStatusUpdate);
    }

    socket.on("update_users", (updatedUsers: User[]) => {
      setUsers(updatedUsers);
      setFilteredUsers(
        updatedUsers?.filter((sortedUser) => sortedUser?._id !== user?._id)
      );
    });

    return () => {
      socket.off("receive_message");
      socket.off("message_status_update");
      socket.off("user_status_update");
      socket.disconnect();
    };
  }, [user]);

  const handleNewMessage = (msg: Message) => {
    // Update messages if chat is open
    if (selectedUser?._id === msg.sender) {
      setMessages((prev) => [...prev, msg]);
      socket.emit("mark_read", { sender: msg.sender, receiver: user._id });
    } else {
      // Add notification
      const notification: NotificationType = {
        id: Date.now().toString(),
        userId: msg.sender,
        type: "message",
        content: msg.message,
        timestamp: new Date().toISOString(),
        read: false,
      };
      setNotifications((prev) => [...prev, notification]);
    }

    // Update user list
    setUsers((prev) => {
      const newUsers = [...prev];
      const userIndex = newUsers.findIndex((u) => u._id === msg.sender);
      if (userIndex > -1) {
        newUsers[userIndex] = {
          ...newUsers[userIndex],
          lastMessage: msg.message,
          lastMessageTime: msg.createdAt,
          unreadMessages:
            selectedUser?._id === msg.sender
              ? 0
              : (newUsers[userIndex].unreadMessages || 0) + 1,
        };
        // Sort users by latest message
        return newUsers.sort((a, b) => {
          if (!a.lastMessageTime || !b.lastMessageTime) return 0;
          return (
            new Date(b.lastMessageTime).getTime() -
            new Date(a.lastMessageTime).getTime()
          );
        });
      }
      return newUsers;
    });
  };

  const handleMessageStatusUpdate = ({
    messageId,
    status,
  }: {
    messageId: string;
    status: "delivered" | "read";
  }) => {
    setMessages((prev) =>
      prev.map((msg) => (msg._id === messageId ? { ...msg, status } : msg))
    );
  };

  const handleUserStatusUpdate = ({
    userId,
    online,
    lastSeen,
  }: {
    userId: string;
    online: boolean;
    lastSeen?: string;
  }) => {
    setUsers((prev) =>
      prev.map((user) =>
        user._id === userId ? { ...user, online, lastSeen } : user
      )
    );
  };

  const fetchUserList = async () => {
    try {
      const { data } = await AxiosHelper.getData("user-list-unreadmessge");
      if (data?.data) {
        const sortedUsers = data.data.sort((a: User, b: User) => {
          if (!a.lastMessageTime || !b.lastMessageTime) return 0;
          return (
            new Date(b.lastMessageTime).getTime() -
            new Date(a.lastMessageTime).getTime()
          );
        });
        const usersWithExcludeOwnId = sortedUsers.filter(
          (sortedUser: any) => sortedUser._id !== user._id
        );
        setUsers(sortedUsers);
        setFilteredUsers(usersWithExcludeOwnId);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const loadChat = async (receiver: User) => {
    try {
      const { data } = await AxiosHelper.getData(
        `messages/${user._id}/${receiver._id}`
      );
      setMessages(data.data);
      setSelectedUser(receiver);

      // Mark messages as read
      socket.emit("mark_read", { sender: receiver._id, receiver: user._id });

      // Clear notifications for this user
      setNotifications((prev) =>
        prev.filter((notif) => notif.userId !== receiver._id)
      );

      // Reset unread count
      setUsers((prev) =>
        prev.map((u) =>
          u._id === receiver._id ? { ...u, unreadMessages: 0 } : u
        )
      );
    } catch (error) {
      console.error("Error loading chat:", error);
    }
  };

  const handleSearch = (query: string) => {
    const filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(query.toLowerCase()) ||
        user.lastMessage?.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredUsers(filtered);
  };

  return (
    <div className="h-screen bg-white text-theme mt-10 shadow-allsideThick rounded">
      <div className="flex h-full">
        {/* Left Sidebar */}
        <div className="w-[320px] border-r border-[#E5E5E5] flex flex-col">
          {/* User Profile & Search */}
          <div className="p-4 flex items-center gap-3 border-b border-[#E5E5E5]">
            <img
              src={user?.profile || "/placeholder.svg"}
              alt={user?.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-9 pr-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none"
                onChange={(e) => handleSearch(e.target.value)}
              />
              <IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <BsThreeDotsVertical className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-[#E5E5E5]">
            <button
              className={`flex-1 py-3 text-sm font-medium ${
                activeTab === "chats"
                  ? "text-[#4B96F8] border-b-2 border-[#4B96F8]"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveTab("chats")}
            >
              Chats
            </button>
            <button
              className={`flex-1 py-3 text-sm font-medium ${
                activeTab === "contacts"
                  ? "text-[#4B96F8] border-b-2 border-[#4B96F8]"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveTab("contacts")}
            >
              Contacts
            </button>
          </div>

          {/* User List */}
          <UserList
            users={filteredUsers}
            onSelectUser={loadChat}
            selectedUserId={selectedUser?._id || null}
            activeTab={activeTab}
            notifications={notifications}
          />
        </div>

        {/* Chat Area */}
        <div className="flex-1">
          {selectedUser ? (
            <ChatWindow
              user={user}
              selectedUser={selectedUser}
              messages={messages}
              setMessages={setMessages}
              socket={socket}
            />
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500">
              Select a user to start chatting
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
