export interface StorageService {
  savePublic(key: string, content: string): Promise<void>;
  savePrivate(key: string, content: string): Promise<void>;
}
