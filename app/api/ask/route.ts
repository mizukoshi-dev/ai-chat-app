import { NextResponse } from "next/server";

type RequestBody = {
  question: string;
};

export async function POST(req: Request) {
  try {
    const body: RequestBody = await req.json();

    if (!body.question) {
      return NextResponse.json(
        { message: "question is required" },
        { status: 400 },
      );
    }

    return NextResponse.json({
      answer: `入力内容: ${body.question}`,
    });
  } catch (error) {
    return NextResponse.json({ message: "server error" }, { status: 500 });
  }
}
