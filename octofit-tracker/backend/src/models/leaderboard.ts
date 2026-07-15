import { Schema, model } from 'mongoose';

const leaderboardSchema = new Schema(
  {
    rank: { type: Number, required: true, unique: true },
    teamName: { type: String, required: true },
    points: { type: Number, required: true },
    weeklyChange: { type: Number, required: true },
  },
  { timestamps: true },
);

export const LeaderboardModel = model('Leaderboard', leaderboardSchema);