import express from 'express';
import userRoutes from './users.route.js';
const router = express.Router();

// Define your user-related routes here
// router.get('/', (req, res) => {
//   res.json({
//     message: 'Welcome to the API. Use /api/user for user-related operations.',
//   });
// });
router.use('/users', userRoutes);

export default router;