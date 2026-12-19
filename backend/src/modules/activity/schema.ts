import { z } from "zod";
import { name, reference } from "../shared/schema";

export const activitySchema = z.object({
  message: name,
  resource: name,
  resourceId: reference,
  occurredAt: z.string(),
});
