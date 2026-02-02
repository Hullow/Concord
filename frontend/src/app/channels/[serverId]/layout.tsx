import "@/app/globals.css";
import { mockServer } from "@/app/mockdata";
import { ServerSidebar } from "@/components/server-sidebar";

type Props = {
  children: React.ReactNode;
};

export default async function ServerLayout({ children }: Props) {
  return (
    <>
      <div className="w-60 overflow-y-auto">
        <ServerSidebar server={mockServer} />
      </div>

      <div className="flex w-full flex-1">{children}</div>
    </>
  );
}
