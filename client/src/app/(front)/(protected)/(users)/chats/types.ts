export interface User {
    _id: string
    name: string
    profile: string
    online: boolean
    lastMessage?: string
    lastMessageTime?: string
    unreadMessages: number
    designation?: string
    lastSeen?: string
  }
  
  export interface Message {
    _id: string
    sender: string
    receiver: string
    message: string
    createdAt: string
    status: "sent" | "delivered" | "read"
    senderProfile?: string
    receiverProfile?: string
  }
  
  export interface NotificationType {
    id: string
    userId: string
    type: "message" | "read" | "typing"
    content: string
    timestamp: string
    read: boolean
  }
  
  