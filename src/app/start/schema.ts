import { z } from 'zod';

export const assessmentFormSchema = z.object({
  // Step 1: Profile
  education: z.string().min(3, 'Educational background is required.'),
  aspirations: z.string().min(10, 'Please describe your career aspirations in more detail.'),
  socioeconomic: z.string().min(1, 'Socioeconomic context is required.'),

  // Step 2: Skills
  skills: z.array(z.string()).min(1, 'Please select at least one skill.'),

  // Step 3: Aptitude
  aptitude1: z.string().min(1, 'Please answer this question.'),
  aptitude2: z.string().min(1, 'Please answer this question.'),

  // Step 4: Interests
  interest1: z.string().min(1, 'Please answer this question.'),
  interest2: z.string().min(1, 'Please answer this question.'),

  // Step 5: Digital Skills
  digital1: z.string().min(1, 'Please answer this question.'),
  digital2: z.string().min(1, 'Please answer this question.'),
});

export type AssessmentFormValues = z.infer<typeof assessmentFormSchema>;
