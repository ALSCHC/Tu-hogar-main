import { NextResponse } from "next/server";
import { reviewController } from "@/src/controllers/review.controller";

export async function PATCH(
  req: Request,
  { params }: { params: { reviewId: string } }
) {
  try {
    const { status } = await req.json();

    if (!status) {
      return NextResponse.json(
        { error: "status es requerido" },
        { status: 400 }
      );
    }

    const updated = await reviewController.updateStatus(params.reviewId, status);
    return NextResponse.json(updated);

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
