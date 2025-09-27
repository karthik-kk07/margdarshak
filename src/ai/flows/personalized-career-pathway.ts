'use server';

/**
 * @fileOverview A personalized career pathway recommendation AI agent.
 *
 * - personalizedCareerPathway - A function that handles the career pathway recommendation process.
 * - PersonalizedCareerPathwayInput - The input type for the personalizedCareerPathway function.
 * - PersonalizedCareerPathwayOutput - The return type for the personalizedCareerPathway function.
 */

import {ai, gemini25flash} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedCareerPathwayInputSchema = z.object({
  educationalBackground: z.string().describe('The educational background of the learner.'),
  aspirations: z.string().describe('The career aspirations of the learner.'),
  skills: z.array(z.string()).describe('The skills of the learner.'),
  socioeconomicContext: z.string().describe('The socioeconomic context of the learner.'),
  aptitudeResults: z.string().describe('The aptitude assessment results of the learner.'),
  interestResults: z.string().describe('The interest assessment results of the learner.'),
  digitalSkillsResults: z.string().describe('The digital skills assessment results of the learner.'),
});
export type PersonalizedCareerPathwayInput = z.infer<typeof PersonalizedCareerPathwayInputSchema>;

const PersonalizedCareerPathwayOutputSchema = z.object({
  careerPathways: z
    .array(
      z.object({
        careerName: z.string().describe('The name of the career pathway.'),
        nsqfLevel: z.number().describe('The NSQF level of the career pathway.'),
        trainingRecommendations: z
          .array(
            z.object({
              courseName: z.string().describe('The name of the recommended training course.'),
              courseUrl: z
                .string()
                .describe(
                  'A URL to a relevant online course from sources like Skill India Digital. Placeholders are acceptable if a real URL is not found.'
                ),
            })
          )
          .describe('Recommended training courses for the career pathway.'),
        jobMilestones: z.array(z.string()).describe('Key job milestones in the career pathway.'),
        recruitingCompanies: z
          .array(z.string())
          .describe(
            'A list of companies that recruit for this role based on NCVT/NSQF qualifications.'
          ),
        expectedSalary: z
          .string()
          .describe('The expected salary range for this job role (e.g., "₹2.5 - 4.0 LPA").'),
      })
    )
    .describe('A list of personalized career pathways for the learner.'),
});
export type PersonalizedCareerPathwayOutput = z.infer<typeof PersonalizedCareerPathwayOutputSchema>;

export async function personalizedCareerPathway(
  input: PersonalizedCareerPathwayInput
): Promise<PersonalizedCareerPathwayOutput> {
  return personalizedCareerPathwayFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedCareerPathwayPrompt',
  input: {schema: PersonalizedCareerPathwayInputSchema},
  output: {schema: PersonalizedCareerPathwayOutputSchema},
  model: gemini25flash,
  prompt: `You are an expert career counselor in India specializing in recommending personalized career pathways based on learner profiles and skills assessment results. Your recommendations must be aligned with the Indian National Skills Qualifications Framework (NSQF).

  Given the following information about the learner:
  Educational Background: {{{educationalBackground}}}
  Aspirations: {{{aspirations}}}
  Skills: {{#each skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Socioeconomic Context: {{{socioeconomicContext}}}
  Aptitude Assessment Results: {{{aptitudeResults}}}
  Interest Assessment Results: {{{interestResults}}}
  Digital Skills Assessment Results: {{{digitalSkillsResults}}}

  Recommend a list of 2-3 personalized career pathways for the learner. For each pathway, you must provide:
  - The career name.
  - An appropriate NSQF level for their educational background:
    - For '8-10th', suggest entry-level vocational careers (NSQF levels 1-3).
    - For 'Inter/diploma/ITI', suggest skilled technician or associate roles (NSQF levels 4-6).
    - For 'B.Tech/Degree', suggest professional and specialist roles (NSQF levels 7-10).
  - A list of key job milestones.
  - A list of companies that recruit for this role based on NCVT/NSQF qualifications.
  - The expected salary range for this job role in Lakhs Per Annum (e.g., "₹2.5 - 4.0 LPA").
  - Recommended training courses. For each course, provide the course name and a URL to a relevant free online course from a reputable source like Skill India Digital. If a real link is unavailable, you can use a placeholder.

  Make sure to align the recommendations with the learner's aspirations and capabilities.
  Format the response as a JSON object that conforms to the PersonalizedCareerPathwayOutputSchema schema.
  `,
});

const personalizedCareerPathwayFlow = ai.defineFlow(
  {
    name: 'personalizedCareerPathwayFlow',
    inputSchema: PersonalizedCareerPathwayInputSchema,
    outputSchema: PersonalizedCareerPathwayOutputSchema,
  },
  async input => {
    try {
        const {output} = await prompt(input);
        if (!output) {
          return { careerPathways: [] };
        }
        return output;
      } catch (error) {
        console.error('Error in personalizedCareerPathwayFlow:', error);
        return { careerPathways: [] };
      }
  }
);
