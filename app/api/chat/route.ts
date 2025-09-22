import { createOpenRouter } from '@openrouter/ai-sdk-provider';
import { streamText, UIMessage, convertToModelMessages, tool } from 'ai';
import { z } from 'zod';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
    const openrouter = createOpenRouter({
        apiKey: process.env.OPENROUTER_API_KEY ,});
        // 
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: openrouter.chat('x-ai/grok-4-fast:free'),
    messages: convertToModelMessages(messages),
    tools: {
      weather: tool({
        description: 'دمای هوا در یک مکان',
        inputSchema: z.object({
          location: z.string().describe('مکان مرتبط به اون دما'),
        }),
        execute: async ({ location }) => {
          const temperature = Math.round(Math.random() * (90 - 32) + 32);
          return {
            location,
            temperature,
          };
        },
      }),
    },
  });

  return result.toUIMessageStreamResponse();
}