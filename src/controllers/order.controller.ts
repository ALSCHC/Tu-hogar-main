import { OrderService } from "@/src/services/order.service";
import { OrderModel } from "@/src/models/order.model";

export class OrderController {
  async create(data: any) {
    try {
      const order = await OrderService.createOrder(data);
      return {
        ok: true,
        message: "Orden creada exitosamente",
        order,
      };
    } catch (error: any) {
      console.error("Error al crear la orden:", error);
      throw new Error(error.message || "Error al crear la orden");
    }
  }

  async getAll() {
    try {
      const orders = await OrderModel.find()
        .populate("customer", "name email")
        .populate("items.product", "name price");

      return {
        ok: true,
        message: "Órdenes obtenidas correctamente",
        total: orders.length,
        orders,
      };
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  async cancelOrder(id: string) {
    try {
      const order = await OrderModel.findById(id);
      if (!order) throw new Error("Orden no encontrada");

      if (order.status === "enviado" || order.status === "completado") {
        throw new Error("No se puede cancelar una orden ya procesada o completada");
      }

      if (order.status === "cancelada") {
        throw new Error("La orden ya estaba cancelada");
      }

      order.status = "cancelada";
      await order.save();

      return {
        ok: true,
        message: "Orden cancelada correctamente",
        order,
      };
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  async updateStatus(id: string, status: string) {
    try {
      const validStatuses = [
        "pendiente",
        "pagado",
        "procesando",
        "enviado",
        "completado",
        "cancelada",
      ];

      if (!validStatuses.includes(status)) {
        throw new Error("Estado inválido");
      }

      const order = await OrderModel.findById(id);
      if (!order) throw new Error("Orden no encontrada");

      order.status = status;
      await order.save();

      return {
        ok: true,
        message: "Estado actualizado correctamente",
        order,
      };
    } catch (error: any) {
      throw new Error(error.message);
    }
  }
}

export const orderController = new OrderController();
