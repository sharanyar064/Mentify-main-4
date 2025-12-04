import { NextRequest, NextResponse } from "next/server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { Console } from "console";

export async function POST(req: NextRequest) {

  // get prompt field from the request body
  const reqBody = await req.json();
  const { userPrompt } = reqBody;
  console.log(userPrompt);
  const prompt = "you are a mental health professional. you are talking to a patient who is suffering from depression. you want to help them feel better. so answer the following questions: " + userPrompt;
  const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY as string);
  console.log(process.env.GOOGLE_API_KEY ? "Key Loaded" : "Key MISSING");
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash", generationConfig: { maxOutputTokens: 3024 }});
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responsetext = await response.text();
console.log(responsetext);
console.log("the response is sent");
    return NextResponse.json({
      text:responsetext
    });


  } catch (error) {
    console.log(error);
    return NextResponse.json({
      text: "Unable to process the prompt. Please try again."
    });
  }
}


