import { StorageService } from "../../application/service/StorageService";

export class NoopStorageService implements StorageService {
  async savePublic(_key: string, _content: string): Promise<void> {
    return;
  }

  async savePrivate(_key: string, _content: string): Promise<void> {
    return;
  }
}
