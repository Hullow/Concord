import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Label } from "@/components/ui/typography";
import {
  IconChevronRight,
  IconHash,
  IconSettings,
  IconUsersGroup,
  IconVolume,
} from "@tabler/icons-react";
import { useTranslations } from "next-intl";

type ServerSidebarProps = {
  server: {
    serverId: string;
    serverName: string;
    voiceChannels: {
      id: string;
      name: string;
      users: {
        id: string;
        name: string;
        avatar: string;
      }[];
    }[];
    textChannels: {
      id: string;
      name: string;
      users: {
        id: string;
        name: string;
      }[];
    }[];
    members: {
      id: string;
      name: string;
      avatar: string;
      status: "online" | "offline" | "away";
    }[];
  };
};

export const ServerSidebar = ({ server }: ServerSidebarProps) => {
  const t = useTranslations("server");

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <Label.Md>{server.serverName}</Label.Md>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-sm">
            <IconUsersGroup size={20} />
          </Button>
          <Button variant="ghost" size="icon-sm">
            <IconSettings size={20} />
          </Button>
        </div>
      </div>
      <div>
        <Collapsible defaultOpen={true}>
          <CollapsibleTrigger className="group/collapsible w-full">
            <div className="flex items-center justify-between gap-2">
              <Label.Sm>{t("voiceChannels")}</Label.Sm>
              <IconChevronRight
                size={12}
                className="transition-transform duration-100 group-data-[state=open]/collapsible:rotate-90"
              />
            </div>
          </CollapsibleTrigger>

          <CollapsibleContent>
            {server.voiceChannels.map((channel) => (
              <div key={channel.id} className="flex flex-col">
                <div key={channel.id} className="flex items-center gap-2">
                  <IconVolume size={16} />
                  <Label.Md>{channel.name}</Label.Md>
                </div>
                <div className="ml-6 flex flex-col gap-1">
                  {channel.users?.map((user) => (
                    <div key={user.id} className="flex items-center gap-1.5">
                      <Avatar size="sm">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <Label.Sm>{user.name}</Label.Sm>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </CollapsibleContent>
        </Collapsible>
      </div>

      <div>
        <Collapsible defaultOpen={true}>
          <CollapsibleTrigger className="group/collapsible w-full">
            <div className="flex items-center justify-between gap-2">
              <Label.Sm>{t("textChannels")}</Label.Sm>
              <IconChevronRight
                size={12}
                className="transition-transform duration-100 group-data-[state=open]/collapsible:rotate-90"
              />
            </div>
          </CollapsibleTrigger>

          <CollapsibleContent>
            {server.textChannels.map((channel) => (
              <div key={channel.id} className="flex items-center gap-2">
                <IconHash size={16} />
                <Label.Md>{channel.name}</Label.Md>
              </div>
            ))}
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
};
