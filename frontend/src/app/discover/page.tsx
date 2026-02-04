"use client";

import { mockServers } from "@/app/mockdata";
import { ServerCard } from "@/components/server-card";
import { Label } from "@/components/ui/typography";
import { ServerWithCount } from "@/types/server";
import { useTranslations } from "next-intl";

export default function DiscoverPage() {
  const t = useTranslations("discover");

  const servers: ServerWithCount[] = mockServers;

  return (
    <div className="w-full overflow-y-auto">
      <div className="flex flex-row items-center gap-1">
        <Label.Sm>{t("title")}</Label.Sm>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {servers.map((server) => (
          <ServerCard key={server.serverId} server={server} />
        ))}
      </div>
    </div>
  );
}
