import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  filament: z.string().min(1, 'Please select a filament type'),
  printer: z.string().min(1, 'Please enter your printer model'),
  issue: z.string().min(10, 'Issue description must be at least 10 characters')
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
