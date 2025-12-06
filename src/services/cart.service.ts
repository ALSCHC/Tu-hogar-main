import { CartModel } from "@/src/models/cart.model";
import { ProductModel } from "@/src/models/product.model";
import { Types } from "mongoose";

export interface CartAttribute {
  color?: string;
  size?: string;
}

export interface AddItemData {
  user?: string;       // Usuario autenticado
  sessionId?: string;  // Visitante anónimo
  product: string;
  quantity: number;
  attributes?: CartAttribute;
}

export class CartService {
  /** ➕ Agregar item al carrito */
  static async addItem(data: AddItemData) {
    const product = await ProductModel.findById(data.product);
    if (!product) throw new Error("Producto no encontrado");

    // Convertir user a ObjectId si existe
    const userObjectId = data.user ? new Types.ObjectId(data.user) : null;

    // Filtro flexible para Mongoose (evita errores de tipado)
    const filter: any = userObjectId
      ? { user: userObjectId }
      : { sessionId: data.sessionId };

    // Buscar carrito existente
    let cart = await CartModel.findOne(filter);

    // Si no existe, creamos uno nuevo
    if (!cart) {
      cart = new CartModel({
        user: userObjectId,
        sessionId: data.sessionId,
        items: [],
      });
    }

    // Buscar si el item ya existe con mismos atributos
    const existingItemIndex = cart.items.findIndex(
      (item) =>
        item.product.toString() === data.product &&
        JSON.stringify(item.attributes) === JSON.stringify(data.attributes || {})
    );

    if (existingItemIndex > -1) {
      // Item ya existe → incrementar cantidad
      cart.items[existingItemIndex].quantity += data.quantity;
    } else {
      // Item nuevo
      cart.items.push({
        product: new Types.ObjectId(data.product),
        quantity: data.quantity,
        price: product.price.regular,
        addedAt: new Date(),
        attributes: data.attributes || {},
      });
    }

    await cart.save();
    return cart;
  }

  /** 🛒 Obtener carrito */
  static async getCart(user?: string, sessionId?: string) {
    const userObjectId = user ? new Types.ObjectId(user) : null;

    const filter: any = userObjectId
      ? { user: userObjectId }
      : { sessionId };

    const cart = await CartModel.findOne(filter).populate(
      "items.product",
      "name price"
    );

    return cart || null;
  }

  /** 🧹 Vaciar carrito */
  static async clearCart(user?: string, sessionId?: string) {
    const userObjectId = user ? new Types.ObjectId(user) : null;

    const filter: any = userObjectId
      ? { user: userObjectId }
      : { sessionId };

    const cart = await CartModel.findOneAndDelete(filter);
    return cart;
  }
}

export const cartService = CartService;
