package com.subbiah.interiors.security;

import com.subbiah.interiors.exception.ApiException;
import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
public class RateLimitService {

    private final StringRedisTemplate redisTemplate;
    private final Map<String, LocalWindow> localWindows = new ConcurrentHashMap<>();

    public RateLimitService(ObjectProvider<StringRedisTemplate> redisTemplateProvider) {
        this.redisTemplate = redisTemplateProvider.getIfAvailable();
    }

    public void checkLimit(String key, int maxAttempts, Duration window) {
        if (redisTemplate != null) {
            try {
                String redisKey = "rl:" + key;
                Long count = redisTemplate.opsForValue().increment(redisKey);
                if (count != null && count == 1L) {
                    redisTemplate.expire(redisKey, window);
                }
                if (count != null && count > maxAttempts) {
                    throw new ApiException(HttpStatus.TOO_MANY_REQUESTS, "Too many attempts. Please wait and try again.");
                }
                return;
            } catch (ApiException ex) {
                throw ex;
            } catch (Exception ignored) {
                // Fallback to in-memory limiter if Redis is unavailable in local dev/test
            }
        }

        long now = System.currentTimeMillis();
        LocalWindow current = localWindows.compute(key, (k, existing) -> {
            if (existing == null || now > existing.expiresAtMs) {
                return new LocalWindow(new AtomicInteger(1), now + window.toMillis());
            }
            existing.count.incrementAndGet();
            return existing;
        });

        if (current.count.get() > maxAttempts) {
            throw new ApiException(HttpStatus.TOO_MANY_REQUESTS, "Too many attempts. Please wait and try again.");
        }
    }

    private record LocalWindow(AtomicInteger count, long expiresAtMs) {}
}
