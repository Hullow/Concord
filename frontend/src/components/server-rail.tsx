import { CreateServerDialog } from "@/components/create-server-dialog";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { IconArrowRight, IconPlus } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

type ServerRailItem = {
  logoUrl?: string;
  serverName: string;
  onlineCount: number;
};

const ServerRailItemLogo = ({
  logoUrl,
  serverName,
}: {
  logoUrl?: string;
  serverName: string;
}) => {
  return (
    <div>
      {logoUrl ? (
        <div className="size-5">
          <Image src={logoUrl ?? ""} alt={serverName} width={20} height={20} />
        </div>
      ) : (
        <div className="flex size-5 items-center justify-center bg-gray-200">
          <span className="text-xs">{serverName.charAt(0)}</span>
        </div>
      )}
    </div>
  );
};

export const ServerRail = ({ servers }: { servers: ServerRailItem[] }) => {
  const t = useTranslations("server");

  return (
    <div>
      <RailItem tooltipContent={t("joinServer")}>
        <IconArrowRight />
      </RailItem>

      <CreateServerDialog>
        <RailItem tooltipContent={t("createServer")}>
          <IconPlus />
        </RailItem>
      </CreateServerDialog>

      <div className="flex flex-col gap-1">
        {servers.map((server, index) => (
          <RailItem key={index} tooltipContent={server.serverName}>
            <Avatar>
              <AvatarImage
                className="rounded-none"
                src={server.logoUrl}
                alt={server.serverName}
              />
            </Avatar>
          </RailItem>
        ))}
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
