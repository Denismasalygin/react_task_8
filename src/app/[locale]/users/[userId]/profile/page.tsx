import type { PageProps } from "./page.type";
import ProfilePage from "@/views/profile/ui/profilePage";

export default async function Page({ params }: PageProps) {
  const { userId } = await params;

  return <ProfilePage key={userId} userId={userId} />;
}
