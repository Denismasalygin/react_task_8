import { CvsDetails } from "@/features/cvs/cvs-details/ui/cvsDetails";

interface CvsDetailsPageProps {
  params: Promise<{
    cvId: string;
  }>;
}

export default async function CvsDetailsPage({ params }: CvsDetailsPageProps) {
  const { cvId } = await params;

  return <CvsDetails cvId={cvId} />;
}
