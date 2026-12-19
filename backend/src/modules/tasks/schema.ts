import { z } from "zod";
import { name, reference } from "../shared/schema";

export const taskSchema = z.object({
  projectId: reference,
  title: name,
  status: z.enum(["todo", "in_progress", "done"]).default("todo"),
});
export const commentSchema = z.object({ taskId: reference, body: z.string().trim().min(1).max(5000) });
