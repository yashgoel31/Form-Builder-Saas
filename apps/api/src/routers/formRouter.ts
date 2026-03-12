import { router, publicProcedure, protectedProcedure } from "../trpc";
import { FormModel } from "@form-builder/db";
import { FormSchema } from "@form-builder/schema";
import { z } from "zod";

export const formRouter = router({
  create: protectedProcedure
    .meta({ openapi: { method: "POST", path: "/forms", tags: ["Forms"], summary: "Create a new form", protect: true } })
    .input(FormSchema.omit({ id: true }))
    .output(z.object({ id: z.string(), message: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const form = new FormModel({
        ...input,
        workspaceId: input.workspaceId,
      });
      await form.save();
      return { id: form._id.toString(), message: "Form created successfully" };
    }),

  getById: publicProcedure
    .meta({ openapi: { method: "GET", path: "/forms/{id}", tags: ["Forms"], summary: "Get form by ID" } })
    .input(z.object({ id: z.string() }))
    .output(z.object({
      id: z.string(),
      title: z.string(),
      description: z.string().optional(),
      fields: z.array(z.any()),
    }))
    .query(async ({ input }) => {
      const form = await FormModel.findById(input.id);
      if (!form) {
        throw new Error("Form not found");
      }
      return {
        id: form._id.toString(),
        title: form.title,
        description: form.description,
        fields: form.fields,
      };
    }),
});
