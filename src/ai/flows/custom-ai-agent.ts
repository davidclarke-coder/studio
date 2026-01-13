'use server';

/**
 * @fileOverview This file defines a Genkit flow for creating custom AI agents for enterprise clients.
 *
 * - `createCustomAIAgent`: A function that handles the creation of a custom AI agent.
 * - `CustomAIAgentInput`: The input type for the `createCustomAIAgent` function.
 * - `CustomAIAgentOutput`: The return type for the `createCustomAIAgent` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CustomAIAgentInputSchema = z.object({
  businessNeeds: z
    .string()
    .describe('A detailed description of the enterprise client business needs.'),
  kenyaAIStrategyComplianceDetails: z
    .string()
    .describe(
      'Specific requirements for compliance with the Kenya AI Strategy, including ethics and talent pillars.'
    ),
});
export type CustomAIAgentInput = z.infer<typeof CustomAIAgentInputSchema>;

const CustomAIAgentOutputSchema = z.object({
  agentDescription: z
    .string()
    .describe(
      'A detailed description of the custom AI agent, including its capabilities, architecture, and compliance features.'
    ),
});
export type CustomAIAgentOutput = z.infer<typeof CustomAIAgentOutputSchema>;

export async function createCustomAIAgent(
  input: CustomAIAgentInput
): Promise<CustomAIAgentOutput> {
  return createCustomAIAgentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'customAIAgentPrompt',
  input: {schema: CustomAIAgentInputSchema},
  output: {schema: CustomAIAgentOutputSchema},
  prompt: `You are an expert AI agent architect specializing in designing custom AI agents for enterprise clients, with a focus on compliance with the Kenya AI Strategy.

You will use the following information to design a custom AI agent that meets the client's specific business needs and ensures compliance with the Kenya AI Strategy, including ethics and talent pillars.

Business Needs: {{{businessNeeds}}}
Kenya AI Strategy Compliance Details: {{{kenyaAIStrategyComplianceDetails}}}

Based on this information, provide a detailed description of the custom AI agent, including its capabilities, architecture, and compliance features. The description should be comprehensive and suitable for presentation to the client.

Consider including the following elements in your description:
- Agent Name
- Core Functionality
- Key Technologies
- Data Sources
- Compliance Mechanisms
- Ethical Considerations
- Talent Development Strategy
`,
});

const createCustomAIAgentFlow = ai.defineFlow(
  {
    name: 'createCustomAIAgentFlow',
    inputSchema: CustomAIAgentInputSchema,
    outputSchema: CustomAIAgentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
