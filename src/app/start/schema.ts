import { z } from 'zod';

export const assessmentFormSchema = z.object({
  // Step 1: Profile
  education: z.string().min(1, 'Educational background is required.'),
  aspirations: z.string().min(10, 'Please describe your career aspirations in more detail.'),
  socioeconomic: z.string().min(1, 'Socioeconomic context is required.'),

  // Step 2: Skills
  skills: z.array(z.string()).min(1, 'Please select at least one skill.'),

  // Step 3: Aptitude (Basic)
  aptitude1_basic: z.string().optional(),
  aptitude2_basic: z.string().optional(),

  // Step 3: Aptitude (Intermediate)
  aptitude1_inter: z.string().optional(),
  aptitude2_inter: z.string().optional(),

  // Step 3: Aptitude (Advanced)
  aptitude1_adv: z.string().optional(),
  aptitude2_adv: z.string().optional(),

  // Step 4: Interests (Basic)
  interest1_basic: z.string().optional(),
  interest2_basic: z.string().optional(),

  // Step 4: Interests (Intermediate)
  interest1_inter: z.string().optional(),
  interest2_inter: z.string().optional(),
  
  // Step 4: Interests (Advanced)
  interest1_adv: z.string().optional(),
  interest2_adv: z.string().optional(),

  // Step 5: Digital Skills (Basic)
  digital1_basic: z.string().optional(),
  digital2_basic: z.string().optional(),

  // Step 5: Digital Skills (Intermediate)
  digital1_inter: z.string().optional(),
  digital2_inter: z.string().optional(),

  // Step 5: Digital Skills (Advanced)
  digital1_adv: z.string().optional(),
  digital2_adv: z.string().optional(),
}).superRefine((data, ctx) => {
    if (data.education === '8-10th') {
        if (!data.aptitude1_basic) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['aptitude1_basic'] });
        if (!data.aptitude2_basic) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['aptitude2_basic'] });
        if (!data.interest1_basic) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['interest1_basic'] });
        if (!data.interest2_basic) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['interest2_basic'] });
        if (!data.digital1_basic) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['digital1_basic'] });
        if (!data.digital2_basic) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['digital2_basic'] });
    } else if (data.education === 'Inter/diploma/ITI') {
        if (!data.aptitude1_inter) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['aptitude1_inter'] });
        if (!data.aptitude2_inter) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['aptitude2_inter'] });
        if (!data.interest1_inter) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['interest1_inter'] });
        if (!data.interest2_inter) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['interest2_inter'] });
        if (!data.digital1_inter) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['digital1_inter'] });
        if (!data.digital2_inter) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['digital2_inter'] });
    } else if (data.education === 'btech/degree') {
        if (!data.aptitude1_adv) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['aptitude1_adv'] });
        if (!data.aptitude2_adv) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['aptitude2_adv'] });
        if (!data.interest1_adv) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['interest1_adv'] });
        if (!data.interest2_adv) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['interest2_adv'] });
        if (!data.digital1_adv) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['digital1_adv'] });
        if (!data.digital2_adv) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Please answer this question.', path: ['digital2_adv'] });
    }
});


export type AssessmentFormValues = z.infer<typeof assessmentFormSchema>;
