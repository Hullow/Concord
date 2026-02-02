import { CreateServerDialog } from "@/components/create-server-dialog";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { IconArrowRight, IconPlus, IconUser } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import Link from "next/link";

type ServerRailItem = {
  serverId: string;
  logoUrl?: string;
  serverName: string;
  onlineCount: number;
};

export const ServerRail = ({ servers }: { servers: ServerRailItem[] }) => {
  const t = useTranslations("server");

  return (
    <div>
      <Link href={`/channels/me`}>
        <RailItem tooltipContent={t("me")}>
          <IconUser />
        </RailItem>
      </Link>

      <div className="flex flex-col gap-1">
        {servers.map((server) => (
          <Link href={`/channels/${server.serverId}`} key={server.serverId}>
            <RailItem key={server.serverId} tooltipContent={server.serverName}>
              <Avatar>
                <AvatarImage
                  className="rounded-none"
                  src={server.logoUrl}
                  alt={server.serverName}
                />
              </Avatar>
            </RailItem>
          </Link>
        ))}

        <RailItem tooltipContent={t("joinServer")}>
          <IconArrowRight />
        </RailItem>

        <CreateServerDialog>
          <RailItem tooltipContent={t("createServer")}>
            <IconPlus />
          </RailItem>
        </CreateServerDialog>
      </div>
    </div>
  );
};

const RailItem = ({
  children,
  tooltipContent,
}: {
  children: React.ReactNode;
  tooltipContent: string;
}) => {
  return (
    <Tooltip>
      <TooltipTrigger
        className="hover:bg-muted flex h-8 w-8 items-center justify-center"
        asChild
      >
        {children}
      </TooltipTrigger>
      <TooltipContent side="right">{tooltipContent}</TooltipContent>
    </Tooltip>
  );
};
