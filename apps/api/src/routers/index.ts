import { router } from "../trpc";
import { formRouter } from "./formRouter";
import { responseRouter } from "./responseRouter";
import { authRouter } from "./authRouter";

export const appRouter = router({
  auth: authRouter,
  forms: formRouter,
  responses: responseRouter,
});

export type AppRouter = typeof appRouter;
