export function groupMessages(messages: Message[]): MessageGroup[] {
  const groups: MessageGroup[] = [];

  for (const msg of messages) {
    const last = groups[groups.length - 1];

    const shouldMerge =
      last &&
      last.author === msg.author &&
      msg.createdAt.getTime() -
        last.messages[last.messages.length - 1].createdAt.getTime() <
        5 * 60 * 1000;

    if (shouldMerge) {
      last.messages.push(msg);
    } else {
      groups.push({
        id: msg.id,
        author: msg.author,
        authorAvatarUrl: msg.authorAvatarUrl,
        messages: [msg],
      });
    }
  }

  return groups;
}
