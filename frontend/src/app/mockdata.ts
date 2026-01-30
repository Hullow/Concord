import { Message } from "@/types/chat";
import { Server, ServerMember } from "@/types/server";

export const mockMessages: Message[] = [
  {
    id: "m-1",
    author: "Facoleur",
    authorAvatarUrl: "https://github.com/shadcn.png",
    content: "Morning team! Here's the plan for today.",
    createdAt: new Date("2026-01-29T08:42:00Z"),
  },
  {
    id: "m-1",
    author: "Facoleur",
    authorAvatarUrl: "https://github.com/shadcn.png",
    content: "Morning team! Here's the plan for today.",
    createdAt: new Date("2026-01-29T08:42:00Z"),
  },
  {
    id: "m-1",
    author: "Facoleur",
    authorAvatarUrl: "https://github.com/shadcn.png",
    content: "Morning team! Here's the plan for today.",
    createdAt: new Date("2026-01-29T08:42:00Z"),
  },
  {
    id: "m-1",
    author: "Facoleur",
    authorAvatarUrl: "https://github.com/shadcn.png",
    content: "Morning team! Here's the plan for today.",
    createdAt: new Date("2026-01-29T08:42:00Z"),
  },
  {
    id: "m-2",
    author: "Facoleur",
    authorAvatarUrl: "https://github.com/shadcn.png",
    content: "I'll drop the docs link after standup.",
    createdAt: new Date("2026-01-29T08:42:30Z"),
  },
  {
    id: "m-3",
    author: "Ari",
    authorAvatarUrl: "https://github.com/vercel.png",
    content: "Thanks! I can review the chat layout.",
    createdAt: new Date("2026-01-29T08:43:10Z"),
  },
  {
    id: "m-4",
    author: "Milo",
    authorAvatarUrl: "https://github.com/tailwindlabs.png",
    content: "Anyone up for a quick design sync at 10:00?",
    createdAt: new Date("2026-01-29T08:44:02Z"),
  },
  {
    id: "m-5",
    author: "Milo",
    authorAvatarUrl: "https://github.com/tailwindlabs.png",
    content: "I can prep the agenda if needed.",
    createdAt: new Date("2026-01-29T08:44:21Z"),
  },
  {
    id: "m-5",
    author: "Jun",
    authorAvatarUrl: "https://github.com/gaearon.png",
    content: "I'm in. Let's cover sidebar states and avatars.",
    createdAt: new Date("2026-01-29T08:45:05Z"),
  },
  {
    id: "m-6",
    author: "Facoleur",
    authorAvatarUrl: "https://github.com/shadcn.png",
    content: "Perfect. I'll open a checklist thread.",
    createdAt: new Date("2026-01-29T08:46:18Z"),
  },
  {
    id: "m-7",
    author: "Ari",
    authorAvatarUrl: "https://github.com/vercel.png",
    content: "Added UI mock notes to the drive.",
    createdAt: new Date("2026-01-29T08:47:02Z"),
  },
];

export const mockServers = [
  {
    serverName: "Concord Labs",
    onlineCount: 28,
    logoUrl: "https://github.com/vercel.png",
  },
  {
    serverName: "Design Ops",
    onlineCount: 13,
    logoUrl: "https://github.com/tailwindlabs.png",
  },
  {
    serverName: "Frontend Guild",
    onlineCount: 7,
  },
  {
    serverName: "Night Owls",
    onlineCount: 3,
  },
];

export const mockServerMembers: ServerMember[] = [
  {
    username: "Facoleur",
    avatarUrl: "https://github.com/shadcn.png",
    status: "online",
    role: "owner",
  },
  {
    username: "Ari",
    avatarUrl: "https://github.com/vercel.png",
    status: "online",
    role: "admin",
  },
  {
    username: "Milo",
    avatarUrl: "https://github.com/tailwindlabs.png",
    status: "offline",
    role: "member",
  },
  {
    username: "Jun",
    avatarUrl: "https://github.com/gaearon.png",
    status: "online",
    role: "member",
  },
];

export const mockServer: Server = {
  serverId: "alpha-1",
  serverName: "Concord Labs",
  voiceChannels: [
    {
      id: "voice-1",
      name: "Sprint Room",
      users: [
        {
          username: "Facoleur",
          avatarUrl: "https://github.com/shadcn.png",
          status: "online",
          role: "owner",
        },
        {
          username: "Ari",
          avatarUrl: "https://github.com/vercel.png",
          status: "online",
          role: "admin",
        },
      ],
    },
    {
      id: "voice-2",
      name: "Design Corner",
      users: [
        {
          username: "Milo",
          avatarUrl: "https://github.com/tailwindlabs.png",
          status: "offline",
          role: "member",
        },
      ],
    },
    {
      id: "voice-3",
      name: "Lounge",
      users: [],
    },
  ],
  textChannels: [
    {
      id: "text-1",
      name: "announcements",
      users: [],
    },
    {
      id: "text-2",
      name: "general",
      users: [],
    },
    {
      id: "text-3",
      name: "design",
      users: [],
    },
  ],
  members: [
    {
      username: "Facoleur",
      avatarUrl: "https://github.com/shadcn.png",
      status: "online",
      role: "owner",
    },
    {
      username: "Ari",
      avatarUrl: "https://github.com/vercel.png",
      status: "online",
      role: "admin",
    },
    {
      username: "Milo",
      avatarUrl: "https://github.com/tailwindlabs.png",
      status: "offline",
      role: "member",
    },
  ],
};
