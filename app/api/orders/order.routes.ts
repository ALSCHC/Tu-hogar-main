import { NextResponse } from "next/server";
import { OrderService } from "@/src/services/order.service";
import { OrderModel } from "@/src/models/order.model";


// ------------------------------------------------------
// GET /api/orders
// ------------------------------------------------------
export async function GET() {
  try {
    const orders = await OrderModel.find()
      .populate("customer", "name email")
      .populate("items.product", "name price");

    return NextResponse.json({
      message: "Órdenes obtenidas correctamente",
      total: orders.length,
      orders,
    });

  } catch (error: any) {
    return NextResponse.json(
      { message: error.message ?? "Error al obtener órdenes" },
      { status: 500 }
    );
  }
}



// ------------------------------------------------------
// POST /api/orders
// ------------------------------------------------------
export async function POST(req: Request) {
  try {
    const data = await req.json();

    const order = await OrderService.createOrder(data);

    return NextResponse.json(
      {
        ok: true,
        message: "Orden creada exitosamente",
        order,
      },
      { status: 201 }
    );

  } catch (error: any) {
    console.error("Error al crear orden:", error);

    return NextResponse.json(
      {
        ok: false,
        message: error.message ?? "Error al crear orden",
      },
      { status: 400 }
    );
  }
}
