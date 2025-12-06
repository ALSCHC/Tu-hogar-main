// src/services/product.services.ts
import { ProductModel, IProduct } from "@/src/models/product.model";

export class ProductService {
  async createProduct(data: Partial<IProduct>) {
    return await ProductModel.create(data);
  }

  async getProducts() {
    return ProductModel.find().lean();
  }

  async getProductById(id: string) {
    return ProductModel.findById(id);
  }

  async updateProduct(id: string, data: Partial<IProduct>) {
    return ProductModel.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteProduct(id: string) {
    return ProductModel.findByIdAndDelete(id);
  }

  async getProductBySlug(slug: string) {
    return ProductModel.findOne({ "seo.slug": slug });
  }
}

export const productService = new ProductService();
