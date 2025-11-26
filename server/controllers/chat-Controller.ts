import { streamText, stepCountIs, convertToModelMessages } from 'ai';
import { openai } from '@ai-sdk/openai';
import { Request, Response, NextFunction } from 'express';
import { tools, type ChatMessage } from '../utils/tools';
tools;

// Method: Post
// Endpoint: /api/v1/chat/stream-text
export const handleChat = async function (req: Request, res: Response, next: NextFunction) {
  const { messages }: { messages: ChatMessage[] } = req.body;
  try {
    const result = streamText({
      model: openai('gpt-5-mini'),
      messages: convertToModelMessages(messages),
      tools: tools,
      stopWhen: ({ steps }) => steps.length >= 5, // Allow up to 5 steps
      system: `You are a helpful assistant with access to a knowledge base. When users ask questions, search the knowledge base for relevant information. Always search before answering if the question might relate to uploaded documents. Base your answers on the search results when available. Give concise answers that correctly answer what the user is asking for. Do not flood them with all the information from the search results.`,
    });

    result.pipeUIMessageStreamToResponse(res);

    await result.usage.then(usage => {
      console.log({
        messageCount: messages.length,
        inputTokens: usage.inputTokens,
        outputTokens: usage.outputTokens,
        totalTokens: usage.totalTokens,
      });
    });
  } catch (error) {
    console.error('Error streaming chat completion:', error);
    next(error);
  }
};
