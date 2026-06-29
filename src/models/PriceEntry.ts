import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPriceEntry extends Document {
  productId: mongoose.Types.ObjectId;
  store: 'topspin' | 'tt-empire' | 'tt-lover' | 'wott';
  storeName: string;
  storeUrl: string;
  price: number;
  currency: 'INR';
  inStock: boolean;
  buyUrl: string;
  scrapedAt: Date;
}

const PriceEntrySchema = new Schema<IPriceEntry>({
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  store: {
    type: String,
    enum: ['topspin', 'tt-empire', 'tt-lover', 'wott'],
    required: true,
  },
  storeName: { type: String, required: true },
  storeUrl: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  currency: { type: String, default: 'INR' },
  inStock: { type: Boolean, default: true },
  buyUrl: { type: String, required: true },
  scrapedAt: { type: Date, default: Date.now },
});

// Compound index: one price entry per product per store (upsert key)
PriceEntrySchema.index({ productId: 1, store: 1 }, { unique: true });

const PriceEntry: Model<IPriceEntry> =
  mongoose.models.PriceEntry ||
  mongoose.model<IPriceEntry>('PriceEntry', PriceEntrySchema);

export default PriceEntry;
