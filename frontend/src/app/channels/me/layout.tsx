import "@/app/globals.css";
import { MeSidebar } from "@/components/me-sidebar";

type Props = {
  children: React.ReactNode;
};

export default async function ServerLayout({ children }: Props) {
  return (
    <>
      <div className="w-60 overflow-y-auto">
        <MeSidebar />
      </div>

      <div className="flex h-full w-full flex-1">{children}</div>
    </>
  );
}
