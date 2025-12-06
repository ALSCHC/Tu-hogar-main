import { NextResponse } from "next/server";
import { reviewController } from "@/src/controllers/review.controller";

export async function GET(
  req: Request,
  { params }: { params: { productId: string } }
) {
  try {
    const reviews = await reviewController.getByProduct(params.productId);
    return NextResponse.json(reviews);

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
