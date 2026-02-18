export const queryKeys = {
  messages: {
    all: (channelId: string) => ["messages", channelId] as const,
    infinite: (channelId: string) =>
      ["messages", channelId, "infinite"] as const,
  },
  servers: {
    all: () => ["servers"] as const,
    detail: (id: string) => ["servers", id] as const,
    channels: (id: string) => ["servers", id, "channels"] as const,
  },
  dms: {
    all: () => ["dms"] as const,
    detail: (id: string) => ["dms", id] as const,
  },
  friends: {
    all: () => ["friends"] as const,
    pending: () => ["friends", "pending"] as const,
  },
  user: {
    me: () => ["user", "me"] as const,
  },
};
