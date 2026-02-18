import "@/app/globals.css";
import { mockServers, mockSetup } from "@/app/mockdata";
import { ServerRail } from "@/components/server-rail";
import { UserControlPanel } from "@/components/user-control-panel";

type Props = {
  children: React.ReactNode;
  sidebar: React.ReactNode;
};

export default async function ChannelsLayout({ children, sidebar }: Props) {
  return (
    <div className="flex h-full w-full">
      <div className="flex flex-col">
        <div className="flex flex-1 overflow-hidden">
          <div className="overflow-y-auto">
            <ServerRail servers={mockServers} />
          </div>
          <div className="w-60 overflow-y-auto">{sidebar}</div>
        </div>

        <div className="shrink-0">
          <UserControlPanel setup={mockSetup} />
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">{children}</div>
    </div>
  );
}
