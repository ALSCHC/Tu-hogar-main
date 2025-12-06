import { cartController } from "@/src/controllers/cart.controller";

export async function GET(req: Request) {
  return cartController.getCart(req);
}
