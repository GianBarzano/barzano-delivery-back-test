import { ObjectId } from "mongodb";
import { ProductRepository } from "../../application/repository/ProductRepository";
import { Product } from "../../domain/Product";
import { getMongoDb } from "../mongodb/mongoConnection";

type ProductDocument = Product & { _id?: ObjectId };

const COLLECTION_NAME = "products";
let indexesReady: Promise<void> | undefined;

export class ProductRepositoryMongo implements ProductRepository {
  private async collection() {
    const db = await getMongoDb();
    return db.collection<ProductDocument>(COLLECTION_NAME);
  }

  private async ensureIndexes(): Promise<void> {
    if (!indexesReady) {
      indexesReady = (async () => {
        const collection = await this.collection();
        await collection.createIndex({ storeId: 1, id: 1 }, { unique: true });
        await collection.createIndex(
          { storeId: 1, productGroupId: 1, name: 1 },
          { unique: true }
        );
      })();
    }

    await indexesReady;
  }

  private toProduct(document: ProductDocument | null): Product | undefined {
    if (!document) {
      return;
    }

    const { _id, ...product } = document;
    return product;
  }

  async findById(storeId: string, id: string): Promise<Product | undefined> {
    await this.ensureIndexes();
    const collection = await this.collection();
    const document = await collection.findOne({ storeId, id });
    return this.toProduct(document);
  }

  async findByName(
    storeId: string,
    productGroupId: string,
    name: string
  ): Promise<Product | undefined> {
    await this.ensureIndexes();
    const collection = await this.collection();
    const document = await collection.findOne({
      storeId,
      productGroupId,
      name,
    });
    return this.toProduct(document);
  }

  async findLast(
    storeId: string,
    productGroupId: string
  ): Promise<Product | undefined> {
    await this.ensureIndexes();
    const collection = await this.collection();
    const document = await collection
      .find({ storeId, productGroupId })
      .sort({ order: -1 })
      .limit(1)
      .next();

    return this.toProduct(document ?? null);
  }

  async findAll(storeId: string): Promise<Product[]> {
    await this.ensureIndexes();
    const collection = await this.collection();
    const documents = await collection
      .find({ storeId })
      .sort({ order: 1 })
      .toArray();

    return documents.map((document) => this.toProduct(document)!).filter(Boolean);
  }

  async create(product: Product): Promise<Product> {
    await this.ensureIndexes();
    const collection = await this.collection();
    const payload: ProductDocument = {
      ...product,
      id: product.id ?? new ObjectId().toHexString(),
    };

    await collection.insertOne(payload);
    return this.toProduct(payload)!;
  }

  async update(product: Product): Promise<Product> {
    await this.ensureIndexes();
    const collection = await this.collection();
    await collection.updateOne(
      { storeId: product.storeId, id: product.id },
      { $set: product }
    );
    return product;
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
