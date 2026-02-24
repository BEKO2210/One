import { redis } from "./redis";

export async function checkRateLimit(
  key: string,
  limit: number,
  windowSeconds: number
): Promise<{ success: boolean; limit: number; remaining: number; reset: number }> {
  const now = Math.floor(Date.now() / 1000);
  const windowStart = now - windowSeconds;

  // Remove old entries
  await redis.zremrangebyscore(key, 0, windowStart);

  // Count current entries
  const currentCount = await redis.zcard(key);

  if (currentCount >= limit) {
    const oldest = await redis.zrange(key, 0, 0, { withScores: true });
    const reset = oldest.length > 0 ? Math.ceil(oldest[1] as number) + windowSeconds : now + windowSeconds;
    
    return {
      success: false,
      limit,
      remaining: 0,
      reset,
    };
  }

  // Add current request
  await redis.zadd(key, { score: now, member: `${now}-${Math.random()}` });
  await redis.expire(key, windowSeconds);

  return {
    success: true,
    limit,
    remaining: limit - currentCount - 1,
    reset: now + windowSeconds,
  };
}

export async function checkUserRateLimit(
  userId: string,
  action: string,
  tier: string = "free"
): Promise<{ allowed: boolean; message?: string }> {
  const limits: Record<string, { requests: number; window: number }> = {
    free: { requests: 10, window: 60 }, // 10 requests per minute
    pro: { requests: 60, window: 60 },  // 60 requests per minute
    business: { requests: 300, window: 60 }, // 300 requests per minute
  };

  const limit = limits[tier] || limits.free;
  const key = `ratelimit:${userId}:${action}`;
  
  const result = await checkRateLimit(key, limit.requests, limit.window);
  
  if (!result.success) {
    const resetIn = result.reset - Math.floor(Date.now() / 1000);
    return {
      allowed: false,
      message: `Rate limit exceeded. Try again in ${resetIn} seconds.`,
    };
  }

  return { allowed: true };
}
