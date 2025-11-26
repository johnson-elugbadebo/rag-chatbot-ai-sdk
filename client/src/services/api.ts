/**
 * Generates text using OpenAI via the backend API
 * @param {string} prompt - The prompt to generate text from
 * @returns {Promise<{text: string}>} The generated text
 */
export async function generateText(prompt: string) {
  try {
    const response = await fetch(`/api/v1/completion/generate-text`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to generate text');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

export async function generateEnum(text: string) {
  try {
    const response = await fetch(`/api/v1/structured-enum/generate-enum`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to generate text');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

export async function generateImage(prompt: string) {
  try {
    const response = await fetch(`/api/v1/image/generate-image`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to generate image');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

export async function transcribeAudio(formData: FormData) {
  try {
    const response = await fetch(`/api/v1/audio/transcribe-audio`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to transcribe audio');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error transcribing audio:', error);
    throw error;
  }
}

export async function generateSpeech(text: string) {
  try {
    const response = await fetch(`/api/v1/speech/generate-speech`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to generate speech');
    }

    const blob = await response.blob();
    return blob;
  } catch (error) {
    console.error('Error generating speech:', error);
    throw error;
  }
}
