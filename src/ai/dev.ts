import { config } from 'dotenv';
config();

import '@/ai/flows/ai-predicts-guest-needs.ts';
import '@/ai/flows/ai-chatbot-inquiries.ts';
import '@/ai/flows/ai-drives-direct-bookings.ts';
import '@/ai/flows/custom-ai-agent.ts';