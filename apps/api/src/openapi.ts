import { generateOpenApiDocument } from "trpc-openapi";
import { appRouter } from "./routers";

// Generate OpenAPI schema document
export const openApiDocument = generateOpenApiDocument(appRouter, {
  title: "Form Builder API",
  description: "OpenAPI compliant REST API built using tRPC for form building & response ingestion.",
  version: "1.0.0",
  baseUrl: "http://localhost:4000/api",
  tags: ["Auth", "Forms", "Responses"],
});

// Post-process to add security components
openApiDocument.components = openApiDocument.components || {};
openApiDocument.components.securitySchemes = {
  ...openApiDocument.components.securitySchemes,
  bearerAuth: {
    type: "http",
    scheme: "bearer",
    bearerFormat: "JWT",
  },
};
openApiDocument.security = [{ bearerAuth: [] }];
