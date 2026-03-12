import { router, publicProcedure } from "../trpc";
import { UserModel } from "@form-builder/db";
import { z } from "zod";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const JWT_SECRET = process.env.JWT_SECRET || "super-secret-key";

export const authRouter = router({
  register: publicProcedure
    .meta({ openapi: { method: "POST", path: "/auth/register", tags: ["Auth"], summary: "Register a new user" } })
    .input(z.object({
      email: z.string().email(),
      name: z.string().min(2),
      password: z.string().min(6),
    }))
    .output(z.object({ message: z.string(), token: z.string() }))
    .mutation(async ({ input }) => {
      const existingUser = await UserModel.findOne({ email: input.email });
      if (existingUser) {
        throw new Error("User already exists");
      }

      const passwordHash = await bcrypt.hash(input.password, 10);

      const user = new UserModel({
        email: input.email,
        name: input.name,
        passwordHash,
      });

      await user.save();

      const token = jwt.sign({ id: user._id.toString(), email: user.email }, JWT_SECRET, { expiresIn: "7d" });

      return { message: "User registered successfully", token };
    }),

  login: publicProcedure
    .meta({ openapi: { method: "POST", path: "/auth/login", tags: ["Auth"], summary: "Login to get an access token" } })
    .input(z.object({
      email: z.string().email(),
      password: z.string(),
    }))
    .output(z.object({ message: z.string(), token: z.string() }))
    .mutation(async ({ input }) => {
      const user = await UserModel.findOne({ email: input.email });
      if (!user) {
        throw new Error("Invalid credentials");
      }

      const isValid = await bcrypt.compare(input.password, user.passwordHash);
      if (!isValid) {
        throw new Error("Invalid credentials");
      }

      const token = jwt.sign({ id: user._id.toString(), email: user.email }, JWT_SECRET, { expiresIn: "7d" });

      return { message: "Login successful", token };
    }),
});
