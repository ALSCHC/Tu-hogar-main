import { NextResponse } from "next/server";
import { OrderModel } from "@/src/models/order.model";

export async function PATCH(
  req: Request,
  context: { params: { id: string } }
) {
  try {
    const { id } = context.params;
    const { status } = await req.json();

    const validStatuses = [
      "pendiente", "pagado", "procesando",
      "enviado", "completado", "cancelada"
    ];

    if (!validStatuses.includes(status)) {
      return NextResponse.json({ message: "Estado inválido" }, { status: 400 });
    }

    const order = await OrderModel.findById(id);
    if (!order)
      return NextResponse.json({ message: "Orden no encontrada" }, { status: 404 });

    order.status = status;
    await order.save();

    return NextResponse.json(
      { message: "Estado actualizado correctamente", order },
      { status: 200 }
    );

  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
