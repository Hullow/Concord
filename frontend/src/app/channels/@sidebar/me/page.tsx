import { mockDms } from "@/app/mockdata";
import { MeSidebar } from "@/components/me-sidebar";

export default function MeSidebarSlot() {
  return <MeSidebar directMessages={mockDms} />;
}
