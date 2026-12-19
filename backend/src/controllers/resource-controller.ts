import { Router } from "express";
import { z } from "zod";
import { ResourceService } from "../services/resource-service";

export function createResourceController<T extends object>(
  schema: z.ZodType<T>,
  service: ResourceService<T>,
  readOnly = false,
) {
  const router = Router();
  router.get("/", (req, res) => {
    const query = z.object({
      page: z.coerce.number().int().min(1).default(1),
      limit: z.coerce.number().int().min(1).max(100).default(20),
      search: z.string().max(160).optional(),
      status: z.string().optional(),
      organizationId: z.string().uuid().optional(),
      projectId: z.string().uuid().optional(),
      taskId: z.string().uuid().optional(),
    }).parse(req.query);
    const { page, limit, search, ...filters } = query;
    const records = service.list().filter((record) => {
      const fields = record as Record<string, unknown>;
      const matchesFilters = Object.entries(filters).every(([key, value]) =>
        value === undefined || fields[key] === value
      );
      const matchesSearch = !search || ["name", "title", "body", "message", "email"].some((key) =>
        typeof fields[key] === "string" && (fields[key] as string).toLowerCase().includes(search.toLowerCase())
      );
      return matchesFilters && matchesSearch;
    });
    res.json({
      data: records.slice((page - 1) * limit, page * limit),
      meta: { page, limit, total: records.length },
    });
  });
  router.get("/:id", (req, res) => res.json({ data: service.get(req.params.id) }));
  if (!readOnly) {
    router.post("/", (req, res) => {
      const data = schema.parse(req.body);
      res.status(201).json({ data: service.create(data) });
    });
    router.patch("/:id", (req, res) => {
      const current = service.get(req.params.id);
      const patch = z.record(z.unknown()).parse(req.body);
      const data = schema.parse({ ...current, ...patch });
      res.json({ data: service.update(req.params.id, data) });
    });
    router.delete("/:id", (req, res) => {
      service.remove(req.params.id);
      res.status(204).end();
    });
  }
  return router;
}
