import { Schema, ObjectId, Document, model } from "mongoose";

export interface IOrder extends Document {
  orderNumber: string;
  customer: ObjectId;

  items: {
    product: ObjectId;
    name: string;
    price: number;
    quantity: number;
    subtotal: number;
    attributes: Record<string, any>;   // ⬅ flexible
  }[];

  totals: {
    subtotal: number;
    shipping: number;
    tax: number;
    discount: number;
    total: number;
  };

  shippingAddress: Record<string, any>;
  billingAddress: Record<string, any>;

  payment: {
    method: string;
    status: string;
    transactionId: string;
    paidAt: Date | null;  // ⬅ tu service puede enviar null
  };

  shipping: {
    method: string;
    trackingNumber: string;
    status: string;
    cost: number;
  };

  status: string;
  notes?: string;
}

const OrderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: String, required: true, unique: true },

    customer: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    items: [
      {
        product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true },
        subtotal: { type: Number, required: true },
        attributes: { type: Object, default: {} }, // ⬅ flexible
      },
    ],

    totals: {
      subtotal: { type: Number, required: true },
      shipping: { type: Number, required: true },
      tax: { type: Number, required: true },
      discount: { type: Number, required: true },
      total: { type: Number, required: true },
    },

    shippingAddress: { type: Object, required: true },
    billingAddress: { type: Object, required: true },

    payment: {
      method: { type: String, required: true },
      status: { type: String, default: "pending" },
      transactionId: { type: String, default: "" },
      paidAt: { type: Date, default: null },
    },

    shipping: {
      method: { type: String, required: true },
      trackingNumber: { type: String, default: "" },
      status: {
        type: String,
        default: "preparing",
        enum: ["preparing", "on-route", "delivered"],
      },
      cost: { type: Number, required: true },
    },

    /** 👇 AJUSTADO A TU CONTROLLER */
    status: {
      type: String,
      enum: [
        "pendiente",
        "pagado",
        "procesando",
        "enviado",
        "completado",
        "cancelada",
      ],
      default: "pendiente",
    },

    notes: { type: String },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const OrderModel = model<IOrder>("Order", OrderSchema);
