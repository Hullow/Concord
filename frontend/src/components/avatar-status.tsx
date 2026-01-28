import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { getusernameInitials } from "@/lib/utils";

export type AvatarStatusProps = {
  username: string;
  status?: "online" | "offline";
  avatar?: string;
};

export const AvatarStatus = ({
  username,
  status,
  avatar,
}: AvatarStatusProps) => {
  const getStatusBadgeClass = () => {
    switch (status) {
      case "online":
        return "bg-green-600 border-green-600";
      case "offline":
        return "bg-transparent border-gray-400 border-2";
      default:
        return "bg-transparent border-gray-300 border-2";
    }
  };

  return (
    <div className="flex flex-row items-center gap-2">
      <Avatar>
        <AvatarImage src={avatar} alt="user avatar" />
        <AvatarFallback>{getusernameInitials(username)}</AvatarFallback>
        <AvatarBadge className={getStatusBadgeClass()} />
      </Avatar>
      <div className="flex flex-col gap-[-10px] leading-none">
        <span className="text-xs">{username}</span>
        <span className="text-2xs">{status}</span>
      </div>
    </div>
  );
};
