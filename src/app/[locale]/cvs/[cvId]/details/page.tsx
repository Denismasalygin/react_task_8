import type { CvsDetailsPageProps } from "./page.type";
import { CvsDetails } from "@/features/cvs/cvs-details/ui/cvsDetails";

export default async function CvsDetailsPage({ params }: CvsDetailsPageProps) {
  const { cvId } = await params;

  return <CvsDetails cvId={cvId} />;
}
