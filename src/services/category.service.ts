import { CategoryModel, ICategory } from "@/src/models/category.model";

export class CategoryService {

  async createCategory(data: Partial<ICategory>) {
    return CategoryModel.create(data);
  }

  async getCategories() {
    return CategoryModel.find().lean();
  }

  async getCategoryById(id: string) {
    return CategoryModel.findById(id).lean();
  }

  async updateCategory(id: string, data: Partial<ICategory>) {
    return CategoryModel.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteCategory(id: string) {
    return CategoryModel.findByIdAndDelete(id);
  }
}

export const categoryService = new CategoryService();
