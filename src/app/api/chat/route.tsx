
import OpenAI from "openai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = body.message;

    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    if (message.length > 2000) {
      return NextResponse.json(
        { error: "Message is too long." },
        { status: 400 }
      );
    }

    // No API key: provide a placeholder response.
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        reply:
          "Thanks for visiting Alvar's portfolio! I'm currently operating in demo mode. You can explore his projects, skills, and web development interests throughout this website."
      });
    }

    // Initialize OpenAI only when an API key exists.
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const response = await openai.responses.create({
      model: "gpt-6.2-astra",
      instructions: `
        You are the portfolio assistant for Alvar T. Ladja.

        Answer questions about Alvar's portfolio, skills, projects,
        education, and technology interests.

        Alvar is an IT student interested in web development,
        robotics, IoT, and practical technology solutions.

        Projects include:
        - EduTrack: Student Progress Monitoring Web Application.
        - Smart Farming: ESP8266-based monitoring using sensors
          and Blynk.
        - HR Management System: PHP and MySQL-based system.
        - Teacher Assistant Robot: A Raspberry Pi robotics concept.

        Skills include HTML, CSS, JavaScript, React, Next.js,
        Tailwind CSS, PHP, MySQL, Node.js, ESP8266,
        Raspberry Pi, and Arduino.

        Be friendly, concise, and professional.
        Do not invent experience or achievements.
      `,
      input: message.trim(),
    });

    return NextResponse.json({
      reply: response.output_text,
    });

  } catch (error) {
    console.error("Chat API error:", error);

    return NextResponse.json(
      { error: "The AI assistant could not respond. Please try again." },
      { status: 500 }
    );
  }
}
