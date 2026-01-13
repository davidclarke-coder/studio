// Use server directive.
'use server';

/**
 * @fileOverview This file defines a Genkit flow for predicting guest needs using AI.
 *
 * - predictGuestNeeds - Predicts guest needs based on historical data and real-time trends.
 * - PredictGuestNeedsInput - The input type for the predictGuestNeeds function.
 * - PredictGuestNeedsOutput - The output type for the predictGuestNeeds function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictGuestNeedsInputSchema = z.object({
  historicalData: z.string().describe('Historical guest data, including preferences, past stays, and feedback.'),
  realTimeTrends: z.string().describe('Real-time trends such as weather, local events, and social media activity.'),
  guestPreferences: z.string().optional().describe('Any known guest preferences.'),
});
export type PredictGuestNeedsInput = z.infer<typeof PredictGuestNeedsInputSchema>;

const PredictedNeedSchema = z.object({
    need: z.string().describe('The specific need that the guest is likely to have.'),
    urgency: z.enum(["high", "medium", "low"]).describe('The urgency of the need.'),
    potentialOffer: z.string().describe('A personalized offer to address the need.'),
});

const PredictGuestNeedsOutputSchema = z.array(PredictedNeedSchema).describe('An array of predicted guest needs with urgency levels and potential offers.');
export type PredictGuestNeedsOutput = z.infer<typeof PredictGuestNeedsOutputSchema>;


export async function predictGuestNeeds(input: PredictGuestNeedsInput): Promise<PredictGuestNeedsOutput> {
  return predictGuestNeedsFlow(input);
}

const predictGuestNeedsPrompt = ai.definePrompt({
  name: 'predictGuestNeedsPrompt',
  input: {schema: PredictGuestNeedsInputSchema},
  output: {schema: PredictGuestNeedsOutputSchema},
  prompt: `You are an AI assistant designed to predict the needs of hotel guests based on historical data, real-time trends, and known preferences.

Analyze the following information to predict potential guest needs, their urgency, and personalized offers to proactively address those needs.

Historical Data: {{{historicalData}}}
Real-time Trends: {{{realTimeTrends}}}
Guest Preferences (if available): {{{guestPreferences}}}

Respond with an array of predicted needs.  For each need, indicate the urgency (high, medium, or low), and a potential offer that the hotel can provide.

Each entry in the array should contain the following information:

* need: A concise description of the guest's potential need.
* urgency: The urgency level of the need (high, medium, or low).
* potentialOffer: A personalized offer tailored to address the need.

Consider various needs such as:

* Transportation
* Dining
* Entertainment
* Room amenities
* Business services
* Special occasions
* Health and wellness
`,
});

const predictGuestNeedsFlow = ai.defineFlow(
  {
    name: 'predictGuestNeedsFlow',
    inputSchema: PredictGuestNeedsInputSchema,
    outputSchema: PredictGuestNeedsOutputSchema,
  },
  async input => {
    const {output} = await predictGuestNeedsPrompt(input);
    return output!;
  }
);
