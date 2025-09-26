'use server';

/**
 * @fileOverview A contribution review AI agent.
 *
 * - reviewContribution - A function that handles the contribution review process.
 * - ContributionReviewInput - The input type for the reviewContribution function.
 * - ContributionReviewOutput - The return type for the reviewContribution function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const ContributionReviewInputSchema = z.object({
  contributionText: z.string().describe('The text of the contribution.'),
  expectedContributionType: z.string().describe('The expected type of the contribution (e.g., bug fix, documentation, dataset annotation).'),
  organizationMission: z.string().describe('The mission of the open-source organization.'),
  projectDetails: z.string().describe('Details about the specific open-source project the contribution is for.'),
});
export type ContributionReviewInput = z.infer<typeof ContributionReviewInputSchema>;

const ContributionReviewOutputSchema = z.object({
  relevanceScore: z.number().describe('A score (0-1) indicating the relevance of the contribution to the organization mission and project details.'),
  qualityScore: z.number().describe('A score (0-1) indicating the quality of the contribution (e.g., correctness, clarity, completeness).'),
  summary: z.string().describe('A brief summary of the contribution.'),
  suggestedLeaderboardPoints: z.number().describe('A suggested number of leaderboard points to award the contributor.'),
  isContributionValid: z.boolean().describe('Whether the contribution is overall valid.'),
  reasoning: z.string().describe('The AI agent reasoning behind the scores and suggested leaderboard points.'),
});
export type ContributionReviewOutput = z.infer<typeof ContributionReviewOutputSchema>;

export async function reviewContribution(input: ContributionReviewInput): Promise<ContributionReviewOutput> {
  return reviewContributionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'reviewContributionPrompt',
  input: {schema: ContributionReviewInputSchema},
  output: {schema: ContributionReviewOutputSchema},
  prompt: `You are an AI agent that reviews contributions to open-source projects.

You will assess the relevance and quality of the contribution based on the provided information.

Contribution Text: {{{contributionText}}}
Expected Contribution Type: {{{expectedContributionType}}}
Organization Mission: {{{organizationMission}}}
Project Details: {{{projectDetails}}}

Instructions:
1. Determine the relevance of the contribution to the organization's mission and project details. Assign a relevance score between 0 and 1.
2. Evaluate the quality of the contribution, considering factors like correctness, clarity, and completeness. Assign a quality score between 0 and 1.
3. Write a brief summary of the contribution.
4. Suggest a number of leaderboard points to award the contributor based on the relevance and quality of their contribution.
5. Set isContributionValid to true if the contribution is valid, and false otherwise.
6. Include a reasoning for the scores and suggested leaderboard points.

Output:
{ 
  relevanceScore: // relevance score 0-1
  qualityScore: // quality score 0-1
  summary: // A brief summary of the contribution
  suggestedLeaderboardPoints: // Suggested number of leaderboard points
  isContributionValid: // Whether the contribution is overall valid
  reasoning: // Reasoning behind the scores and suggested leaderboard points
}

Here is the contribution review:
`, // Ensure valid JSON is returned
});

const reviewContributionFlow = ai.defineFlow(
  {
    name: 'reviewContributionFlow',
    inputSchema: ContributionReviewInputSchema,
    outputSchema: ContributionReviewOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
