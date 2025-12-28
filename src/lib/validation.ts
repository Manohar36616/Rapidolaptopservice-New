import { z } from 'zod';

export const bookingSchema = z.object({
  customerName: z.string()
    .trim()
    .min(1, 'Name is required')
    .max(100, 'Name must be less than 100 characters'),
  
  customerPhone: z.string()
    .regex(/^\+?[1-9]\d{9,14}$/, 'Invalid phone number format'),
  
  customerEmail: z.string()
    .email('Invalid email address')
    .max(255, 'Email must be less than 255 characters')
    .optional()
    .or(z.literal('')),
  
  customerAddress: z.string()
    .trim()
    .min(10, 'Address must be at least 10 characters')
    .max(500, 'Address must be less than 500 characters'),
  
  landmark: z.string()
    .max(200, 'Landmark must be less than 200 characters')
    .optional()
    .or(z.literal('')),
  
  specialInstructions: z.string()
    .max(1000, 'Special instructions must be less than 1000 characters')
    .optional()
    .or(z.literal('')),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
