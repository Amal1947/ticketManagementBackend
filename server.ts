import app from './app';
import http from 'http';
import { Server } from 'socket.io';
import Message from './models/Message';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Socket.IO setup
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  socket.on('joinTicket', ({ ticketId }) => {
    socket.join(ticketId);
  });

  socket.on('chatMessage', async (msg) => {
    // Extract user info from token if available
    let senderId = '';
    let senderRole = '';
    let senderName = '';
    try {
      // Debug logs
      const token = socket.handshake.auth?.token;
      console.log('Raw token from handshake:', token);
      console.log('JWT_SECRET used for verifying:', process.env.JWT_SECRET);
      let decoded = null;
      if (token) {
        try {
          decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
          console.log('Decoded JWT payload:', decoded);
          if (typeof decoded === 'object' && decoded !== null) {
            senderId = (decoded as any).id || '';
            senderRole = (decoded as any).role || '';
            senderName = (decoded as any).name || '';
          }
        } catch (err) {
          console.log('JWT verification error:', err);
        }
      }
      console.log('Extracted senderId from JWT:', senderId);
      console.log('Is valid ObjectId:', mongoose.Types.ObjectId.isValid(senderId));
      // Validate senderId
      if (!senderId || !mongoose.Types.ObjectId.isValid(senderId)) {
        socket.emit('error', { message: 'Invalid senderId for chat message.' });
        return;
      }
      // Store message in DB
      const savedMsg = await Message.create({
        ticket: msg.ticketId,
        sender: new mongoose.Types.ObjectId(senderId),
        content: msg.message,
      });
      // Broadcast to room
      io.to(msg.ticketId).emit('chatMessage', {
        id: savedMsg._id,
        ticketId: msg.ticketId,
        senderId,
        senderName,
        senderRole,
        message: savedMsg.content,
        timestamp: savedMsg.createdAt,
      });
    } catch (error) {
      console.error('Error handling chatMessage:', error);
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
