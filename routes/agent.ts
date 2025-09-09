import { Router } from 'express';
import { setAvailability, getDashboard, getAllTickets, resolveTicket } from '../controllers/AgentController';
import auth from '../middlewares/auth';

const router = Router();

router.patch('/availability', auth, setAvailability);
router.get('/dashboard', auth, getDashboard);
router.get('/tickets', auth, getAllTickets);
router.post('/resolve', auth, resolveTicket);

export default router;
