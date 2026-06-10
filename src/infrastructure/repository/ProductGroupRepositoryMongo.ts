import { ObjectId } from "mongodb";
import { ProductGroupRepository } from "../../application/repository/ProductGroupRepository";
import { ProductGroup } from "../../domain/ProductGroup";
import { getMongoDb } from "../mongodb/mongoConnection";

type ProductGroupDocument = ProductGroup & { _id?: ObjectId };

const COLLECTION_NAME = "productGroups";
let indexesReady: Promise<void> | undefined;

export class ProductGroupRepositoryMongo implements ProductGroupRepository {
  private async collection() {
    const db = await getMongoDb();
    return db.collection<ProductGroupDocument>(COLLECTION_NAME);
  }

  private async ensureIndexes(): Promise<void> {
    if (!indexesReady) {
      indexesReady = (async () => {
        const collection = await this.collection();
        await collection.createIndex({ storeId: 1, id: 1 }, { unique: true });
        await collection.createIndex({ storeId: 1, name: 1 }, { unique: true });
      })();
    }

    await indexesReady;
  }

  private toProductGroup(
    document: ProductGroupDocument | null
  ): ProductGroup | undefined {
    if (!document) {
      return;
    }

    const { _id, ...productGroup } = document;
    return productGroup;
  }

  async findById(
    storeId: string,
    id: string
  ): Promise<ProductGroup | undefined> {
    await this.ensureIndexes();
    const collection = await this.collection();
    const document = await collection.findOne({ storeId, id });
    return this.toProductGroup(document);
  }

  async findByName(
    storeId: string,
    name: string
  ): Promise<ProductGroup | undefined> {
    await this.ensureIndexes();
    const collection = await this.collection();
    const document = await collection.findOne({ storeId, name });
    return this.toProductGroup(document);
  }

  async findLast(storeId: string): Promise<ProductGroup | undefined> {
    await this.ensureIndexes();
    const collection = await this.collection();
    const document = await collection
      .find({ storeId })
      .sort({ order: -1 })
      .limit(1)
      .next();

    return this.toProductGroup(document ?? null);
  }

  async findAll(storeId: string): Promise<ProductGroup[]> {
    await this.ensureIndexes();
    const collection = await this.collection();
    const documents = await collection.find({ storeId }).sort({ order: 1 }).toArray();
    return documents.map((document) => this.toProductGroup(document)!).filter(Boolean);
  }

  async create(productGroup: ProductGroup): Promise<ProductGroup> {
    await this.ensureIndexes();
    const collection = await this.collection();
    const payload: ProductGroupDocument = {
      ...productGroup,
      id: productGroup.id ?? new ObjectId().toHexString(),
    };

    await collection.insertOne(payload);
    return this.toProductGroup(payload)!;
  }

  async update(productGroup: ProductGroup): Promise<ProductGroup> {
    await this.ensureIndexes();
    const collection = await this.collection();
    await collection.updateOne(
      { storeId: productGroup.storeId, id: productGroup.id },
      { $set: productGroup }
    );
    return productGroup;
  }

  async delete(storeId: string, id: string): Promise<void> {
    await this.ensureIndexes();
    const collection = await this.collection();
    await collection.deleteOne({ storeId, id });
  }

  async clear(): Promise<void> {
    await this.ensureIndexes();
    const collection = await this.collection();
    await collection.deleteMany({});
  }
}
