
# Minimum features

## Identity
- User profile: avatar, username, bio
- Change password
- Change email
- status (online/offline)

## Servers
- Search servers
- Create server
- Join server (public servers)
- Leave server
- Create text channel
- Delete text channel
- Roles: admin, user
- admins ban users (add to ban list; cannot rejoin)
- admins add/remove admins

## Friendship
- Add friend
- Remove friend
- Direct messages between friends

## Text channels
- Send message

## Voice channels
(multiple can co-exist)
- Create
- Join
- Talk
- Leave
- Audio activity detection
- sound notif when someone (incl ourselves) joining or leaving

## Direct messages
(not group DMs)
- Send
<!--- Reply
 - Reactions
- invite to server
- access user profile
- chat history
- typing indicators
- read receipt -->

---


## Explicitly not shipped
- Notifications
- Search
- File uploads
- Screen sharing (?)
- Bots (?)
- Roles beyond admin and user

### First end-to-end user flow
Signup → join server → join voice channel → add friend.

### Real time guarantees
- Join and leave events propagated to all clients under 500 ms
- Voice latency acceptable for conversation under one second
- Presence state consistent across all connected clients
- No manual refresh required to recover state

### Accepted technical shortcuts
- No scaling strategy
- Web only
- No desktop client
- No mobile client


## Modules 

- **Web framework: 2 (4)**
- **Real time features: 2**
- **Interacting users: 2**
- **ORM: 1**
- **PWA: optional (1)**
- **Design system: optional (1)**
- **Multiple languages: 1**
- **User management and auth: 2**
- **OAuth (google, github etc login): optional (1)**
- **Organization model: 2**
- Content moderation: optional (1)
- Advanced chat: optional (1)
- Monitoring: optional (2)
- **Advanced analytics: 2**
- **Data export: optional (1)**
- GDPR: optional (1)

Total: 18
