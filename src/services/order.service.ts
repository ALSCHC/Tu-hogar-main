import UserModel from "@/src/models/user.model";
import { ProductModel } from "@/src/models/product.model";
import { OrderModel } from "@/src/models/order.model";
import { CreateOrderData } from "@/src/types/order";

export class OrderService {

  // --------------------------------------------------
  // CREATE ORDER
  // --------------------------------------------------
  static async createOrder(data: CreateOrderData) {
    // 1) Validaciones básicas
    if (!data.customer) throw new Error("El ID del cliente es obligatorio.");
    if (!data.items || data.items.length === 0) {
      throw new Error("La orden debe incluir al menos un producto.");
    }

    // 2) Verificar usuario
    const user = await UserModel.findById(data.customer);
    if (!user) throw new Error("El usuario no existe.");

    let subtotal = 0;
    const itemsProcessed: any[] = [];

    // 3) Procesar cada ítem
    for (const item of data.items) {
      const productDB = await ProductModel.findById(item.product);
      if (!productDB) throw new Error("Producto no encontrado.");

      if (productDB.inventory.quantity < item.quantity) {
        throw new Error(
          `Stock insuficiente para ${productDB.name}. Disponible: ${productDB.inventory.quantity}`
        );
      }

      const itemSubtotal = productDB.price.regular * item.quantity;

      itemsProcessed.push({
        product: productDB._id,
        name: productDB.name,
        price: productDB.price.regular,
        quantity: item.quantity,
        subtotal: itemSubtotal,
        attributes: item.attributes ?? {},
      });

      subtotal += itemSubtotal;

      // Descontar inventario
      productDB.inventory.quantity -= item.quantity;
      await productDB.save();
    }

    // 4) Calcular totales
    const tax = data.tax ?? 0;
    const discount = data.discount ?? 0;
    const shippingCost = data.shipping.cost ?? 0;

    const total = subtotal + tax + shippingCost - discount;

    // 5) Generar número de orden más profesional
    const date = new Date();
    const orderNumber = `ORD-${date.getFullYear()}${date.getMonth() + 1}${date.getDate()}-${Date.now()}`;

    // 6) Crear orden
    const order = new OrderModel({
      orderNumber,
      customer: data.customer,
      items: itemsProcessed,

      totals: {
        subtotal,
        tax,
        shipping: shippingCost,
        discount,
        total,
      },

      shippingAddress: data.shippingAddress,
      billingAddress: data.billingAddress,

      payment: {
        method: data.payment.method,
        status: data.payment.status ?? "pending",
        transactionId: data.payment.transactionId ?? "",
        paidAt: data.payment.paidAt ?? null,
      },

      shipping: {
        method: data.shipping.method,
        trackingNumber: data.shipping.trackingNumber ?? "",
        status: data.shipping.status ?? "preparing",
        cost: shippingCost,
      },

      status: "pending",
      notes: data.notes ?? "",
    });

    await order.save();
    return order;
  }



  // --------------------------------------------------
  // GET ALL ORDERS
  // --------------------------------------------------
  static async getOrders() {
    return OrderModel.find()
      .populate("customer", "name email")
      .populate("items.product", "name price");
  }
}
