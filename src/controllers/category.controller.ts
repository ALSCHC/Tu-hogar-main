import { categoryService } from "@/src/services/category.service";
import { ICategory } from "@/src/models/category.model";

export const categoryController = {

  async create(data: Partial<ICategory>) {
    return await categoryService.createCategory(data);
  },

  async getAll() {
    return await categoryService.getCategories();
  },

  async getById(id: string) {
    const category = await categoryService.getCategoryById(id);

    if (!category) {
      throw new Error("Categoría no encontrada");
    }

    return category;
  },

  async update(id: string, data: Partial<ICategory>) {
    const category = await categoryService.updateCategory(id, data);

    if (!category) {
      throw new Error("Categoría no encontrada");
    }

    return category;
  },

  async delete(id: string) {
    const deleted = await categoryService.deleteCategory(id);

    if (!deleted) {
      throw new Error("Categoría no encontrada");
    }

    return deleted;
  }
};
