import { useState } from 'react';
import { generateText } from '../../services/api';

function CompletionPage() {
  const [prompt, setPrompt] = useState(''); // user input
  const [completion, setCompletion] = useState(''); // AI response
  const [isLoading, setIsLoading] = useState(false); // loading flag
  const [error, setError] = useState<string | null>(null); // error message

  async function handleComplete(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    setPrompt('');
    setError(null);

    if (!prompt.trim()) return;

    try {
      const response = await generateText(prompt);
      setCompletion(response.text);
    } catch (error) {
      console.error('Error:', error);
      setError(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className='flex flex-col w-full max-w-md py-24 mx-auto stretch'>
      {error && <div className='text-red-500 mb-4'>{error}</div>}
      {isLoading ? (
        <div>Loading...</div>
      ) : completion ? (
        <div className='whitespace-pre-wrap'>{completion}</div>
      ) : null}
      <form
        onSubmit={handleComplete}
        className='fixed bottom-0 w-full max-w-md mx-auto left-0 right-0 p-4 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 shadow-lg'>
        <div className='flex gap-2'>
          <input
            className='flex-1 dark:bg-zinc-800 p-2 border border-zinc-300 dark:border-zinc-700 rounded shadow-xl text-black'
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder='How can I help you?'
          />
          <button
            type='submit'
            className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
            disabled={isLoading}>
            Send
          </button>
        </div>
      </form>
    </div>
  );
}

export default CompletionPage;
