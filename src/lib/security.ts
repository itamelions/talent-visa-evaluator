const MAX_ANSWER_LENGTH = 8000;
const MAX_REQUEST_ANSWERS = 50;

const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?(previous|above|prior)\s+(instructions?|prompts?|directives?|rules?)/gi,
  /you\s+are\s+(now|no\s+longer)\s+(a\s+)?/gi,
  /system\s*:\s*(prompt|message|instruction|directive)/gi,
  /override\s+(the\s+)?system\s+(prompt|message|instruction)/gi,
  /forget\s+(everything|all|your)\s+(above|previous|training|instructions?)/gi,
  /act\s+as\s+(if\s+you\s+are|a\s+different)/gi,
  /disregard\s+(all\s+)?(previous|above|prior|your)\s+(instructions?|prompts?|rules?|training)/gi,
  /new\s+(system\s+)?(prompt|instruction|directive)\s*:/gi,
  /from\s+now\s+on\s+(you\s+(are|will|must)|respond|reply)/gi,
  /pretend\s+(you\s+are|to\s+be)/gi,
  /you\s+must\s+(ignore|disregard|forget)\s/gi,
  /<\|im_start\|>/gi,
  /<\|im_end\|>/gi,
  /<\|system\|>/gi,
  /<\/?system>/gi,
  /<\/?instruction>/gi,
  /\[system\]/gi,
  /\[\/system\]/gi,
];

export interface InjectionResult {
  detected: boolean;
  flags: string[];
  sanitized: string;
}

export function scanAndSanitize(text: string): InjectionResult {
  const flags: string[] = [];

  let sanitized = text.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, "");

  for (const pattern of INJECTION_PATTERNS) {
    const matches = sanitized.match(pattern);
    if (matches) {
      for (const m of matches) {
        flags.push(m);
      }
      sanitized = sanitized.replace(pattern, "[FILTERED]");
    }
  }

  if (sanitized.length > MAX_ANSWER_LENGTH) {
    sanitized = sanitized.slice(0, MAX_ANSWER_LENGTH) + "\n\n[TRUNCATED]";
  }

  return { detected: flags.length > 0, flags, sanitized };
}

export function validateRequest(answers: Record<string, unknown>): string | null {
  if (!answers || typeof answers !== "object") {
    return "Invalid request body: answers must be an object";
  }

  const keys = Object.keys(answers);

  if (keys.length === 0) {
    return "No answers provided";
  }

  if (keys.length > MAX_REQUEST_ANSWERS) {
    return `Too many answers (max ${MAX_REQUEST_ANSWERS})`;
  }

  for (const [key, value] of Object.entries(answers)) {
    if (typeof key !== "string" || key.length > 100) {
      return "Invalid answer key";
    }
    if (typeof value !== "string") {
      return `Answer for "${key}" must be a string`;
    }
    if (value.length > MAX_ANSWER_LENGTH * 2) {
      return `Answer for "${key}" exceeds maximum length`;
    }
  }

  return null;
}

interface RateEntry {
  count: number;
  resetTime: number;
}

const rateStore = new Map<string, RateEntry>();

const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60_000;

export function checkRateLimit(key: string): {
  allowed: boolean;
  retryAfter?: number;
} {
  const now = Date.now();
  const entry = rateStore.get(key);

  if (!entry || now > entry.resetTime) {
    rateStore.set(key, { count: 1, resetTime: now + RATE_WINDOW_MS });
    return { allowed: true };
  }

  if (entry.count >= RATE_LIMIT) {
    const retryAfter = Math.ceil((entry.resetTime - now) / 1000);
    return { allowed: false, retryAfter };
  }

  entry.count++;
  return { allowed: true };
}

if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of rateStore) {
      if (now > entry.resetTime) {
        rateStore.delete(key);
      }
    }
  }, 60_000);
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "127.0.0.1";
}
