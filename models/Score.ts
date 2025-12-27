import mongoose, { Schema, model, models } from 'mongoose';
import type { Language } from '@/types';

export interface IScore {
  _id?: string;
  userId: string;
  userName: string;
  userImage?: string;
  wpm: number;
  accuracy: number;
  language: Language;
  weightedScore: number;
  timestamp?: Date;
}

const ScoreSchema = new Schema<IScore>(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    userName: {
      type: String,
      required: true,
    },
    userImage: {
      type: String,
    },
    wpm: {
      type: Number,
      required: true,
    },
    accuracy: {
      type: Number,
      required: true,
    },
    language: {
      type: String,
      required: true,
      index: true,
    },
    weightedScore: {
      type: Number,
      required: true,
      index: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

ScoreSchema.index({ language: 1, weightedScore: -1 });
ScoreSchema.index({ userId: 1, timestamp: -1 });

export default models.Score || model<IScore>('Score', ScoreSchema);

