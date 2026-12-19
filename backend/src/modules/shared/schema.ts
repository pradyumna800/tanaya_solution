import { z } from "zod";

export const name = z.string().trim().min(1).max(160);
export const reference = z.string().uuid();
