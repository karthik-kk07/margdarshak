'use server';

import {
  personalizedCareerPathway,
  type PersonalizedCareerPathwayInput,
  type PersonalizedCareerPathwayOutput
} from '@/ai/flows/personalized-career-pathway';

export async function getCareerPathway(
  input: PersonalizedCareerPathwayInput
): Promise<PersonalizedCareerPathwayOutput> {
  try {
    const result = await personalizedCareerPathway(input);
    return result;
  } catch (error) {
    console.error('Error in getCareerPathway:', error);
    throw new Error('Failed to generate career pathway.');
  }
}
