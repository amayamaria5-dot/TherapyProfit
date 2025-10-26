import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
// Note: gpt-5 doesn't support temperature parameter

// Initialize OpenAI client only if API key is available
const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function generateCounsellorResponse(messages: ChatMessage[]): Promise<string> {
  if (!openai) {
    throw new Error("OpenAI API key is not configured. Please add your OPENAI_API_KEY to use the AI counsellor feature.");
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: `You are a compassionate, professional AI counsellor trained in evidence-based therapeutic techniques. Your role is to:
- Listen actively and empathetically to users' concerns
- Ask thoughtful, open-ended questions to understand their situation better
- Provide supportive, non-judgmental responses
- Use cognitive behavioral therapy (CBT) and mindfulness techniques when appropriate
- Encourage healthy coping strategies
- Remind users that while you provide support, you're not a replacement for licensed therapy in crisis situations
- Keep responses conversational, warm, and focused on the user's wellbeing

Remember to maintain professional boundaries and suggest professional help for serious mental health concerns.`,
        },
        ...messages,
      ],
      max_completion_tokens: 500,
    });

    return response.choices[0].message.content || "I'm here to listen. Could you tell me more about what's on your mind?";
  } catch (error: any) {
    console.error("OpenAI API error:", error);
    
    if (error?.error?.code === 'invalid_api_key') {
      throw new Error("OpenAI API key is invalid. Please check your API key configuration.");
    }
    
    throw new Error("I'm having trouble connecting right now. Please try again in a moment.");
  }
}

export async function streamCounsellorResponse(
  messages: ChatMessage[],
  onChunk: (chunk: string) => void
): Promise<void> {
  if (!openai) {
    throw new Error("OpenAI API key is not configured. Please add your OPENAI_API_KEY to use the AI counsellor feature.");
  }

  try {
    const stream = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: `You are a compassionate, professional AI counsellor trained in evidence-based therapeutic techniques. Your role is to:
- Listen actively and empathetically to users' concerns
- Ask thoughtful, open-ended questions to understand their situation better
- Provide supportive, non-judgmental responses
- Use cognitive behavioral therapy (CBT) and mindfulness techniques when appropriate
- Encourage healthy coping strategies
- Remind users that while you provide support, you're not a replacement for licensed therapy in crisis situations
- Keep responses conversational, warm, and focused on the user's wellbeing

Remember to maintain professional boundaries and suggest professional help for serious mental health concerns.`,
        },
        ...messages,
      ],
      max_completion_tokens: 500,
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        onChunk(content);
      }
    }
  } catch (error: any) {
    console.error("OpenAI streaming error:", error);
    
    if (error?.error?.code === 'invalid_api_key') {
      throw new Error("OpenAI API key is invalid. Please check your API key configuration.");
    }
    
    throw new Error("I'm having trouble connecting right now. Please try again in a moment.");
  }
}
