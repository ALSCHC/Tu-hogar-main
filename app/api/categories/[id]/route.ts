// app/api/categories/[id]/route.ts
import { NextResponse } from "next/server";
import { categoryController } from "@/src/controllers/category.controller";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const category = await categoryController.getById(params.id);
    return NextResponse.json(category);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 404 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const updated = await categoryController.update(params.id, body);
    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const deleted = await categoryController.delete(params.id);
    return NextResponse.json(deleted);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
