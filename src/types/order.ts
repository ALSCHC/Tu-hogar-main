export interface CreateOrderItem {
  product: string;
  quantity: number;
  attributes?: Record<string, any>;
}

export interface CreateOrderData {
  customer: string;
  items: CreateOrderItem[];
  tax?: number;
  discount?: number;
  notes?: string;

  shipping: {
    method: string;
    cost: number;
    status?: string;
    trackingNumber?: string;
  };

  payment: {
    method: string;
    status?: string;
    transactionId?: string;
    paidAt?: Date | null;
  };

  shippingAddress: Record<string, any>;
  billingAddress: Record<string, any>;
}
