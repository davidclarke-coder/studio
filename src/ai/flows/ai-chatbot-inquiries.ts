'use server';
/**
 * @fileOverview An AI-powered chatbot flow to handle initial customer inquiries.
 *
 * - aiChatbotHandlesInquiries - A function that handles customer inquiries and escalates complex issues.
 * - AIChatbotHandlesInquiriesInput - The input type for the aiChatbotHandlesInquiries function.
 * - AIChatbotHandlesInquiriesOutput - The return type for the aiChatbotHandlesInquiries function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIChatbotHandlesInquiriesInputSchema = z.object({
  customerQuery: z.string().describe('The customer query or question.'),
  conversationHistory: z.array(z.object({
    role: z.enum(['user', 'bot']),
    content: z.string(),
  })).optional().describe('The history of the conversation.'),
});
export type AIChatbotHandlesInquiriesInput = z.infer<typeof AIChatbotHandlesInquiriesInputSchema>;

const AIChatbotHandlesInquiriesOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the customer query.'),
  shouldEscalate: z.boolean().describe('Whether the issue should be escalated to a human agent.'),
  escalationReason: z.string().optional().describe('The reason for escalation, if applicable.'),
});
export type AIChatbotHandlesInquiriesOutput = z.infer<typeof AIChatbotHandlesInquiriesOutputSchema>;

export async function aiChatbotHandlesInquiries(input: AIChatbotHandlesInquiriesInput): Promise<AIChatbotHandlesInquiriesOutput> {
  return aiChatbotHandlesInquiriesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiChatbotHandlesInquiriesPrompt',
  input: {schema: AIChatbotHandlesInquiriesInputSchema},
  output: {schema: AIChatbotHandlesInquiriesOutputSchema},
  prompt: `You are an AI-powered chatbot designed to handle initial customer inquiries for a hospitality and digital innovation agency. Your goal is to resolve routine questions and, when necessary, escalate complex issues to human agents.

Consider the following conversation history:
{{#each conversationHistory}}
  {{#ifEquals role "user"}}User:{{else}}Bot:{{/ifEquals}} {{content}}
{{/each}}

Based on the customer's query:
{{customerQuery}}

Respond appropriately, and determine whether the issue should be escalated to a human agent. If escalation is needed, provide a clear reason. Respond in a professional and helpful tone.

Output:
{ 
  "response": "Your response here",
  "shouldEscalate": true or false,
  "escalationReason": "Reason for escalation, if shouldEscalate is true"
}
`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
});

const aiChatbotHandlesInquiriesFlow = ai.defineFlow(
  {
    name: 'aiChatbotHandlesInquiriesFlow',
    inputSchema: AIChatbotHandlesInquiriesInputSchema,
    outputSchema: AIChatbotHandlesInquiriesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
