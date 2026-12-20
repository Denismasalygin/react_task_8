import { notFound } from "next/navigation";
import { CvsDetails } from "@/features/cvs/cvs-details/ui/cvsDetails";

export default async function CvSectionPage({
  params,
}: {
  params: Promise<{ cvId: string; section: string }>;
}) {
  const { cvId, section } = await params;
  if (section !== "skills" && section !== "projects" && section !== "preview") notFound();

  return <CvsDetails key={cvId} cvId={cvId} activeTab={section} />;
}
