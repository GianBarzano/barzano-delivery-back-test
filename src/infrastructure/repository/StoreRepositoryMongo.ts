import { ObjectId } from "mongodb";
import { StoreRepository } from "../../application/repository/StoreRepository";
import { Store } from "../../domain/Store";
import { getMongoDb } from "../mongodb/mongoConnection";

type StoreDocument = Store & { _id?: ObjectId };

const COLLECTION_NAME = "stores";
let indexesReady: Promise<void> | undefined;

export class StoreRepositoryMongo implements StoreRepository {
  private async collection() {
    const db = await getMongoDb();
    return db.collection<StoreDocument>(COLLECTION_NAME);
  }

  private async ensureIndexes(): Promise<void> {
    if (!indexesReady) {
      indexesReady = (async () => {
        const collection = await this.collection();
        await collection.createIndex({ slug: 1 }, { unique: true });
      })();
    }

    await indexesReady;
  }

  private toStore(document: StoreDocument | null): Store | undefined {
    if (!document) {
      return;
    }

    const { _id, ...store } = document;
    return store;
  }

  async findById(id: string): Promise<Store | undefined> {
    await this.ensureIndexes();
    const collection = await this.collection();
    const document = await collection.findOne({ id });
    return this.toStore(document);
  }

  async findBySlug(slug: string): Promise<Store | undefined> {
    await this.ensureIndexes();
    const collection = await this.collection();
    const document = await collection.findOne({ slug });
    return this.toStore(document);
  }

  async create(store: Store): Promise<Store> {
    await this.ensureIndexes();
    const collection = await this.collection();
    const payload: StoreDocument = {
      ...store,
      id: store.id ?? new ObjectId().toHexString(),
    };

    await collection.insertOne(payload);
    return this.toStore(payload)!;
  }

  async update(store: Store): Promise<Store> {
    await this.ensureIndexes();
    const collection = await this.collection();
    await collection.updateOne({ id: store.id }, { $set: store });
    return store;
  }

  async clear(): Promise<void> {
    await this.ensureIndexes();
    const collection = await this.collection();
    await collection.deleteMany({});
  }
}
