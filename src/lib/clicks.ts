import "server-only";
import { MongoClient } from "mongodb";

type ClickDoc = { _id: string; count: number };

// 개발 중 코드가 새로고침되어도 연결이 계속 늘어나지 않도록 하나만 재사용합니다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

function clicksCollection() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");

  globalForMongo.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  });
  return globalForMongo.mongoClient
    .db("linknamu")
    .collection<ClickDoc>("clicks");
}

export async function getClickCounts(): Promise<Record<string, number>> {
  const docs = await clicksCollection().find().toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}

export async function incrementClick(id: string): Promise<number> {
  const doc = await clicksCollection().findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  if (!doc) throw new Error("클릭 수를 저장하지 못했습니다.");
  return doc.count;
}
