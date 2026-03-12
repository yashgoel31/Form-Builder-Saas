import mongoose, { Schema, Document } from "mongoose";

export interface IResponse extends Document {
  formId: string;
  data: Record<string, any>; // The answers to the form questions
  submittedAt: Date;
}

const ResponseSchema = new Schema(
  {
    formId: { type: Schema.Types.ObjectId, ref: "Form", required: true },
    data: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: { createdAt: "submittedAt", updatedAt: false } }
);

export const ResponseModel = mongoose.model<IResponse>("Response", ResponseSchema);
