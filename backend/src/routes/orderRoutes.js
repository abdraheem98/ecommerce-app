import { Router } from 'express';
import { checkout, getOrder, listOrders } from '../controllers/orderController.js';
import { authenticate } from '../middleware/auth.js';
const router = Router();
router.use(authenticate);
router.post('/checkout', checkout);
router.get('/', listOrders);
router.get('/:id', getOrder);
export default router;
