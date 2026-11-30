export abstract class BaseRepository<T extends { id: string }> {
  protected abstract findAll(): T[];
  protected abstract findById(id: string): T | undefined;
  protected abstract create(data: Omit<T, 'id'>): T;

  getAll(): T[] {
    return this.findAll();
  }

  getById(id: string): T | undefined {
    return this.findById(id);
  }

  add(data: Omit<T, 'id'>): T {
    return this.create(data);
  }
}
