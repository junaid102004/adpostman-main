import { io } from "socket.io-client";

const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL, {
    transports: ["websocket"], // Use WebSocket for better real-time performance
    withCredentials: true
});

export default socket;
