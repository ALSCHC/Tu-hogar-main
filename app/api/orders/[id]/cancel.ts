import { NextResponse } from "next/server";
import { OrderModel } from "@/src/models/order.model";

export async function PATCH(
  req: Request,
  context: { params: { id: string } }
) {
  try {
    const { id } = context.params;

    const order = await OrderModel.findById(id);
    if (!order)
      return NextResponse.json({ message: "Orden no encontrada" }, { status: 404 });

    if (["enviado", "completado"].includes(order.status)) {
      return NextResponse.json(
        { message: "No se puede cancelar una orden ya procesada o completada" },
        { status: 400 }
      );
    }

    if (order.status === "cancelada") {
      return NextResponse.json(
        { message: "La orden ya estaba cancelada" },
        { status: 400 }
      );
    }

    order.status = "cancelada";
    await order.save();

    return NextResponse.json(
      { message: "Orden cancelada correctamente", order },
      { status: 200 }
    );

  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
