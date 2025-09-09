import { Router } from 'express';
import { assignTicket, manageAgents } from '../controllers/AdminController';
import auth from '../middlewares/auth';

const router = Router();

router.patch('/tickets/:id/assign', auth, assignTicket);
router.get('/agents', auth, manageAgents);

export default router;
