import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const SEED_PASSWORD = "Employee123!";

const departments = ["Разработка", "Дизайн", "HR", "Продажи", "Маркетинг", "Финансы"];

const positions = [
  "Frontend-разработчик",
  "Backend-разработчик",
  "QA-инженер",
  "UI/UX-дизайнер",
  "Графический дизайнер",
  "HR-менеджер",
  "Рекрутер",
  "Менеджер по продажам",
  "Аккаунт-менеджер",
  "Маркетолог",
  "Контент-менеджер",
  "Бухгалтер",
  "Финансовый аналитик",
  "Проектный менеджер",
  "DevOps-инженер",
];

const employees = [
  {
    email: "ivan.petrov@example.com",
    first_name: "Иван",
    last_name: "Петров",
    department: "Разработка",
    position: "Frontend-разработчик",
  },
  {
    email: "anna.smirnova@example.com",
    first_name: "Анна",
    last_name: "Смирнова",
    department: "Разработка",
    position: "Backend-разработчик",
  },
  {
    email: "dmitry.volkov@example.com",
    first_name: "Дмитрий",
    last_name: "Волков",
    department: "Разработка",
    position: "QA-инженер",
  },
  {
    email: "ekaterina.sokolova@example.com",
    first_name: "Екатерина",
    last_name: "Соколова",
    department: "Дизайн",
    position: "UI/UX-дизайнер",
  },
  {
    email: "mikhail.kuznetsov@example.com",
    first_name: "Михаил",
    last_name: "Кузнецов",
    department: "Дизайн",
    position: "Графический дизайнер",
  },
  {
    email: "olga.morozova@example.com",
    first_name: "Ольга",
    last_name: "Морозова",
    department: "HR",
    position: "HR-менеджер",
  },
  {
    email: "alexey.novikov@example.com",
    first_name: "Алексей",
    last_name: "Новиков",
    department: "HR",
    position: "Рекрутер",
  },
  {
    email: "maria.pavlova@example.com",
    first_name: "Мария",
    last_name: "Павлова",
    department: "Продажи",
    position: "Менеджер по продажам",
  },
  {
    email: "sergey.fedorov@example.com",
    first_name: "Сергей",
    last_name: "Федоров",
    department: "Продажи",
    position: "Аккаунт-менеджер",
  },
  {
    email: "natalia.lebedeva@example.com",
    first_name: "Наталья",
    last_name: "Лебедева",
    department: "Маркетинг",
    position: "Маркетолог",
  },
  {
    email: "artem.semenov@example.com",
    first_name: "Артём",
    last_name: "Семёнов",
    department: "Маркетинг",
    position: "Контент-менеджер",
  },
  {
    email: "tatiana.kozlova@example.com",
    first_name: "Татьяна",
    last_name: "Козлова",
    department: "Финансы",
    position: "Бухгалтер",
  },
  {
    email: "pavel.orlov@example.com",
    first_name: "Павел",
    last_name: "Орлов",
    department: "Финансы",
    position: "Финансовый аналитик",
  },
  {
    email: "elena.makarova@example.com",
    first_name: "Елена",
    last_name: "Макарова",
    department: "Разработка",
    position: "Проектный менеджер",
  },
  {
    email: "roman.egorov@example.com",
    first_name: "Роман",
    last_name: "Егоров",
    department: "Разработка",
    position: "DevOps-инженер",
  },
];

const maleFirstNames = ["Кирилл", "Андрей", "Никита", "Максим", "Евгений"];

const maleLastNames = ["Васильев", "Белов", "Киселёв", "Зайцев", "Миронов"];

const femaleFirstNames = ["Виктория", "Светлана", "Дарья", "Алина", "Полина"];

const femaleLastNames = ["Захарова", "Громова", "Соколова", "Крылова", "Мельникова"];

const positionsByDepartment: Record<string, string[]> = {
  Разработка: [
    "Frontend-разработчик",
    "Backend-разработчик",
    "QA-инженер",
    "DevOps-инженер",
    "Проектный менеджер",
  ],
  Дизайн: ["UI/UX-дизайнер", "Графический дизайнер"],
  HR: ["HR-менеджер", "Рекрутер"],
  Продажи: ["Менеджер по продажам", "Аккаунт-менеджер"],
  Маркетинг: ["Маркетолог", "Контент-менеджер"],
  Финансы: ["Бухгалтер", "Финансовый аналитик"],
};

const extraEmployees = Array.from({ length: 50 }, (_, index) => {
  const isMale = index < 25;
  const localIndex = index % 25;

  const firstName = isMale ? maleFirstNames[localIndex % 5] : femaleFirstNames[localIndex % 5];

  const lastName = isMale
    ? maleLastNames[Math.floor(localIndex / 5)]
    : femaleLastNames[Math.floor(localIndex / 5)];

  const department = departments[index % departments.length];

  const availablePositions = positionsByDepartment[department];

  const position =
    availablePositions[Math.floor(index / departments.length) % availablePositions.length];

  return {
    email: `employee.${String(index + 1).padStart(3, "0")}@example.com`,
    first_name: firstName,
    last_name: lastName,
    department,
    position,
  };
});

const allEmployees = [...employees, ...extraEmployees];

const skillCatalog = [
  {
    category: "Frontend",
    skills: ["JavaScript", "TypeScript", "React", "Next.js", "HTML", "CSS"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express", "REST API", "Prisma", "SQL"],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "SQLite", "MongoDB"],
  },
  {
    category: "DevOps",
    skills: ["Docker", "Linux", "Git", "CI/CD"],
  },
  {
    category: "Testing",
    skills: ["Vitest", "Jest", "Playwright"],
  },
  {
    category: "Design",
    skills: ["Figma", "UI/UX Design", "Adobe Photoshop"],
  },
  {
    category: "Project Management",
    skills: ["Agile", "Scrum", "Jira"],
  },
  {
    category: "Office Tools",
    skills: ["Excel", "Microsoft Word", "PowerPoint"],
  },
];

const languages = [
  {
    name: "English",
    native_name: "English",
    iso2: "en",
  },
  {
    name: "Russian",
    native_name: "Русский",
    iso2: "ru",
  },
  {
    name: "Dutch",
    native_name: "Nederlands",
    iso2: "nl",
  },
  {
    name: "German",
    native_name: "Deutsch",
    iso2: "de",
  },
  {
    name: "French",
    native_name: "Français",
    iso2: "fr",
  },
  {
    name: "Spanish",
    native_name: "Español",
    iso2: "es",
  },
];

const demoProjects = [
  {
    name: "Employee Management Platform",
    internal_name: "employee-management",
    domain: "HR Technology",
    description: "Development of an employee management and talent platform.",
  },
  {
    name: "E-commerce Platform",
    internal_name: "ecommerce-platform",
    domain: "E-commerce",
    description: "Development of an online shopping platform.",
  },
  {
    name: "Financial Dashboard",
    internal_name: "financial-dashboard",
    domain: "FinTech",
    description: "Financial analytics and reporting dashboard.",
  },
  {
    name: "Healthcare Portal",
    internal_name: "healthcare-portal",
    domain: "Healthcare",
    description: "Patient management and healthcare services portal.",
  },
  {
    name: "Task Management System",
    internal_name: "task-management",
    domain: "Productivity",
    description: "Collaborative task and project management application.",
  },
  {
    name: "Marketing Analytics",
    internal_name: "marketing-analytics",
    domain: "Marketing",
    description: "Marketing performance analytics platform.",
  },
  {
    name: "Recruitment Platform",
    internal_name: "recruitment-platform",
    domain: "HR Technology",
    description: "Recruitment and candidate tracking platform.",
  },
  {
    name: "Cloud Infrastructure",
    internal_name: "cloud-infrastructure",
    domain: "Cloud Computing",
    description: "Cloud infrastructure and deployment automation.",
  },
];

const skillsByDepartment: Record<string, string[]> = {
  Разработка: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "REST API",
    "Prisma",
    "SQL",
    "Git",
    "Docker",
    "Vitest",
  ],
  Дизайн: ["Figma", "UI/UX Design", "Adobe Photoshop", "HTML", "CSS", "Agile"],
  HR: ["Agile", "Scrum", "Jira", "Excel", "Microsoft Word"],
  Продажи: ["Agile", "Scrum", "Jira", "Excel", "PowerPoint"],
  Маркетинг: ["Figma", "Adobe Photoshop", "Excel", "Jira", "PowerPoint"],
  Финансы: ["Excel", "Microsoft Word", "PowerPoint", "SQL", "PostgreSQL"],
};

const masteryLevels = ["Novice", "Competent", "Advanced", "Expert", "Master"];

const languageLevels = ["A2", "B1", "B2", "C1", "C2", "Native"];

async function seedDepartments() {
  for (const name of departments) {
    await prisma.department.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  console.log(`Отделы проверены: ${departments.length}`);
}

async function seedPositions() {
  for (const name of positions) {
    await prisma.position.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  console.log(`Должности проверены: ${positions.length}`);
}

async function seedEmployees() {
  const passwordHash = await bcrypt.hash(SEED_PASSWORD, 12);

  let createdCount = 0;
  let existingCount = 0;

  for (const employee of allEmployees) {
    const existingUser = await prisma.user.findUnique({
      where: { email: employee.email },
      select: { id: true },
    });

    if (existingUser) {
      existingCount++;
      continue;
    }

    await prisma.user.create({
      data: {
        email: employee.email,
        password_hash: passwordHash,
        role: "Employee",
        department: {
          connect: { name: employee.department },
        },
        position: {
          connect: { name: employee.position },
        },
        profile: {
          create: {
            first_name: employee.first_name,
            last_name: employee.last_name,
          },
        },
      },
    });

    createdCount++;
  }

  console.log(`Создано сотрудников: ${createdCount}`);
  console.log(`Уже существовало: ${existingCount}`);
}

async function seedSkills() {
  const skillIds = new Map<string, string>();

  for (let index = 0; index < skillCatalog.length; index++) {
    const item = skillCatalog[index];

    const category = await prisma.skillCategory.upsert({
      where: { name: item.category },
      update: { order: index },
      create: {
        name: item.category,
        order: index,
      },
    });

    for (const skillName of item.skills) {
      let skill = await prisma.skill.findFirst({
        where: {
          name: skillName,
          category_id: category.id,
        },
      });

      if (!skill) {
        skill = await prisma.skill.create({
          data: {
            name: skillName,
            category_id: category.id,
          },
        });
      }

      skillIds.set(skillName, skill.id);
    }
  }

  console.log(`Категорий навыков: ${skillCatalog.length}`);
  console.log(`Навыков: ${skillIds.size}`);

  return skillIds;
}

async function seedLanguages() {
  const languageIds = new Map<string, string>();

  for (const language of languages) {
    const result = await prisma.language.upsert({
      where: { iso2: language.iso2 },
      update: {
        name: language.name,
        native_name: language.native_name,
      },
      create: language,
    });

    languageIds.set(language.iso2, result.id);
  }

  console.log(`Языков: ${languageIds.size}`);

  return languageIds;
}

async function seedProjects() {
  const projectIds = new Map<string, string>();

  for (let index = 0; index < demoProjects.length; index++) {
    const item = demoProjects[index];

    let project = await prisma.project.findFirst({
      where: {
        internal_name: item.internal_name,
      },
    });

    if (!project) {
      project = await prisma.project.create({
        data: {
          ...item,
          start_date: new Date(2021 + (index % 4), index % 12, 1),
          end_date: new Date(2024 + (index % 2), index % 12, 1),
        },
      });
    }

    projectIds.set(item.internal_name, project.id);
  }

  console.log(`Проектов: ${projectIds.size}`);

  return projectIds;
}

async function seedProfileSkills(
  profileId: string,
  selectedSkills: string[],
  skillIds: Map<string, string>,
  employeeIndex: number,
) {
  for (let index = 0; index < selectedSkills.length; index++) {
    const skillId = skillIds.get(selectedSkills[index]);

    if (!skillId) continue;

    const existing = await prisma.profileSkill.findFirst({
      where: {
        profile_id: profileId,
        skill_id: skillId,
      },
    });

    if (existing) continue;

    await prisma.profileSkill.create({
      data: {
        profile_id: profileId,
        skill_id: skillId,
        mastery: masteryLevels[(employeeIndex + index) % masteryLevels.length],
      },
    });
  }
}

async function seedProfileLanguages(
  profileId: string,
  selectedLanguages: {
    iso2: string;
    proficiency: string;
  }[],
  languageIds: Map<string, string>,
) {
  for (const language of selectedLanguages) {
    const languageId = languageIds.get(language.iso2);

    if (!languageId) continue;

    const existing = await prisma.profileLanguage.findFirst({
      where: {
        profile_id: profileId,
        language_id: languageId,
      },
    });

    if (existing) continue;

    await prisma.profileLanguage.create({
      data: {
        profile_id: profileId,
        language_id: languageId,
        proficiency: language.proficiency,
      },
    });
  }
}

async function seedCvSkills(
  cvId: string,
  selectedSkills: string[],
  skillIds: Map<string, string>,
  employeeIndex: number,
) {
  for (let index = 0; index < selectedSkills.length; index++) {
    const skillId = skillIds.get(selectedSkills[index]);

    if (!skillId) continue;

    const existing = await prisma.cvSkill.findFirst({
      where: {
        cv_id: cvId,
        skill_id: skillId,
      },
    });

    if (existing) continue;

    await prisma.cvSkill.create({
      data: {
        cv_id: cvId,
        skill_id: skillId,
        mastery: masteryLevels[(employeeIndex + index) % masteryLevels.length],
      },
    });
  }
}

async function seedCvLanguages(
  cvId: string,
  selectedLanguages: {
    iso2: string;
    proficiency: string;
  }[],
  languageIds: Map<string, string>,
) {
  for (const language of selectedLanguages) {
    const languageId = languageIds.get(language.iso2);

    if (!languageId) continue;

    const existing = await prisma.cvLanguage.findFirst({
      where: {
        cv_id: cvId,
        language_id: languageId,
      },
    });

    if (existing) continue;

    await prisma.cvLanguage.create({
      data: {
        cv_id: cvId,
        language_id: languageId,
        proficiency: language.proficiency,
      },
    });
  }
}

async function seedCvProjects(
  cvId: string,
  selectedProjects: number[],
  projectIds: Map<string, string>,
) {
  for (const projectIndex of selectedProjects) {
    const projectData = demoProjects[projectIndex];
    const projectId = projectIds.get(projectData.internal_name);

    if (!projectId) continue;

    const existing = await prisma.cvProject.findFirst({
      where: {
        cv_id: cvId,
        project_id: projectId,
      },
    });

    if (existing) continue;

    await prisma.cvProject.create({
      data: {
        cv_id: cvId,
        project_id: projectId,
        name: projectData.name,
        internal_name: projectData.internal_name,
        description: projectData.description,
        domain: projectData.domain,
        start_date: new Date(2021 + (projectIndex % 4), 0, 1),
        end_date: new Date(2024 + (projectIndex % 2), 0, 1),
      },
    });
  }
}

async function seedEmployeeData(
  skillIds: Map<string, string>,
  languageIds: Map<string, string>,
  projectIds: Map<string, string>,
) {
  let enrichedCount = 0;

  for (let index = 0; index < allEmployees.length; index++) {
    const employee = allEmployees[index];

    const user = await prisma.user.findUnique({
      where: {
        email: employee.email,
      },
      include: {
        profile: true,
      },
    });

    if (!user) continue;

    const profile =
      user.profile ??
      (await prisma.profile.create({
        data: {
          first_name: employee.first_name,
          last_name: employee.last_name,
          user_id: user.id,
        },
      }));

    const availableSkills =
      skillsByDepartment[employee.department] ?? skillsByDepartment.Разработка;

    const selectedSkills = availableSkills.slice(0, 5 + (index % 4));

    const selectedLanguages = [
      {
        iso2: "ru",
        proficiency: "Native",
      },
      {
        iso2: "en",
        proficiency: languageLevels[index % languageLevels.length],
      },
      ...(index % 3 === 0
        ? [{ iso2: "de", proficiency: "B1" }]
        : index % 3 === 1
          ? [{ iso2: "nl", proficiency: "A2" }]
          : []),
    ];

    await seedProfileSkills(profile.id, selectedSkills, skillIds, index);

    await seedProfileLanguages(profile.id, selectedLanguages, languageIds);

    let cv = await prisma.cv.findFirst({
      where: {
        user_id: user.id,
        name: "Основное резюме",
      },
    });

    if (!cv) {
      cv = await prisma.cv.create({
        data: {
          name: "Основное резюме",
          education: "Высшее образование",
          description: `Профессиональный специалист. Опыт работы в направлении ${employee.department}.`,
          user_id: user.id,
        },
      });
    }

    await seedCvSkills(cv.id, selectedSkills, skillIds, index);

    await seedCvLanguages(cv.id, selectedLanguages, languageIds);

    const selectedProjects = [index % demoProjects.length, (index + 1) % demoProjects.length];

    await seedCvProjects(cv.id, selectedProjects, projectIds);

    enrichedCount++;

    console.log(`Заполнен профиль: ${employee.first_name} ${employee.last_name}`);
  }

  console.log(`Обогащено профилей: ${enrichedCount}`);
}

async function main() {
  console.log("Начинаем заполнение базы данных...");

  await seedDepartments();
  await seedPositions();
  await seedEmployees();

  const skillIds = await seedSkills();
  const languageIds = await seedLanguages();
  const projectIds = await seedProjects();

  await seedEmployeeData(skillIds, languageIds, projectIds);

  console.log("--------------------------------");
  console.log("Заполнение базы завершено!");
  console.log(`Всего сотрудников: ${allEmployees.length}`);
  console.log(`Навыков: ${skillIds.size}`);
  console.log(`Языков: ${languageIds.size}`);
  console.log(`Проектов: ${projectIds.size}`);
  console.log("--------------------------------");
}

main()
  .catch((error) => {
    console.error("Ошибка заполнения базы:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
