import { router, publicProcedure } from "../trpc";
import { ResponseModel, FormModel } from "@form-builder/db";
import { z } from "zod";

export const responseRouter = router({
  submit: publicProcedure
    .meta({ openapi: { method: "POST", path: "/forms/{formId}/responses", tags: ["Responses"], summary: "Submit a response" } })
    .input(z.object({
      formId: z.string(),
      data: z.record(z.any()), // Basic dynamic map
    }))
    .output(z.object({ message: z.string(), responseId: z.string() }))
    .mutation(async ({ input }) => {
      // Very basic validation - ideally we should construct a dynamic Zod schema based on the fetched form
      const form = await FormModel.findById(input.formId);
      if (!form) throw new Error("Form not found");

      // High-throughput optimized ingestion: simply save the payload.
      // E.g., for extreme scale, we could push this to an SQS queue instead.
      const response = new ResponseModel({
        formId: input.formId,
        data: input.data,
      });
      
      await response.save();
      
      return { message: "Response recorded", responseId: response._id.toString() };
    }),
});
