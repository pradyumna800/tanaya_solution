import { HttpError } from "../middleware/errors";
import { MemoryRepository } from "../repositories/memory-repository";

export class ResourceService<T extends object> {
  constructor(
    private repository: MemoryRepository<T>,
    private hooks: {
      validate?: (data: T) => void;
      beforeRemove?: (id: string) => void;
      changed?: (id: string, action: "created" | "updated" | "deleted") => void;
    } = {},
  ) {}

  list() {
    return this.repository.list();
  }

  get(id: string) {
    const record = this.repository.find(id);
    if (!record) throw new HttpError(404, "Record not found.");
    return record;
  }

  create(data: T) {
    this.hooks.validate?.(data);
    const record = this.repository.create(data);
    this.hooks.changed?.(record.id, "created");
    return record;
  }

  update(id: string, data: T) {
    this.get(id);
    this.hooks.validate?.(data);
    const record = this.repository.update(id, data)!;
    this.hooks.changed?.(id, "updated");
    return record;
  }

  remove(id: string) {
    this.get(id);
    this.hooks.beforeRemove?.(id);
    this.repository.remove(id);
    this.hooks.changed?.(id, "deleted");
  }
}
