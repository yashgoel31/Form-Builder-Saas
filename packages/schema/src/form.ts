import { z } from "zod";

export const FieldTypeSchema = z.enum(["text", "number", "email", "checkbox", "radio", "select"]);

export const FormFieldSchema = z.object({
  id: z.string(),
  type: FieldTypeSchema,
  label: z.string(),
  required: z.boolean().default(false),
  options: z.array(z.string()).optional(), // For radio/select
});

export const FormSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  fields: z.array(FormFieldSchema),
  workspaceId: z.string(),
});

export type FormType = z.infer<typeof FormSchema>;
export type FormFieldType = z.infer<typeof FormFieldSchema>;
