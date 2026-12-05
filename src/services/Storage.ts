export class Storage<T> {
  constructor(private readonly key: string) {}

  public save(data: T[]): void {
    try {
      window.localStorage.setItem(this.key, JSON.stringify(data));
    } catch (error) {
      console.error(`Storage: не вдалось зберегти дані за ключем "${this.key}"`, error);
    }
  }

  public load(): T[] {
    try {
      const raw = window.localStorage.getItem(this.key);
      return raw ? (JSON.parse(raw) as T[]) : [];
    } catch (error) {
      console.error(`Storage: не вдалось прочитати дані за ключем "${this.key}"`, error);
      return [];
    }
  }

  public remove(): void {
    window.localStorage.removeItem(this.key);
  }

  public static clearAll(): void {
    window.localStorage.clear();
  }
}
