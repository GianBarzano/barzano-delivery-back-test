import { ObjectId } from "mongodb";
import { UserRepository } from "../../application/repository/UserRepository";
import { User } from "../../domain/User";
import { getMongoDb } from "../mongodb/mongoConnection";

type UserDocument = User & { _id?: ObjectId };

const COLLECTION_NAME = "users";
let indexesReady: Promise<void> | undefined;

export class UserRepositoryMongo implements UserRepository {
  private async collection() {
    const db = await getMongoDb();
    return db.collection<UserDocument>(COLLECTION_NAME);
  }

  private async ensureIndexes(): Promise<void> {
    if (!indexesReady) {
      indexesReady = (async () => {
        const collection = await this.collection();
        await collection.createIndex({ username: 1 }, { unique: true });
      })();
    }

    await indexesReady;
  }

  private toUser(document: UserDocument | null): User | undefined {
    if (!document) {
      return;
    }

    const { _id, ...user } = document;
    return user;
  }

  async findByUsername(username: string): Promise<User | undefined> {
    await this.ensureIndexes();
    const collection = await this.collection();
    const document = await collection.findOne({ username });
    return this.toUser(document);
  }

  async create(user: User): Promise<User> {
    await this.ensureIndexes();
    const collection = await this.collection();
    const payload: UserDocument = {
      ...user,
      id: user.id ?? new ObjectId().toHexString(),
    };

    await collection.insertOne(payload);
    return this.toUser(payload)!;
  }

  async seed(user: User): Promise<User> {
    return this.create(user);
  }

  async clear(): Promise<void> {
    await this.ensureIndexes();
    const collection = await this.collection();
    await collection.deleteMany({});
  }
}
