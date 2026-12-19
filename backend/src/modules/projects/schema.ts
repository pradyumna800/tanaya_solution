import { z } from "zod";
import { name, reference } from "../shared/schema";

export const projectSchema = z.object({ organizationId: reference, name });
export const milestoneSchema = z.object({ projectId: reference, name, dueDate: z.string().date().optional() });
