import { Router } from 'express';
import { sendMessage, getMessages } from '../controllers/ChatController';
import auth from '../middlewares/auth';

const router = Router();

router.post('/send', auth, sendMessage);
router.get('/:ticketId', auth, getMessages);

export default router;
