import { mockServer } from "@/app/mockdata";
import { ServerSidebar } from "@/components/server-sidebar";

export default function ServerSidebarSlot() {
  return <ServerSidebar server={mockServer} />;
}
