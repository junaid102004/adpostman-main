import socket from "@/utils/socket";  

const socketIo = (user: any ) => {
    // console.log("User status updated:", user);
  if (user?._id) {
    socket.emit("user-online", user._id);
    socket.on("update-user-status", (data) => {
        console.log("User status updated:", data);
    });

    return () => {
        socket.disconnect(); // Ensure disconnection on unmount
    };
}
};
export { socketIo };
