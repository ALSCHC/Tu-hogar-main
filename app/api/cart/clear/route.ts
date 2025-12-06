import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/src/database/mongoose";
import { CartService } from "@/src/services/cart.service";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { user, sessionId } = await req.json();
    const cart = await CartService.clearCart(user, sessionId);

    return NextResponse.json({
      message: "Carrito vaciado",
      cart,
    });
  } catch (error: any) {
    return NextResponse.json(
      { ok: false, message: error.message },
      { status: 400 }
    );
  }
}
