import express from 'express';
import userController from '../controllers/user.controller.js';
import { validate } from '../middlewares/validation.middleware.js';
import {
  createUserSchema,
  updateUserSchema,
  userIdSchema,
} from '../validations/user.validation.js';

const router = express.Router();

// STATS - Get user statistics (must be before /:id route to avoid conflict)
router.get('/stats/summary', (req, res) => userController.getUserStats(req, res));

// CREATE - Add a new user
router.post('/', validate(createUserSchema, 'body'), (req, res) =>
  userController.createUser(req, res)
);

// READ - Get all users
router.get('/', (req, res) => userController.getAllUsers(req, res));

// READ - Get a single user by ID
router.get('/:id', validate(userIdSchema, 'params'), (req, res) =>
  userController.getUserById(req, res)
);

// UPDATE - Update a user by ID
router.put(
  '/:id',
  validate(userIdSchema, 'params'),
  validate(updateUserSchema, 'body'),
  (req, res) => userController.updateUser(req, res)
);

// DELETE - Delete a user by ID
router.delete('/:id', validate(userIdSchema, 'params'), (req, res) =>
  userController.deleteUser(req, res)
);

export default router;
