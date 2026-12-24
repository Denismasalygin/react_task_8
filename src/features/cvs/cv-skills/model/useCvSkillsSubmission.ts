import { useState } from "react";

import type { CvSkillsSubmission } from "./cv-skills.type";

export function useCvSkillsSubmission(): CvSkillsSubmission {
  const [isSubmitting, setIsSubmitting] = useState(false);

  return {
    isSubmitting,
    setIsSubmitting,
  };
}
