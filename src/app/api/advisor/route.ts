import { streamText } from 'ai';
import { primaryModel, fallbackModel, ADVISOR_SYSTEM_PROMPT } from '@/lib/ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  try {
    // Try primary model (Groq — fast & free)
    const result = streamText({
      model: primaryModel,
      system: ADVISOR_SYSTEM_PROMPT,
      messages,
    });
    return result.toDataStreamResponse();
  } catch (primaryError) {
    console.warn('Groq failed, falling back to Gemini:', primaryError);
    try {
      // Fallback to Google Gemini
      const result = streamText({
        model: fallbackModel,
        system: ADVISOR_SYSTEM_PROMPT,
        messages,
      });
      return result.toDataStreamResponse();
    } catch (fallbackError) {
      console.error('Both AI models failed:', fallbackError);
      return new Response(JSON.stringify({ error: 'AI advisor is temporarily unavailable.' }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  }
}
