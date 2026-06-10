import { Db, MongoClient } from "mongodb";

const MONGODB_URI =
  process.env.MONGODB_URI ??
  process.env.MONGO_URL ??
  "mongodb://root:root@localhost:27017/delivery?authSource=admin";

const MONGODB_DB_NAME = process.env.MONGODB_DB ?? "delivery";

let clientPromise: Promise<MongoClient> | undefined;
let clientInstance: MongoClient | undefined;

async function getClient(): Promise<MongoClient> {
  if (!clientPromise) {
    clientInstance = new MongoClient(MONGODB_URI);
    clientPromise = clientInstance.connect();
  }

  return clientPromise;
}

export async function getMongoDb(): Promise<Db> {
  const client = await getClient();
  return client.db(MONGODB_DB_NAME);
}

export async function closeMongoClient(): Promise<void> {
  if (clientInstance) {
    await clientInstance.close();
    clientInstance = undefined;
    clientPromise = undefined;
  }
}
