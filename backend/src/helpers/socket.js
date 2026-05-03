const { Server } = require("socket.io");
const User = require("../models/User");
const Chat = require("../models/Chat");
const Notification = require("../models/Notification");
const { getUserWithUnreadmsg } = require("../helpers/helper")

module.exports = (server) => {
    const io = new Server(server, {
        cors: {
            origin: "*", // Allow all origins (or specify frontend URL)
            methods: ["GET", "POST"]
        }
    });


    io.on('connection', (socket) => {
        socket.on('user_connected', async (userId) => {
            socket.join(userId);
            await User.findOneAndUpdate({ _id: userId }, { online: true })
            io.emit('update_users', await getUserWithUnreadmsg());
        });

        // Send Message
        socket.on('send_message', async ({ sender, receiver, message }) => {

            const senderUser = await User.findById(sender);
            const senderName = senderUser ? senderUser.name : "Unknown";

            const receiverUser = await User.findById(receiver);
            const receiverName = receiverUser ? receiverUser.name : "Unknown";

            const newMessage = new Chat({ sender, receiver, message, status: 'sent' });
            await newMessage.save();

            io.to(receiver).emit('receive_message', {
                ...newMessage.toObject(),
                senderName
            });

            const newNotification = new Notification({
                receiverId: receiver,
                receiverName: receiverName,
                receiverType: "User",
                senderId: sender,
                senderName: senderName,
                title: `New message from ${senderName}`,
                message: message,
                type: "chat"
            });
            await newNotification.save();

            io.to(receiver).emit('new_notification', newNotification);
            io.emit('update_users', await getUserWithUnreadmsg());
        });

        // Message Read Status
        socket.on('mark_read', async ({ sender, receiver }) => {
            await Chat.updateMany(
                { sender, receiver, status: 'sent' },
                { $set: { status: 'read' } }
            );
            io.to(sender).emit('message_read', { sender }); // Notify sender
            io.emit('update_users', await getUserWithUnreadmsg())
        });

        socket.on('typing', ({ sender, receiver }) => {
            io.to(receiver).emit('user_typing', { sender });
        });

        socket.on('send_notification', async ({ receiverId, receiverType = 'Admin', senderId, message, type = "default" }) => {
            const newNotification = new Notification({ receiverId, receiverType, senderId, message, type });
            await newNotification.save();
            io.to(receiverId).emit('new_notification', newNotification);
        });

        // User disconnects
        socket.on('disconnect', async () => {
            const userId = Object.keys(socket.rooms).find(id => id !== socket.id);

            if (userId) {
                await User.findOneAndUpdate({ _id: userId }, { online: false });
            }

            io.emit('update_users', await getUserWithUnreadmsg());
            // console.log("User Disconnected:", socket.id);
        });
    });
    return io;
};


