import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY as string);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export async function POST(req: NextRequest) {
  try {
    const { userPrompt } = await req.json();

    const chat = model.startChat({
      history: [],
      generationConfig: { maxOutputTokens: 1000 },
    });

    const result = await chat.sendMessage(userPrompt);
    const response = await result.response;
    const text = response.text();

    if (!text) {
      return NextResponse.json({ text: "Sorry, I don't understand." });
    }

    return NextResponse.json({ text });
  } catch (error: any) {
    console.error("Server error:", error);
    return NextResponse.json(
      { text: "Server error. Please try again." },
      { status: 500 }
    );
  }
}
