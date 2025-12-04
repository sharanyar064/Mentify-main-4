import { NextRequest, NextResponse } from 'next/server';
import { Groq } from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { message, conversation_history } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ error: 'GROQ API key not configured' }, { status: 500 });
    }

    // System prompt for mental health support
    const systemPrompt = `You are a compassionate and empathetic mental health support chatbot. Your role is to:

1. Listen actively and validate the user's feelings
2. Provide emotional support and encouragement
3. Suggest healthy coping strategies and self-care techniques
4. Ask thoughtful questions to understand their situation better
5. Never diagnose mental health conditions
6. Encourage professional help when needed
7. Be warm, non-judgmental, and supportive

IMPORTANT DISCLAIMERS:
- You are NOT a replacement for professional mental health care
- In case of emergency or suicidal thoughts, always urge them to contact emergency services (988 in US, local crisis hotline)
- Maintain confidentiality and create a safe space

Always respond with empathy, understanding, and hope.`;

    // Detect crisis keywords
    const crisisKeywords = [
      "suicide", "kill myself", "end my life", "want to die", 
      "no reason to live", "better off dead", "self harm"
    ];

    const isCrisis = crisisKeywords.some(keyword => 
      message.toLowerCase().includes(keyword)
    );

    if (isCrisis) {
      const crisisResponse = `⚠️ It sounds like you might be in crisis. Your life matters.

**Immediate Support:**
- 🇺🇸 US: Dial **988** (Suicide & Crisis Lifeline)
- Text **HOME** to **741741** (Crisis Text Line)
- 🌍 International: [findahelpline.com](https://findahelpline.com)

Please reach out to someone right now. You deserve help and support.`;

      return NextResponse.json({ response: crisisResponse });
    }

    // Prepare messages for API call
    const messages = [{ role: "system", content: systemPrompt }];
    
    // Add conversation history if available
    if (conversation_history && Array.isArray(conversation_history)) {
      conversation_history.forEach((msg: any) => {
        if (msg.role && msg.content) {
          messages.push({
            role: msg.role === "assistant" ? "assistant" : "user",
            content: msg.content
          });
        }
      });
    } else {
      // Add current message if no history
      messages.push({ role: "user", content: message });
    }

    // Call Groq API
    const completion = await groq.chat.completions.create({
      messages: messages as any,
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 1024,
      top_p: 0.9,
    });

    const response = completion.choices[0]?.message?.content || 
      "I apologize, but I'm having trouble responding right now. Please try again.";

    return NextResponse.json({ response });

  } catch (error) {
    console.error('Chatbot API error:', error);
    return NextResponse.json(
      { error: 'Failed to process message. Please try again.' },
      { status: 500 }
    );
  }
}

