import { ReviewService } from "@/src/services/review.service";

export const reviewController = {
  
  async create(data: any) {
    if (!data.product || !data.user || !data.rating) {
      throw new Error("Product, user y rating son obligatorios");
    }

    return await ReviewService.createReview(data);
  },

  async getByProduct(productId: string) {
    return await ReviewService.getReviewsByProduct(productId);
  },

  async updateStatus(reviewId: string, status: "approved" | "rejected") {
    const updated = await ReviewService.updateReviewStatus(reviewId, status);

    if (!updated) {
      throw new Error("Review no encontrada");
    }

    return updated;
  }
};
