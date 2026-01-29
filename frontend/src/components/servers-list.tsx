import { Button } from "@/components/ui/button";
import { BodyXs, LabelMd, LabelSm } from "@/components/ui/typography";
import { useTranslations } from "next-intl";
import Image from "next/image";

type Server = {
  serverLogoUrl?: string;
  serverName: string;
  serverDescription: string;
  onlineCount: number;
  membersCount: number;
};

const mockServers: Server[] = [
  {
    serverLogoUrl: "https://github.com/shadcn.png",
    serverName: "Concord Server",
    serverDescription:
      "This server is about transcendance and 42 and coding and stuff",
    onlineCount: 10,
    membersCount: 100,
  },
  // {
  //   serverLogoUrl: "https://github.com/shadcn.png",
  //   serverName: "Concord Server",
  //   serverDescription: "This server is about transcendance and 42",
  //   onlineCount: 10,
  //   membersCount: 100,
  // },
  // {
  //   serverLogoUrl: "https://github.com/shadcn.png",
  //   serverName: "Concord Server",
  //   serverDescription: "This server is about transcendance and 42",
  //   onlineCount: 10,
  //   membersCount: 100,
  // },
  // {
  //   serverLogoUrl: "https://github.com/shadcn.png",
  //   serverName: "Concord Server",
  //   serverDescription: "This server is about transcendance and 42",
  //   onlineCount: 10,
  //   membersCount: 100,
  // },
  // {
  //   serverLogoUrl: "https://github.com/shadcn.png",
  //   serverName: "Concord Server",
  //   serverDescription: "This server is about transcendance and 42",
  //   onlineCount: 10,
  //   membersCount: 100,
  // },
];

export const ServersList = () => {
  const t = useTranslations("server");
  return (
    <div className="grid grid-cols-4 gap-4">
      {mockServers.map((server, index) => (
        <div key={index} className="bg-muted space-y-1 p-2">
          <div className="items-top flex justify-between">
            <Image
              src={server.serverLogoUrl || ""}
              alt={server.serverName}
              width={32}
              height={32}
              className="h-8 w-8"
            />
            <Button size={"xs"}>{t("joinServer")}</Button>
          </div>
          <div className="space-y-1">
            <div>
              <LabelMd className="font-medium">{server.serverName}</LabelMd>
            </div>
            <div>
              <BodyXs>{server.serverDescription}</BodyXs>
            </div>
            <div className="mt-4 space-x-4">
              <LabelSm>
                {t("onlineCount", { count: server.onlineCount })}
              </LabelSm>
              <LabelSm>
                {t("membersCount", { count: server.membersCount })}
              </LabelSm>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
