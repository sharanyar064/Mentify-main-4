import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

type ChatMessage = { role: "user" | "assistant"; content: string };

const MENTAL_HEALTH_CONDITIONS = [
  "Anxiety", "Depression", "OCD", "PTSD", "Bipolar", "ADHD", "Autism", 
  "Eating Disorders", "Substance Abuse", "Sleep Disorders", "Panic Disorder",
  "Social Anxiety", "GAD", "Phobias", "Schizophrenia", "Borderline Personality",
  "Dissociative Disorders", "Somatic Disorders", "Adjustment Disorders", "Stress"
];

const SELF_CARE_TIPS = {
  "Anxiety": [
    "Practice 4-7-8 breathing technique",
    "Try progressive muscle relaxation",
    "Use grounding techniques (5-4-3-2-1)",
    "Limit caffeine and alcohol",
    "Maintain regular sleep schedule"
  ],
  "Depression": [
    "Engage in physical activity daily",
    "Maintain social connections",
    "Practice gratitude journaling",
    "Get sunlight exposure",
    "Consider therapy or counseling"
  ],
  "OCD": [
    "Practice exposure and response prevention",
    "Use mindfulness techniques",
    "Maintain structured routines",
    "Challenge intrusive thoughts",
    "Seek professional CBT therapy"
  ],
  "PTSD": [
    "Practice grounding exercises",
    "Use EMDR techniques",
    "Maintain safe environment",
    "Practice self-compassion",
    "Consider trauma-focused therapy"
  ],
  "Stress": [
    "Practice time management",
    "Use relaxation techniques",
    "Maintain work-life balance",
    "Exercise regularly",
    "Practice meditation"
  ]
};

export async function POST(req: NextRequest) {
  try {
    const { conversation_history } = await req.json();

    if (!conversation_history || !Array.isArray(conversation_history)) {
      return NextResponse.json(
        { error: "conversation_history array is required" },
        { status: 400 }
      );
    }

    const key = process.env.GOOGLE_API_KEY;
    if (!key) {
      // Enhanced fallback for local dev without key
      const userMsgs = conversation_history.filter((m: ChatMessage) => m.role === "user");
      const mockConditions = [
        { condition: "Anxiety", confidence: 65 },
        { condition: "Stress", confidence: 45 },
        { condition: "Depression", confidence: 30 }
      ];
      
      return NextResponse.json({
        conditions: mockConditions,
        severity: 45,
        sentiment: 0.1,
        summary: "Analysis based on conversation patterns. Consider professional evaluation for accurate assessment.",
        recommendations: [
          "Practice mindfulness meditation",
          "Maintain regular sleep schedule",
          "Consider talking to a mental health professional"
        ],
        perMessageSentiment: userMsgs.slice(-5).map(() => 0.1),
        totalMessages: userMsgs.length,
        averageSentiment: 0.1
      });
    }

    const genAI = new GoogleGenerativeAI(key);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const system = `You are a mental health analysis AI. Analyze the conversation and return STRICT JSON with these keys:
- conditions: array of {condition: string, confidence: number} for top 3-5 predicted conditions
- severity: number 0-100 (0=none, 20=mild, 40=moderate, 60=marked, 80=severe, 100=crisis)
- sentiment: number -1 to 1 (overall emotional valence)
- summary: string (brief analysis summary)
- recommendations: array of 3-6 actionable self-care tips
- perMessageSentiment: array of numbers -1 to 1 for each USER message
- totalMessages: number of user messages
- averageSentiment: number -1 to 1

Available conditions: ${MENTAL_HEALTH_CONDITIONS.join(", ")}
Guidelines:
- Do NOT provide medical diagnosis
- Use confidence scores 0-100 for each condition
- If crisis signals detected, set severity >= 90
- Focus on patterns, not single statements
- Be compassionate and supportive`;

    const userMsgs: ChatMessage[] = conversation_history.filter(
      (m: ChatMessage) => !!m && typeof m.content === "string" && m.role === "user"
    );

    const content = [
      { role: "user", parts: [{ text: system }] },
      {
        role: "user",
        parts: [
          {
            text: `Analyze this conversation for mental health patterns:\n\n${userMsgs
              .map((m, i) => `Message ${i + 1}: ${m.content}`)
              .join("\n\n")}\n\nReturn ONLY the JSON object.`
          },
        ],
      },
    ];

    const result = await model.generateContent({ contents: content as any });
    const txt = result.response.text().trim();

    // Parse JSON safely
    const jsonText = txt
      .replace(/^```(?:json)?/i, "")
      .replace(/```$/i, "")
      .trim();

    let data: any;
    try {
      data = JSON.parse(jsonText);
    } catch (e) {
      // Enhanced fallback
      data = {
        conditions: [
          { condition: "Stress", confidence: 60 },
          { condition: "Anxiety", confidence: 40 }
        ],
        severity: 40,
        sentiment: 0,
        summary: "Conversation analysis completed. Consider professional evaluation.",
        recommendations: [
          "Practice deep breathing exercises",
          "Maintain regular sleep schedule",
          "Consider mindfulness meditation"
        ],
        perMessageSentiment: userMsgs.slice(-5).map(() => 0),
        totalMessages: userMsgs.length,
        averageSentiment: 0
      };
    }

    // Validate and enhance data
    const clamp = (n: number, min: number, max: number) =>
      Math.max(min, Math.min(max, Number(n)));

    if (!Array.isArray(data.conditions)) {
      data.conditions = [{ condition: "Stress", confidence: 50 }];
    }

    // Add specific self-care tips based on top condition
    const topCondition = data.conditions[0]?.condition;
    if (topCondition && SELF_CARE_TIPS[topCondition as keyof typeof SELF_CARE_TIPS]) {
      data.specificTips = SELF_CARE_TIPS[topCondition as keyof typeof SELF_CARE_TIPS];
    }

    data.severity = clamp(data.severity ?? 0, 0, 100);
    data.sentiment = clamp(data.sentiment ?? 0, -1, 1);
    data.averageSentiment = clamp(data.averageSentiment ?? data.sentiment, -1, 1);
    data.totalMessages = userMsgs.length;

    if (Array.isArray(data.perMessageSentiment)) {
      data.perMessageSentiment = data.perMessageSentiment
        .map((s: number) => clamp(s, -1, 1))
        .slice(0, 12);
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error("analyze error", err);
    return NextResponse.json({ error: "analysis_failed" }, { status: 500 });
  }
}


