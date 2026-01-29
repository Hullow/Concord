export const mockMessages = [
  {
    author: "Facoleur",
    authorAvatarUrl: "https://github.com/shadcn.png",
    content: "Hello, this is a mock message!",
    showAuthor: true,
    createdAt: new Date(),
  },
  {
    author: "Facoleur",
    authorAvatarUrl: "https://github.com/shadcn.png",
    content: "This is another message from the same author.",
    showAuthor: false,
    createdAt: new Date(),
  },
];

export const mockServers = [
  {
    serverName: "Server 1",
    onlineCount: 10,
    logoUrl: "https://github.com/shadcn.png",
  },
  {
    serverName: "Server 2",
    onlineCount: 20,
  },
  {
    serverName: "Server 3",
    onlineCount: 30,
  },
];

export const mockServer = {
  serverId: "1",
  serverName: "Server 1",
  voiceChannels: [
    {
      id: "1",
      name: "Voice Channel 1",
      users: [
        {
          id: "1",
          name: "User 1",
          avatar: "https://github.com/shadcn.png",
        },
        {
          id: "2",
          name: "User 2",
          avatar: "https://github.com/shadcn.png",
        },
      ],
    },
    {
      id: "2",
      name: "Voice Channel 2",
    },
  ],
  textChannels: [
    {
      id: "1",
      name: "Text Channel 1",
      users: [],
    },
    {
      id: "2",
      name: "Text Channel 2",
      users: [],
    },
  ],
  members: [
    {
      id: "1",
      name: "Member 1",
      avatar: "https://github.com/shadcn.png",
      status: "online",
    },
    {
      id: "2",
      name: "Member 2",
      avatar: "https://github.com/shadcn.png",
      status: "offline",
    },
  ],
};
