import { Request, Response } from 'express';
import { AuthRequest } from '../middlewares/auth';
import Agent from '../models/Agent';
import SupportTicket from '../models/SupportTicket';

export const setAvailability = async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.body;
    const agent = await Agent.findOneAndUpdate({ user: req.user._id }, { status }, { new: true });
    res.json(agent);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update status', error: err });
  }
};

export const getDashboard = async (req: AuthRequest, res: Response) => {
  try {
    const agent = await Agent.findOne({ user: req.user._id }).populate('user');
    res.json(agent);
  } catch (err) {
    res.status(500).json({ message: 'Failed to get dashboard', error: err });
  }
};

export const getAllTickets = async (req: AuthRequest, res: Response) => {
  try {
    // Only allow agents to fetch all tickets
    if (req.user.role !== 'agent') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const tickets = await SupportTicket.find().populate('customer').populate('agent');
    res.json({ tickets });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch tickets', error: err });
  }
};

export const resolveTicket = async (req: AuthRequest, res: Response) => {
  try {
    const { ticketId } = req.body;
    // Only allow agent to resolve
    if (req.user.role !== 'agent') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const ticket = await SupportTicket.findByIdAndUpdate(ticketId, { status: 2 }, { new: true });
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
    res.json({ ticket });
  } catch (err) {
    res.status(500).json({ message: 'Failed to resolve ticket', error: err });
  }
};
