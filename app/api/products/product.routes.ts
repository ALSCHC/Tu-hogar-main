// app/api/products/route.ts
import { NextRequest, NextResponse } from "next/server";
import { productController } from "@/src/controllers/product.controller";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const product = await productController.create(data);

    return NextResponse.json(product, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function GET() {
  try {
    const products = await productController.getAll();
    return NextResponse.json(products);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
