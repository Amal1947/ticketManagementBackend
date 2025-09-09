import { Request, Response } from 'express';
import { AuthRequest } from '../middlewares/auth';
import SupportTicket from '../models/SupportTicket';
import Agent from '../models/Agent';

export const assignTicket = async (req: AuthRequest, res: Response) => {
  try {
    const { agentId } = req.body;
    const ticket = await SupportTicket.findByIdAndUpdate(req.params.id, { agent: agentId, status: 'assigned' }, { new: true });
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ message: 'Failed to assign ticket', error: err });
  }
};

export const manageAgents = async (req: AuthRequest, res: Response) => {
  try {
    const agents = await Agent.find().populate('user');
    res.json(agents);
  } catch (err) {
    res.status(500).json({ message: 'Failed to get agents', error: err });
  }
};
