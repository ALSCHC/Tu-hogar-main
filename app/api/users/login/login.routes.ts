import { NextRequest, NextResponse } from "next/server";
import { LoginUserController } from "@/src/controllers/user.controller";
import { connectDB } from "@/src/database/mongoose";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const result = await LoginUserController(body);

    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 400 }
    );
  }
}