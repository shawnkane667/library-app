import { Storage } from './Storage';

export interface Identifiable {
  id: string;
}

export class Library<T extends Identifiable> {
  private items: T[];

  constructor(
    private readonly storage: Storage<T>,
    private readonly deserialize?: (plain: T) => T,
  ) {
    const loaded = storage.load();
    this.items = this.deserialize ? loaded.map(this.deserialize) : loaded;
  }

  public getAll(): T[] {
    return [...this.items];
  }

  public add(item: T): void {
    this.items.push(item);
    this.persist();
  }

  public remove(id: string): boolean {
    const initialLength = this.items.length;
    this.items = this.items.filter((item) => item.id !== id);
    const removed = this.items.length !== initialLength;
    if (removed) {
      this.persist();
    }
    return removed;
  }

  public findById(id: string): T | undefined {
    return this.items.find((item) => item.id === id);
  }

  public find(predicate: (item: T) => boolean): T[] {
    return this.items.filter(predicate);
  }

  public count(): number {
    return this.items.length;
  }

  public persist(): void {
    this.storage.save(this.items);
  }
}
