import { notFound } from "next/navigation";
import ProfilePage from "@/views/profile/ui/profilePage";

export default async function UserSectionPage({
  params,
}: {
  params: Promise<{ userId: string; section: string }>;
}) {
  const { userId, section } = await params;
  if (section !== "skills" && section !== "languages" && section !== "cvs") notFound();

  return <ProfilePage key={userId} userId={userId} activeTab={section} />;
}
