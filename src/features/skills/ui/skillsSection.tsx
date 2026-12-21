"use client";

import { useTranslations } from "next-intl";
import { SkillEditor } from "@/entities/skill/SkillEditor";
import type { SkillsSectionProps } from "@/entities/skill/skills.type";
import { useSkillsSection } from "../model/useSkillsSection";
import { useProfileSkillActions } from "../model/useProfileSkillActions";

export function SkillsSection(props: SkillsSectionProps) {
  return <ProfileSkills key={props.userId} {...props} />;
}

function ProfileSkills({ userId, isEditable }: SkillsSectionProps) {
  const t = useTranslations("Skills");
  const data = useSkillsSection(userId);
  const actions = useProfileSkillActions(userId, isEditable, data);

  return (
    <SkillEditor
      showTitle
      groups={data.groups}
      catalog={data.catalog}
      {...actions}
      isEditable={isEditable}
      error={actions.error ?? (data.failed ? t("loadError") : null)}
    />
  );
}
