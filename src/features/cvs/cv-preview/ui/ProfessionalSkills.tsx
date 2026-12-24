import { useTranslations } from "next-intl";
import { professionalSkills } from "../../../../../shared/experience";
import type { CvPreviewProps } from "../model/cv-preview.type";
import styles from "./ProfessionalSkills.module.css";

export function ProfessionalSkills({
  skills,
  projects,
}: Pick<CvPreviewProps, "skills" | "projects">) {
  const t = useTranslations("cvs");
  const rows = professionalSkills(skills, projects);
  if (!rows.length) return null;
  return (
    <section className={styles.section}>
      <h2>{t("previewProfessionalSkills")}</h2>
      <table>
        <thead>
          <tr>
            <th colSpan={2}>{t("skills")}</th>
            <th>{t("previewExperienceYears")}</th>
            <th>{t("previewLastUsed")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <th scope="row">{row.title}</th>
              <td>
                {row.skills.map((skill, index) => (
                  <div key={index}>{skill.name}</div>
                ))}
              </td>
              <td>{row.years ?? "—"}</td>
              <td>{row.lastUsed ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
