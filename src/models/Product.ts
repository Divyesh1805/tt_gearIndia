import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProduct extends Document {
  slug: string;
  name: string;
  category: 'blade' | 'rubber';
  brand: string;
  imageUrl: string;
  aliases: string[];
  specs: {
    speed?: number;
    spin?: number;
    control?: number;
    hardness?: string;
    type?: string;
  };
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, enum: ['blade', 'rubber'], required: true },
    brand: { type: String, required: true },
    imageUrl: { type: String, default: '' },
    aliases: [{ type: String }],
    specs: {
      speed: { type: Number, min: 1, max: 10 },
      spin: { type: Number, min: 1, max: 10 },
      control: { type: Number, min: 1, max: 10 },
      hardness: { type: String },
      type: { type: String },
    },
    isBestseller: { type: Boolean, default: false },
    description: { type: String },
  },
  { timestamps: true }
);

// Index for fast search
ProductSchema.index({ name: 'text', brand: 'text', aliases: 'text' });

const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default Product;
