import { NextResponse } from "next/server";
import { OrderModel } from "@/src/models/order.model";

export async function GET(
  req: Request,
  context: { params: { id: string } }
) {
  try {
    const { id } = context.params;

    const order = await OrderModel.findById(id)
      .populate("customer", "name email")
      .populate("items.product", "name price");

    if (!order) {
      return NextResponse.json(
        { message: "Orden no encontrada" },
        { status: 404 }
      );
    }

    return NextResponse.json(order);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}


// ------------------------------------------------------
// DELETE /api/orders/:id
// ------------------------------------------------------
export async function DELETE(
  req: Request,
  context: { params: { id: string } }
) {
  try {
    const { id } = context.params;

    const order = await OrderModel.findByIdAndDelete(id);

    if (!order) {
      return NextResponse.json(
        { message: "Orden no encontrada" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Orden eliminada correctamente",
      order,
    });

  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}


// ------------------------------------------------------
// PATCH /api/orders/:id
// Actualización general de campos
// ------------------------------------------------------
export async function PATCH(
  req: Request,
  context: { params: { id: string } }
) {
  try {
    const { id } = context.params;
    const data = await req.json();

    const order = await OrderModel.findById(id);
    if (!order)
      return NextResponse.json(
        { message: "Orden no encontrada" },
        { status: 404 }
      );

    // Actualización parcial flexible
    Object.assign(order, data);

    await order.save();

    return NextResponse.json({
      message: "Orden actualizada correctamente",
      order,
    });

  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
