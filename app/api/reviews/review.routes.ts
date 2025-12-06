import { NextResponse } from "next/server";
import { reviewController } from "@/src/controllers/review.controller";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const review = await reviewController.create(body);
    return NextResponse.json(review, { status: 201 });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
