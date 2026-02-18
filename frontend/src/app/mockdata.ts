import { Message } from "@/types/chat";
import { DirectMessage } from "@/types/dm";
import { Friend, FriendProfile, PendingRequest } from "@/types/friend";
import {
  ServerMember,
  ServerWithChannels,
  ServerWithCount,
  ServerWithMembers,
} from "@/types/server";
import { SettingSection } from "@/types/settings";
import { UserControlPanelSetup } from "@/types/user";
import { VoiceParticipant } from "@/types/voice-panel";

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

export const mockServers: ServerWithCount[] = [
  {
    serverId: "server-2",
    serverName: "Design Ops",
    onlineCount: 13,
    membersCount: 100,
    description: "This is a description of the server",
    logoUrl: "https://github.com/tailwindlabs.png",
  },
  {
    serverId: "server-2",
    serverName: "Design Ops",
    onlineCount: 13,
    membersCount: 100,
    description: "This is a description of the server",
    logoUrl: "https://github.com/tailwindlabs.png",
  },
  {
    serverId: "server-2",
    serverName: "Design Ops",
    onlineCount: 13,
    membersCount: 100,
    description: "This is a description of the server",
    logoUrl: "https://github.com/tailwindlabs.png",
  },
  {
    serverId: "server-2",
    serverName: "Design Ops",
    onlineCount: 13,
    membersCount: 100,
    description: "This is a description of the server",
    logoUrl: "https://github.com/tailwindlabs.png",
  },
  {
    serverId: "server-2",
    serverName: "Design Ops",
    onlineCount: 13,
    membersCount: 100,
    description: "This is a description of the server",
    logoUrl: "https://github.com/tailwindlabs.png",
  },
  {
    serverId: "server-2",
    serverName: "Design Ops",
    onlineCount: 13,
    membersCount: 100,
    description: "This is a description of the server",
    logoUrl: "https://github.com/tailwindlabs.png",
  },
  {
    serverId: "server-2",
    serverName: "Design Ops",
    onlineCount: 13,
    membersCount: 100,
    description: "This is a description of the server",
    logoUrl: "https://github.com/tailwindlabs.png",
  },
  {
    serverId: "server-2",
    serverName: "Design Ops",
    onlineCount: 13,
    membersCount: 100,
    description: "This is a description of the server",
    logoUrl: "https://github.com/tailwindlabs.png",
  },
  {
    serverId: "server-2",
    serverName: "Design Ops",
    onlineCount: 13,
    membersCount: 100,
    description: "This is a description of the server",
    logoUrl: "https://github.com/tailwindlabs.png",
  },
  {
    serverId: "server-2",
    serverName: "Design Ops",
    onlineCount: 13,
    membersCount: 100,
    description: "This is a description of the server",
    logoUrl: "https://github.com/tailwindlabs.png",
  },
  {
    serverId: "server-2",
    serverName: "Design Ops",
    onlineCount: 13,
    membersCount: 100,
    description: "This is a description of the server",
    logoUrl: "https://github.com/tailwindlabs.png",
  },
  {
    serverId: "server-2",
    serverName: "Design Ops",
    onlineCount: 13,
    membersCount: 100,
    description: "This is a description of the server",
    logoUrl: "https://github.com/tailwindlabs.png",
  },
  {
    serverId: "server-2",
    serverName: "Design Ops",
    onlineCount: 13,
    membersCount: 100,
    description: "This is a description of the server",
    logoUrl: "https://github.com/tailwindlabs.png",
  },
  {
    serverId: "server-3",
    serverName: "Frontend Guild",
    onlineCount: 7,
    description: "This is a description of the server",
    membersCount: 100,
  },
  {
    serverId: "server-4",
    serverName: "Night Owls",
    onlineCount: 3,
    description: "This is a description of the server",
    membersCount: 100,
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

export const mockServer: ServerWithChannels & ServerWithMembers = {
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

export const mockFriends: Friend[] = [
  {
    id: "1",
    displayName: "Marline",
    username: "mjacmard0",
    avatarUrl: "http://pen.io/suspendisse/potenti/cras.jpg",
    status: "offline",
  },
  {
    id: "1",
    displayName: "Marline",
    username: "mjacmard0",
    avatarUrl: "http://pen.io/suspendisse/potenti/cras.jpg",
    status: "offline",
  },
  {
    id: "1",
    displayName: "Marline",
    username: "mjacmard0",
    avatarUrl: "http://pen.io/suspendisse/potenti/cras.jpg",
    status: "offline",
  },
  {
    id: "1",
    displayName: "Marline",
    username: "mjacmard0",
    avatarUrl: "http://pen.io/suspendisse/potenti/cras.jpg",
    status: "offline",
  },
  {
    id: "1",
    displayName: "Marline",
    username: "mjacmard0",
    avatarUrl: "http://pen.io/suspendisse/potenti/cras.jpg",
    status: "offline",
  },
  {
    id: "1",
    displayName: "Marline",
    username: "mjacmard0",
    avatarUrl: "http://pen.io/suspendisse/potenti/cras.jpg",
    status: "offline",
  },
  {
    id: "1",
    displayName: "Marline",
    username: "mjacmard0",
    avatarUrl: "http://pen.io/suspendisse/potenti/cras.jpg",
    status: "offline",
  },
  {
    id: "1",
    displayName: "Marline",
    username: "mjacmard0",
    avatarUrl: "http://pen.io/suspendisse/potenti/cras.jpg",
    status: "offline",
  },
  {
    id: "1",
    displayName: "Marline",
    username: "mjacmard0",
    avatarUrl: "http://pen.io/suspendisse/potenti/cras.jpg",
    status: "offline",
  },
  {
    id: "1",
    displayName: "Marline",
    username: "mjacmard0",
    avatarUrl: "http://pen.io/suspendisse/potenti/cras.jpg",
    status: "offline",
  },
  {
    id: "2",
    displayName: "Feodor",
    username: "fmcclancy1",
    avatarUrl: "https://wikipedia.org/risus/auctor/sed/tristique/in.xml",
    status: "offline",
  },
  {
    id: "3",
    displayName: "Lindie",
    username: "lburress2",
    avatarUrl: "http://salon.com/nulla/ac/enim/in/tempor.png",
    status: "offline",
  },
  {
    id: "4",
    displayName: "Angela",
    username: "ajankin3",
    avatarUrl: "https://google.co.jp/etiam/faucibus.jpg",
    status: "online",
  },
  {
    id: "5",
    displayName: "Malva",
    username: "mtomini4",
    avatarUrl: "https://wisc.edu/mi/pede/malesuada/in.jsp",
    status: "online",
  },
  {
    id: "150",
    displayName: "Desiri",
    username: "dpordall45",
    avatarUrl:
      "http://addtoany.com/platea/dictumst/etiam/faucibus/cursus/urna/ut.jsp",
    status: "online",
  },
];

export const mockFriendProfile: FriendProfile = {
  username: "facoleur",
  avatarUrl: "https://github.com/shadcn.png",
  status: "online",
  displayName: "Facoleur",
  bio: "I am a software engineer",
};

export const mockVoiceParticipants: VoiceParticipant[] = [
  {
    username: "facoleur!",
    avatarUrl: "https://github.com/shadcn.png",
    isSpeaking: true,
  },
  {
    username: "facoleur!",
    avatarUrl: "https://github.com/shadcn.png",
    isSpeaking: true,
  },

  {
    username: "facoleur!",
    avatarUrl: "https://github.com/shadcn.png",
    isSpeaking: true,
  },

  {
    username: "facoleur!",
    avatarUrl: "https://github.com/shadcn.png",
    isSpeaking: true,
  },

  {
    username: "facoleur!",
    avatarUrl: "https://github.com/shadcn.png",
    isSpeaking: true,
  },

  {
    username: "facoleur!",
    avatarUrl: "https://github.com/shadcn.png",
    isSpeaking: true,
  },
];

export const mockDms: DirectMessage[] = [
  {
    id: "dm-1",
    recipientId: 1,
    recipientDisplayName: "Marline",
    recipientUsername: "mjacmard0",
    recipientAvatarUrl: "https://github.com/vercel.png",
    recipientStatus: "online",
    lastMessagePreview: "Hey! How's the project going?",
    lastMessageAt: new Date("2026-01-30T14:30:00Z"),
    unreadCount: 2,
  },
  {
    id: "dm-1",
    recipientId: 1,
    recipientDisplayName: "Marline",
    recipientUsername: "mjacmard0",
    recipientAvatarUrl: "https://github.com/vercel.png",
    recipientStatus: "online",
    lastMessagePreview: "Hey! How's the project going?",
    lastMessageAt: new Date("2026-01-30T14:30:00Z"),
    unreadCount: 2,
  },
  {
    id: "dm-1",
    recipientId: 1,
    recipientDisplayName: "Marline",
    recipientUsername: "mjacmard0",
    recipientAvatarUrl: "https://github.com/vercel.png",
    recipientStatus: "online",
    lastMessagePreview: "Hey! How's the project going?",
    lastMessageAt: new Date("2026-01-30T14:30:00Z"),
    unreadCount: 2,
  },
  {
    id: "dm-1",
    recipientId: 1,
    recipientDisplayName: "Marline",
    recipientUsername: "mjacmard0",
    recipientAvatarUrl: "https://github.com/vercel.png",
    recipientStatus: "online",
    lastMessagePreview: "Hey! How's the project going?",
    lastMessageAt: new Date("2026-01-30T14:30:00Z"),
    unreadCount: 2,
  },
  {
    id: "dm-2",
    recipientId: 2,
    recipientDisplayName: "Feodor",
    recipientUsername: "fmcclancy1",
    recipientAvatarUrl: "https://github.com/tailwindlabs.png",
    recipientStatus: "offline",
    lastMessagePreview: "Let me know when you're free",
    lastMessageAt: new Date("2026-01-30T10:15:00Z"),
  },
  {
    id: "dm-3",
    recipientId: 3,
    recipientDisplayName: "Lindie",
    recipientUsername: "lburress2",
    recipientAvatarUrl: "https://github.com/gaearon.png",
    recipientStatus: "online",
    lastMessagePreview: "Thanks for the help!",
    lastMessageAt: new Date("2026-01-29T18:45:00Z"),
  },
  {
    id: "dm-4",
    recipientId: 4,
    recipientDisplayName: "Angela",
    recipientUsername: "ajankin3",
    recipientAvatarUrl: "https://github.com/shadcn.png",
    recipientStatus: "online",
  },
  {
    id: "dm-4",
    recipientId: 4,
    recipientDisplayName: "Angela",
    recipientUsername: "ajankin3",
    recipientAvatarUrl: "https://github.com/shadcn.png",
    recipientStatus: "online",
  },
  {
    id: "dm-4",
    recipientId: 4,
    recipientDisplayName: "Angela",
    recipientUsername: "ajankin3",
    recipientAvatarUrl: "https://github.com/shadcn.png",
    recipientStatus: "online",
  },
  {
    id: "dm-4",
    recipientId: 4,
    recipientDisplayName: "Angela",
    recipientUsername: "ajankin3",
    recipientAvatarUrl: "https://github.com/shadcn.png",
    recipientStatus: "online",
  },
  {
    id: "dm-4",
    recipientId: 4,
    recipientDisplayName: "Angela",
    recipientUsername: "ajankin3",
    recipientAvatarUrl: "https://github.com/shadcn.png",
    recipientStatus: "online",
  },
  {
    id: "dm-4",
    recipientId: 4,
    recipientDisplayName: "Angela",
    recipientUsername: "ajankin3",
    recipientAvatarUrl: "https://github.com/shadcn.png",
    recipientStatus: "online",
  },
  {
    id: "dm-4",
    recipientId: 4,
    recipientDisplayName: "Angela",
    recipientUsername: "ajankin3",
    recipientAvatarUrl: "https://github.com/shadcn.png",
    recipientStatus: "online",
  },
  {
    id: "dm-5",
    recipientId: 5,
    recipientDisplayName: "Malva",
    recipientUsername: "mtomini4",
    recipientAvatarUrl: "https://github.com/kentcdodds.png",
    recipientStatus: "offline",
    lastMessagePreview: "See you tomorrow!",
    lastMessageAt: new Date("2026-01-28T09:00:00Z"),
  },
];

export const mockPendingRequests: PendingRequest[] = [
  {
    id: "pending-request-1",
    displayName: "Marline",
    username: "mjacmard0",
    avatarUrl: "https://github.com/vercel.png",
    status: "online",
    direction: "received",
  },
  {
    id: "pending-request-1",
    displayName: "Marline",
    username: "mjacmard0",
    avatarUrl: "https://github.com/vercel.png",
    status: "online",
    direction: "received",
  },
  {
    id: "pending-request-1",
    displayName: "Marline",
    username: "mjacmard0",
    avatarUrl: "https://github.com/vercel.png",
    status: "online",
    direction: "received",
  },
  {
    id: "pending-request-1",
    displayName: "Marline",
    username: "mjacmard0",
    avatarUrl: "https://github.com/vercel.png",
    status: "online",
    direction: "received",
  },
  {
    id: "pending-request-1",
    displayName: "Marline",
    username: "mjacmard0",
    avatarUrl: "https://github.com/vercel.png",
    status: "online",
    direction: "received",
  },
  {
    id: "pending-request-2",
    displayName: "Feodor",
    username: "fmcclancy1",
    avatarUrl: "https://github.com/tailwindlabs.png",
    status: "offline",
    direction: "received",
  },
  {
    id: "pending-request-3",
    displayName: "Jun",
    username: "jundev",
    avatarUrl: "https://github.com/gaearon.png",
    status: "online",
    direction: "sent",
  },
  {
    id: "pending-request-4",
    displayName: "Kai",
    username: "kaidesign",
    avatarUrl: "https://github.com/shadcn.png",
    status: "offline",
    direction: "sent",
  },
];

export const mockSetup: UserControlPanelSetup = {
  isMicrophoneMuted: false,
  isHeadphonesMuted: false,
  isInVoiceChannel: false,
};

export const mockSettings: SettingSection = {
  id: "account",
  title: "Account",
  rows: [
    {
      id: "email",
      label: "Email",
      value: "email@email.com",
      modal: {
        title: "Change email",
        type: "email",
      },
    },
    {
      id: "displayName",
      label: "Display name",
      value: "Facoleur",
      modal: {
        title: "Change display name",
        type: "text",
      },
    },
    {
      id: "password",
      label: "Password",
      value: "••••••••",
      display: "••••••••",
      modal: {
        title: "Change password",
        type: "password",
      },
    },
    {
      id: "language",
      label: "Language",
      value: "en",
      modal: {
        title: "Change language",
        type: "select",
        options: [
          { label: "English", value: "en" },
          { label: "Français", value: "fr" },
        ],
      },
    },
    {
      id: "deleteAccount",
      label: "Delete account",
      value: "",
      modal: {
        title: "Delete account",
        type: "confirm",
        danger: true,
      },
    },
  ],
};
