import { ServerSidebar } from "@/components/server-sidebar";
import useServerDetail from "@/hooks/servers/use-server-detail";
import { useParams } from "next/navigation";

export default function ServerSidebarSlot() {
  const params = useParams();

  const serverId = params.serverId as string;
  const { data: server } = useServerDetail(serverId);

  return <ServerSidebar server={server} />;
}
