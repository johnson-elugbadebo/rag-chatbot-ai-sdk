import {
  UIMessage,
  UIDataTypes,
  InferUITools,
  tool,
  experimental_generateImage as generateImage,
} from 'ai';
import { z } from 'zod';
import { searchDocuments } from './search.js';

export interface CustomError extends Error {
  statusCode?: number;
}

export const tools = {
  searchKnowledgeBase: tool({
    description: 'Search the knowledge base for relevant information',
    inputSchema: z.object({
      query: z.string().describe('The search query to find relevant documents'),
    }),
    execute: async ({ query }) => {
      try {
        // Search the vector database
        const results = await searchDocuments(query, 3, 0.5);

        if (results.length === 0) {
          return 'No relevant information found in the knowledge base.';
        }

        // Format results for the AI
        const formattedResults = results.map((r, i) => `[${i + 1}] ${r.content}`).join('\n\n');

        return formattedResults;
      } catch (error) {
        console.error('Search error:', error);
        return 'Error searching the knowledge base.';
      }
    },
  }),
};

export type ChatTools = InferUITools<typeof tools>;
export type ChatMessage = UIMessage<never, UIDataTypes, ChatTools>;
