import { Router } from 'express';
import { createTicket, updateTicketStatus, assignTicket, getTickets } from '../controllers/TicketController';
import auth from '../middlewares/auth';

const router = Router();

router.post('/', auth, createTicket);
router.patch('/:id/status', auth, updateTicketStatus);
router.patch('/:id/assign', auth, assignTicket);
router.get('/', auth, getTickets);

export default router;
