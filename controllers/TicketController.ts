import { Request, Response } from 'express';
import { AuthRequest } from '../middlewares/auth';
import SupportTicket from '../models/SupportTicket';

export const createTicket = async (req: AuthRequest, res: Response) => {
  try {
    const { subject, message } = req.body;
    const customer = req.user._id;
    const ticket = await SupportTicket.create({ subject, message, customer });
    res.status(201).json(ticket);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create ticket', error: err });
  }
};

export const updateTicketStatus = async (req: Request, res: Response) => {
  try {
    const { status } = req.body;
    const ticket = await SupportTicket.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update ticket', error: err });
  }
};

export const assignTicket = async (req: Request, res: Response) => {
  try {
    const { agentId } = req.body;
    const ticket = await SupportTicket.findByIdAndUpdate(req.params.id, { agent: agentId, status: 'assigned' }, { new: true });
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ message: 'Failed to assign ticket', error: err });
  }
};

export const getTickets = async (req: AuthRequest, res: Response) => {
  try {
    // If admin or agent and ?all=true, return all tickets
    if ((req.user.role === 'admin' || req.user.role === 'agent') && req.query.all === 'true') {
      const tickets = await SupportTicket.find().populate('customer').populate('agent');
      return res.json(tickets);
    }
    // Otherwise, return user-specific tickets
    const userId = req.user._id;
    const tickets = await SupportTicket.find({ customer: userId });
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch tickets', error: err });
  }
};
