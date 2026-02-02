export default async function Page({
  params,
}: PageProps<"/channels/me/[dmId]">) {
  const { dmId } = await params;
  return <div>DM with {dmId}</div>;
}
