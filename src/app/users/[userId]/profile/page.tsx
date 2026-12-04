import ProfilePage from "@/pages/profile/ui/profilePage";

interface PageProps {
  params: Promise<{
    userId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { userId } = await params;

  return <ProfilePage userId={userId} />;
}
