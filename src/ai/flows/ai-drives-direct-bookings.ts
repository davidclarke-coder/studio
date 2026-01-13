'use server';
/**
 * @fileOverview An AI-powered flow that analyzes customer sentiment and promotion effectiveness to personalize offers and increase direct bookings.
 *
 * - aiDrivesDirectBookings - A function that handles the personalization of offers based on customer sentiment.
 * - AIDrivesDirectBookingsInput - The input type for the aiDrivesDirectBookings function.
 * - AIDrivesDirectBookingsOutput - The return type for the aiDrivesDirectBookings function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIDrivesDirectBookingsInputSchema = z.object({
  customerFeedback: z
    .string()
    .describe('The customer feedback or reviews about their experience.'),
  promotionDetails: z
    .string()
    .describe('Details of the current promotions being offered.'),
  customerActivity: z
    .string()
    .describe('The customer activity and inputs such as browsing history, past purchases, and preferences.'),
});
export type AIDrivesDirectBookingsInput = z.infer<typeof AIDrivesDirectBookingsInputSchema>;

const AIDrivesDirectBookingsOutputSchema = z.object({
  personalizedOffer: z
    .string()
    .describe('A personalized offer tailored to the customer based on their sentiment and activity.'),
  sentimentAnalysis: z
    .string()
    .describe('The sentiment analysis of the customer feedback.'),
  effectivenessAnalysis: z
    .string()
    .describe('The effectiveness analysis of the current promotions.'),
});
export type AIDrivesDirectBookingsOutput = z.infer<typeof AIDrivesDirectBookingsOutputSchema>;

export async function aiDrivesDirectBookings(input: AIDrivesDirectBookingsInput): Promise<AIDrivesDirectBookingsOutput> {
  return aiDrivesDirectBookingsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiDrivesDirectBookingsPrompt',
  input: {schema: AIDrivesDirectBookingsInputSchema},
  output: {schema: AIDrivesDirectBookingsOutputSchema},
  prompt: `You are an AI marketing expert specializing in personalizing offers to increase direct bookings.

You will analyze customer sentiment, promotion effectiveness, and customer activity to generate a personalized offer.

Analyze the following information to create the best possible offer:

Customer Feedback: {{{customerFeedback}}}
Promotion Details: {{{promotionDetails}}}
Customer Activity: {{{customerActivity}}}

Based on the analysis, provide a personalized offer, a sentiment analysis of the customer feedback, and an effectiveness analysis of the current promotions.

Ensure that the personalized offer is highly relevant and attractive to the customer, maximizing the chances of a direct booking.
`,
});

const aiDrivesDirectBookingsFlow = ai.defineFlow(
  {
    name: 'aiDrivesDirectBookingsFlow',
    inputSchema: AIDrivesDirectBookingsInputSchema,
    outputSchema: AIDrivesDirectBookingsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
