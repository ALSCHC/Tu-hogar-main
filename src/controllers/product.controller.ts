// src/controllers/product.controller.ts
import { productService } from "../services/product.service";
import { IProduct } from "../models/product.model";

export const productController = {
  async create(data: Partial<IProduct>) {

    // Validaciones basadas en tu modelo REAL
    if (!data.name) {
      throw new Error("El producto debe tener nombre.");
    }

    if (!data.price?.regular) {
      throw new Error("El producto debe tener precio regular.");
    }

    if (!data.sku) {
      throw new Error("El producto debe tener SKU.");
    }

    const product = await productService.createProduct(data);
    return product;
  },

  async getAll() {
    return await productService.getProducts();
  },

  async getById(id: string) {
    const product = await productService.getProductById(id);

    if (!product) {
      throw new Error("Producto no encontrado");
    }

    return product;
  },

  async update(id: string, data: Partial<IProduct>) {
    const updated = await productService.updateProduct(id, data);

    if (!updated) {
      throw new Error("Producto no encontrado");
    }

    return updated;
  },

  async delete(id: string) {
    const deleted = await productService.deleteProduct(id);

    if (!deleted) {
      throw new Error("Producto no encontrado");
    }

    return deleted;
  },

  async getBySlug(slug: string) {
    const product = await productService.getProductBySlug(slug);

    if (!product) {
      throw new Error("Producto no encontrado");
    }

    return product;
  }
};
