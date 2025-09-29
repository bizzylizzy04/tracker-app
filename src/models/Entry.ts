import { Schema, model, models, InferSchemaType } from "mongoose";

const EntrySchema = new Schema(
  {
    habitId: { type: Schema.Types.ObjectId, ref: "Habit", required: true },
    userId:  { type: String, index: true, required: true }, // duplicates for faster queries
    date:    { type: Date, required: true },                // counts for this local day
    value:   { type: Number, required: true },              // e.g., 8 (oz) or 500 (steps)
    notes:   { type: String },
    source:  { type: String, enum: ["manual", "import", "api"], default: "manual" },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

// query recent entries per user quickly
EntrySchema.index({ userId: 1, date: -1 });
// query entries for a habit by date quickly
EntrySchema.index({ habitId: 1, date: -1 });

export type EntryDoc = InferSchemaType<typeof EntrySchema>;
export default models.Entry || model("Entry", EntrySchema);
