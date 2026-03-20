// ═══════════════════════════════════════════════════════
// Rate Limiter — Anti-Ban Safety System
// ═══════════════════════════════════════════════════════

interface RateLimits {
  likes: number;
  comments: number;
  follows: number;
  unfollows: number;
  posts: number;
  dms: number;
}

// Platform-specific safe limits (per day)
const PLATFORM_LIMITS: Record<string, RateLimits> = {
  x: {
    likes: 300,
    comments: 80,
    follows: 400,
    unfollows: 400,
    posts: 25,
    dms: 50,
  },
  instagram: {
    likes: 200,
    comments: 40,
    follows: 60,
    unfollows: 60,
    posts: 10,
    dms: 30,
  },
  facebook: {
    likes: 200,
    comments: 30,
    follows: 30,
    unfollows: 30,
    posts: 15,
    dms: 20,
  },
  linkedin: {
    likes: 100,
    comments: 25,
    follows: 30,
    unfollows: 30,
    posts: 5,
    dms: 20,
  },
  youtube: {
    likes: 50,
    comments: 15,
    follows: 0,
    unfollows: 0,
    posts: 3,
    dms: 0,
  },
};

// Account age multipliers (new accounts get lower limits)
const AGE_MULTIPLIERS: Record<string, number> = {
  new: 0.3,    // < 30 days
  young: 0.6,  // 30-90 days
  mature: 1.0, // 90+ days
};

export class RateLimiter {
  private platform: string;
  private accountAgeDays: number;
  private customLimits: Partial<RateLimits>;

  constructor(
    platform: string,
    accountAgeDays: number = 90,
    customLimits: Partial<RateLimits> = {}
  ) {
    this.platform = platform;
    this.accountAgeDays = accountAgeDays;
    this.customLimits = customLimits;
  }

  private getAgeMultiplier(): number {
    if (this.accountAgeDays < 30) return AGE_MULTIPLIERS.new;
    if (this.accountAgeDays < 90) return AGE_MULTIPLIERS.young;
    return AGE_MULTIPLIERS.mature;
  }

  getDailyLimit(action: keyof RateLimits): number {
    const base = PLATFORM_LIMITS[this.platform]?.[action] ?? 50;
    const multiplier = this.getAgeMultiplier();
    const custom = this.customLimits[action];

    if (custom) return Math.min(custom, Math.floor(base * multiplier));
    return Math.floor(base * multiplier);
  }

  getDelayBetweenActions(): number {
    // Random delay between 30 seconds and 5 minutes
    const min = 30;
    const max = 300;
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  shouldTakeBreak(actionsToday: number, dailyLimit: number): boolean {
    // Take a break if we've done more than 50% in one session
    return actionsToday > dailyLimit * 0.5;
  }

  getBreakDuration(): number {
    // Random break between 1-3 hours
    const min = 3600;
    const max = 10800;
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  isActiveHour(hour: number, startHour: number = 8, endHour: number = 22): boolean {
    return hour >= startHour && hour <= endHour;
  }

  getLimitsSummary(): RateLimits & { multiplier: number } {
    const multiplier = this.getAgeMultiplier();
    return {
      multiplier,
      likes: this.getDailyLimit("likes"),
      comments: this.getDailyLimit("comments"),
      follows: this.getDailyLimit("follows"),
      unfollows: this.getDailyLimit("unfollows"),
      posts: this.getDailyLimit("posts"),
      dms: this.getDailyLimit("dms"),
    };
  }
}

// Usage:
// const limiter = new RateLimiter("x", 45); // X account, 45 days old
// const likeLimit = limiter.getDailyLimit("likes"); // ~180 likes/day
// const delay = limiter.getDelayBetweenActions(); // random 30s-5min
