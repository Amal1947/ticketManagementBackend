import { Request, Response } from 'express';
import { AuthRequest } from '../middlewares/auth';
import Message from '../models/Message';

export const sendMessage = async (req: AuthRequest, res: Response) => {
  try {
    const { ticketId, content } = req.body;
    const sender = req.user._id;
    const message = await Message.create({ ticket: ticketId, sender, content });
    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ message: 'Failed to send message', error: err });
  }
};

export const getMessages = async (req: AuthRequest, res: Response) => {
  try {
    const { ticketId } = req.params;
    const messages = await Message.find({ ticket: ticketId }).populate('sender');
    // Format messages for frontend
    const formatted = messages.map(msg => {
      let senderId = '';
      let senderName = '';
      let senderRole = '';
      if (msg.sender && typeof msg.sender === 'object') {
        if ('_id' in msg.sender) senderId = (msg.sender as any)._id.toString();
        if ('name' in msg.sender) senderName = (msg.sender as any).name;
        if ('role' in msg.sender) senderRole = (msg.sender as any).role;
      } else if (typeof msg.sender === 'string') {
        senderId = msg.sender;
      }
      return {
        id: msg._id,
        ticketId: msg.ticket ? msg.ticket.toString() : '',
        senderId,
        senderName,
        senderRole,
        message: msg.content,
        timestamp: msg.createdAt,
      };
    });
    res.json({ messages: formatted });
  } catch (err) {
    res.status(500).json({ message: 'Failed to get messages', error: err });
  }
};
