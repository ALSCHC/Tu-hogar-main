import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/src/database/mongoose";
import { CartService } from "@/src/services/cart.service";

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const user = req.nextUrl.searchParams.get("user") || undefined;
    const sessionId = req.nextUrl.searchParams.get("sessionId") || undefined;

    const cart = await CartService.getCart(user, sessionId);

    return NextResponse.json(cart);
  } catch (error: any) {
    return NextResponse.json(
      { ok: false, message: error.message },
      { status: 400 }
    );
  }
}
