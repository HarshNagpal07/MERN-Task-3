import mongoose, { Schema, Document } from 'mongoose';

/**
 * Alert document interface extending mongoose Document
 */
export interface IAlert extends Document {
  userId: string;
  cryptoId: string;
  cryptoSymbol: string;
  condition: 'above' | 'below';
  targetPrice: number;
  currentPrice?: number;
  isActive: boolean;
  triggeredAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Alert Schema for MongoDB
 * Stores user-defined price alerts for cryptocurrencies
 */
const AlertSchema: Schema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    cryptoId: {
      type: String,
      required: true,
      index: true,
    },
    cryptoSymbol: {
      type: String,
      required: true,
    },
    condition: {
      type: String,
      enum: ['above', 'below'],
      required: true,
    },
    targetPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    currentPrice: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    triggeredAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient queries
AlertSchema.index({ userId: 1, isActive: 1 });
AlertSchema.index({ cryptoId: 1, isActive: 1 });

export default mongoose.model<IAlert>('Alert', AlertSchema);

