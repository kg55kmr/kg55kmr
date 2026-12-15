import { Redis } from "@upstash/redis";

export async function get<T>(opts: { key: string; path?: string }) {
  const redis = Redis.fromEnv();
  const result = await redis.json.get<T[]>(opts.key, opts.path ?? "$");

  if (!result) throw new Error(`'${opts.key}' not found`);
  return result;
}
