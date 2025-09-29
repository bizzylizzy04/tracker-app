import { Schema, model, models, InferSchemaType } from "mongoose";

const HabitSchema = new Schema(
  {
    userId: { type: String, index: true, required: true }, // e.g., session.user.email
    type: {
      type: String,
      enum: ["water", "stand", "walk", "sleep", "custom"],
      required: true,
    },
    title: { type: String, required: true },  // display name
    unit: { type: String, required: true },   // "oz" | "hr" | "steps" | "h"
    goalPerDay: { type: Number, required: true }, // e.g., 80
    isActive: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

// helpful compound index for list screens
HabitSchema.index({ userId: 1, createdAt: -1 });

export type HabitDoc = InferSchemaType<typeof HabitSchema>;
export default models.Habit || model("Habit", HabitSchema);
