import { NextResponse } from "next/server";
import { cartService } from "@/src/services/cart.service";

class CartController {
  /** ➕ Agregar producto al carrito (POST /api/cart/add) */
  async addItem(req: Request) {
    try {
      const data = await req.json();
      const cart = await cartService.addItem(data);

      return NextResponse.json({
        ok: true,
        message: "Producto agregado al carrito",
        cart,
      });
    } catch (error: any) {
      console.error("Error al agregar item:", error);
      return NextResponse.json(
        { ok: false, message: error.message },
        { status: 400 }
      );
    }
  }

  /** 🛒 Obtener carrito (GET /api/cart) */
  async getCart(req: Request) {
    try {
      const { searchParams } = new URL(req.url);

      const user = searchParams.get("user") ?? undefined;
      const sessionId = searchParams.get("sessionId") ?? undefined;

      const cart = await cartService.getCart(user, sessionId);
      return NextResponse.json(cart);
    } catch (error: any) {
      return NextResponse.json(
        { ok: false, message: error.message },
        { status: 400 }
      );
    }
  }

  /** 🧹 Vaciar carrito (DELETE /api/cart/clear) */
  async clearCart(req: Request) {
    try {
      const body = await req.json();
      const { user, sessionId } = body;

      const cart = await cartService.clearCart(user, sessionId);

      return NextResponse.json({
        ok: true,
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
}

export const cartController = new CartController();
