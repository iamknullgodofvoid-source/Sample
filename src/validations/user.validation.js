import { z } from 'zod';

// Schema for creating a new user
export const createUserSchema = z.object({
  name: z.string()
    .min(1, 'Name is required')
    .trim(),
  email: z.string()
    .email('Please provide a valid email')
    .min(1, 'Email is required'),
  age: z.number()
    .int('Age must be an integer')
    .min(0, 'Age cannot be negative')
    .max(150, 'Age cannot be more than 150')
    .optional(),
  phone: z.string()
    .min(1, 'Phone number is required')
    .regex(/^[\d\s\-\+\(\)]+$/, 'Please provide a valid phone number'),
});

// Schema for updating a user (all fields optional)
export const updateUserSchema = z.object({
  name: z.string()
    .min(1, 'Name cannot be empty')
    .trim()
    .optional(),
  email: z.string()
    .email('Please provide a valid email')
    .optional(),
  age: z.number()
    .int('Age must be an integer')
    .min(0, 'Age cannot be negative')
    .max(150, 'Age cannot be more than 150')
    .optional(),
  phone: z.string()
    .min(1, 'Phone number cannot be empty')
    .regex(/^[\d\s\-\+\(\)]+$/, 'Please provide a valid phone number')
    .optional(),
}).refine(
  (data) => Object.keys(data).length > 0,
  'At least one field must be provided for update'
);

// Schema for validating user ID parameter
export const userIdSchema = z.object({
  id: z.string()
    .regex(/^[0-9a-fA-F]{24}$/, 'Invalid user ID format'),
});
