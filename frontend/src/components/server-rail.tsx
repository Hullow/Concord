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

const ServerRailItem = ({
  logoUrl,
  serverName,
  onlineCount,
}: ServerRailItem) => {
  return (
    <div className="hover:bg-muted flex w-full items-center gap-1 p-1 text-sm">
      <ServerRailItemLogo logoUrl={logoUrl} serverName={serverName} />
      <div className="flex w-full flex-row justify-between text-sm">
        <span>{serverName}</span>
        <span>{onlineCount}</span>
      </div>
    </div>
  );
};

export const ServerRail = ({ servers }: { servers: ServerRailItem[] }) => {
  const t = useTranslations("server");

  return (
    <div>
      <SidebarItem>{t("joinServer")}</SidebarItem>
      <SidebarItem>{t("createServer")}</SidebarItem>

      <div className="flex flex-col gap-1">
        {servers.map((server) => (
          <ServerRailItem
            key={server.serverName}
            serverName={server.serverName}
            onlineCount={server.onlineCount}
            logoUrl={server.logoUrl}
          />
        ))}
      </div>
    </div>
  );
};

const SidebarItem = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="hover:bg-muted flex flex-col gap-1 p-1 text-sm">
      {children}
    </div>
  );
};
