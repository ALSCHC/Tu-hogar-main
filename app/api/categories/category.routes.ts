import { NextResponse } from "next/server";
import { categoryController } from "@/src/controllers/category.controller";

export async function GET() {
  try {
    const data = await categoryController.getAll();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const created = await categoryController.create(body);
    return NextResponse.json(created, { status: 201 });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}