import { randomUUID } from "node:crypto";

export type Entity<T> = T & { id: string };

export class MemoryRepository<T extends object> {
  private records = new Map<string, Entity<T>>();

  list(): Entity<T>[] {
    return Array.from(this.records.values());
  }

  find(id: string): Entity<T> | undefined {
    return this.records.get(id);
  }

  create(data: T): Entity<T> {
    const record = { ...data, id: randomUUID() };
    this.records.set(record.id, record);
    return record;
  }

  update(id: string, data: T): Entity<T> | undefined {
    if (!this.records.has(id)) return undefined;
    const record = { ...data, id };
    this.records.set(id, record);
    return record;
  }

  remove(id: string): boolean {
    return this.records.delete(id);
  }
}
