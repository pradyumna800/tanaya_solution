import { Router } from "express";
import { z } from "zod";
import {
  organizationSchema, invitationSchema, teamSchema, projectSchema,
  milestoneSchema, taskSchema, commentSchema, activitySchema,
} from "./modules";
import { MemoryRepository } from "./repositories/memory-repository";
import { ResourceService } from "./services/resource-service";
import { createResourceController } from "./controllers/resource-controller";
import { HttpError } from "./middleware/errors";

const references: Record<string, Record<string, string>> = {
  invitations: { organizationId: "organizations" },
  teams: { organizationId: "organizations" },
  projects: { organizationId: "organizations" },
  milestones: { projectId: "projects" },
  tasks: { projectId: "projects" },
  comments: { taskId: "tasks" },
};

export function createApiRouter() {
  const router = Router();
  type Activity = z.infer<typeof activitySchema>;
  const activityRepository = new MemoryRepository<Activity>();
  const repositories = new Map<string, {
    find: (id: string) => object | undefined;
    list: () => object[];
  }>();
  function mount<T extends object>(path: string, schema: z.ZodType<T>, readOnly = false) {
    const repository = new MemoryRepository<T>();
    repositories.set(path, repository);
    const service = new ResourceService(repository, {
      validate(data) {
        const fields = data as Record<string, unknown>;
        for (const [field, target] of Object.entries(references[path] ?? {})) {
          if (!repositories.get(target)?.find(String(fields[field]))) {
            throw new HttpError(400, `${field} does not reference an existing record.`);
          }
        }
      },
      beforeRemove(id) {
        for (const [source, fields] of Object.entries(references)) {
          for (const [field, target] of Object.entries(fields)) {
            if (target === path && repositories.get(source)?.list().some(
              (record) => (record as Record<string, unknown>)[field] === id,
            )) {
              throw new HttpError(409, `Record is referenced by ${source}.`);
            }
          }
        }
      },
      changed(id, action) {
        activityRepository.create({
          message: `${path} ${action}`,
          resource: path,
          resourceId: id,
          occurredAt: new Date().toISOString(),
        });
      },
    });
    router.use(`/${path}`, createResourceController(schema, service, readOnly));
  }
  mount("organizations", organizationSchema);
  mount("invitations", invitationSchema);
  mount("teams", teamSchema);
  mount("projects", projectSchema);
  mount("milestones", milestoneSchema);
  mount("tasks", taskSchema);
  mount("comments", commentSchema);
  router.use("/activity", createResourceController(
    activitySchema, new ResourceService(activityRepository), true,
  ));
  return router;
}
