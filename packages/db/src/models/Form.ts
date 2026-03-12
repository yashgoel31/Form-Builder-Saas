import mongoose, { Schema, Document } from "mongoose";

export interface IForm extends Document {
  title: string;
  description?: string;
  fields: any[]; // Using mixed type to allow flexible schemas defined by Zod
  workspaceId: string;
  createdAt: Date;
  updatedAt: Date;
}

const FormSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    fields: { type: Schema.Types.Mixed, default: [] },
    workspaceId: { type: String, required: true },
  },
  { timestamps: true }
);

export const FormModel = mongoose.model<IForm>("Form", FormSchema);
