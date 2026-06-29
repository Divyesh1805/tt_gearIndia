import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProPlayer extends Document {
  name: string;
  slug: string;
  country: string;
  imageUrl: string;
  ranking: number;
  setup: {
    blade: mongoose.Types.ObjectId;
    forehandRubber: mongoose.Types.ObjectId;
    backhandRubber: mongoose.Types.ObjectId;
  };
  bio: string;
  playStyle: string;
  achievements: string[];
}

const ProPlayerSchema = new Schema<IProPlayer>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    country: { type: String, default: 'India' },
    imageUrl: { type: String, default: '' },
    ranking: { type: Number, required: true },
    setup: {
      blade: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
      forehandRubber: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
      backhandRubber: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    },
    bio: { type: String, default: '' },
    playStyle: { type: String, default: '' },
    achievements: [{ type: String }],
  },
  { timestamps: true }
);

const ProPlayer: Model<IProPlayer> =
  mongoose.models.ProPlayer ||
  mongoose.model<IProPlayer>('ProPlayer', ProPlayerSchema);

export default ProPlayer;
