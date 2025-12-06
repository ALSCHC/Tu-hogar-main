import { NextRequest, NextResponse } from "next/server";
import { getUserByEmailController } from "@/src/controllers/user.controller";
import { connectDB } from "@/src/database/mongoose";

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json(
        { error: "El parámetro 'email' es obligatorio" },
        { status: 400 }
      );
    }

    const result = await getUserByEmailController(email);

    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 400 }
    );
  }
}