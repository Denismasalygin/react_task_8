import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// Только для локальных демонстрационных данных.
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

async function main() {
  console.log("Начинаем заполнение базы данных...");

  // Создаём отделы, если их ещё нет.
  for (const name of departments) {
    await prisma.department.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  console.log(`Отделы проверены: ${departments.length}`);

  // Создаём должности, если их ещё нет.
  for (const name of positions) {
    await prisma.position.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  console.log(`Должности проверены: ${positions.length}`);

  const passwordHash = await bcrypt.hash(SEED_PASSWORD, 12);

  let createdCount = 0;
  let skippedCount = 0;

  // Создаём сотрудников вместе с профилями.
  for (const employee of allEmployees) {
    const existingUser = await prisma.user.findUnique({
      where: { email: employee.email },
      select: { id: true },
    });

    if (existingUser) {
      skippedCount++;
      console.log(`Пропускаем существующего: ${employee.email}`);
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
            full_name: `${employee.first_name} ${employee.last_name}`,
          },
        },
      },
    });

    createdCount++;
    console.log(`Создан сотрудник: ${employee.first_name} ${employee.last_name}`);
  }

  console.log("--------------------------------");
  console.log("Заполнение базы завершено!");
  console.log(`Создано сотрудников: ${createdCount}`);
  console.log(`Пропущено существующих: ${skippedCount}`);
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
