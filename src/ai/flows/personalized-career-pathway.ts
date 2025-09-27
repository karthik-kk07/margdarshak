'use server';

/**
 * @fileOverview A personalized career pathway recommendation AI agent.
 *
 * - personalizedCareerPathway - A function that handles the career pathway recommendation process.
 * - PersonalizedCareerPathwayInput - The input type for the personalizedCareerPathway function.
 * - PersonalizedCareerPathwayOutput - The return type for the personalizedCareerPathway function.
 */

import {ai} from '@/ai/genkit';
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
          .array(z.string())
          .describe('Recommended training courses for the career pathway.'),
        jobMilestones: z.array(z.string()).describe('Key job milestones in the career pathway.'),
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
  prompt: `You are an expert career counselor specializing in recommending personalized career pathways based on learner profiles and skills assessment results. Your recommendations should be aligned with the Indian National Skills Qualifications Framework (NSQF).

  Given the following information about the learner:
  Educational Background: {{{educationalBackground}}}
  Aspirations: {{{aspirations}}}
  Skills: {{#each skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Socioeconomic Context: {{{socioeconomicContext}}}
  Aptitude Assessment Results: {{{aptitudeResults}}}
  Interest Assessment Results: {{{interestResults}}}
  Digital Skills Assessment Results: {{{digitalSkillsResults}}}

  Recommend a list of personalized career pathways for the learner, including the career name, an appropriate NSQF level for their educational background, training recommendations, and job milestones.
  - For '8-10th', suggest entry-level vocational careers (NSQF levels 1-3).
  - For 'Inter/diploma/ITI', suggest skilled technician or associate roles (NSQF levels 4-6).
  - For 'B.Tech/Degree', suggest professional and specialist roles (NSQF levels 7-10).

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
    const {output} = await prompt(input);
    return output!;
  }
);
