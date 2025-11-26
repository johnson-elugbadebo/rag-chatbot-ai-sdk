import { Fragment, useState } from 'react';
import { useChat } from '@ai-sdk/react';
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from '@/components/ai-elements/conversation';
import { Message, MessageContent } from '@/components/ai-elements/message';
import {
  PromptInput,
  PromptInputBody,
  type PromptInputMessage,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputTools,
} from '@/components/ai-elements/prompt-input';
import { MessageResponse } from '@/components/ai-elements/message';
import { Loader } from '@/components/ai-elements/loader';
import { DefaultChatTransport } from 'ai';

function ChatBotRAGPage() {
  const [input, setInput] = useState('');
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/v1/chat/stream-text',
    }),
  });

  console.log('Messages:', JSON.stringify(messages, null, 2));
  console.log('Status:', status);

  const handleSubmit = (message: PromptInputMessage) => {
    if (!message.text) {
      return;
    }
    sendMessage({
      text: message.text,
    });
    setInput('');
  };

  return (
    <div className='max-w-4xl mx-auto p-6 relative size-full h-[calc(100vh-4rem)]'>
      <div className='flex flex-col h-full'>
        <Conversation className='h-full'>
          <ConversationContent>
            {messages.map(message => {
              // Filter to only text parts
              const textParts = message.parts.filter(
                (part): part is { type: 'text'; text: string } =>
                  part.type === 'text' && typeof part.text === 'string' && part.text.length > 0
              );

              // Skip rendering if no text content
              if (textParts.length === 0) {
                return null;
              }

              return (
                <div key={message.id}>
                  {textParts.map((part, i) => (
                    <Message
                      key={`${message.id}-${i}`}
                      from={message.role}>
                      <MessageContent>
                        <MessageResponse>{part.text}</MessageResponse>
                      </MessageContent>
                    </Message>
                  ))}
                </div>
              );
            })}
            {(status === 'submitted' || status === 'streaming') && <Loader />}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>

        <PromptInput
          onSubmit={handleSubmit}
          className='mt-4'>
          <PromptInputBody>
            <PromptInputTextarea
              value={input}
              onChange={e => setInput(e.target.value)}
            />
          </PromptInputBody>
          <PromptInputFooter>
            <PromptInputTools>{/* Model selector, web search, etc. */}</PromptInputTools>
            <PromptInputSubmit
              disabled={!input && !status}
              status={status}
            />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </div>
  );
}
export default ChatBotRAGPage;
