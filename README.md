# React Task 8

Веб-приложение для аутентификации пользователей и работы с профилями.

## Реализованный функционал

### Аутентификация

- Регистрация и вход по email и паролю.
- Проверка введённых данных.
- JWT-аутентификация.
- Обновление и отзыв refresh-токенов.
- Восстановление и сброс пароля.

### Профиль пользователя

- Просмотр основной информации пользователя.
- Редактирование имени и фамилии.
- Выбор отдела и должности.
- Загрузка аватара с проверкой формата и размера изображения.

### Навыки

- Просмотр навыков пользователя.
- Добавление и изменение навыков.
- Уровни владения: Novice, Advanced, Competent, Expert, Master.
- Цветовая индикация уровня владения.
- Удаление выбранных навыков.

### Языки

- Просмотр добавленных языков.
- Добавление и изменение уровня владения.
- Удаление выбранных языков.
- Уровни владения: A1, A2, B1, B2, C1, C2, Native.

## Технологии

### Frontend

- Next.js
- React
- TypeScript
- Material UI
- Zustand
- React Hook Form
- Zod
- CSS Modules

### Backend

- Node.js
- Express
- TypeScript
- Prisma ORM
- SQLite
- JWT
- bcrypt

### Тестирование

- Jest
- Vitest
- React Testing Library

## Требования

Перед запуском установите:

- [Node.js](https://nodejs.org/) (рекомендуется LTS)
- npm
- Git

## Установка и запуск

### 1. Клонирование репозитория

```bash
git clone https://github.com/Denismasalygin/react_task_8.git
cd react_task_8
```

### 2. Установка зависимостей Frontend

В корневой директории проекта выполните:

```bash
npm install
```

### 3. Настройка Frontend

В корне проекта создайте файл `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api/auth
```

### 4. Установка зависимостей Backend

Перейдите в директорию `backend`:

```bash
cd backend
npm install
```

### 5. Настройка Backend

В директории `backend` создайте файл `.env`:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key"
```

Замените `your-secret-key` на собственный секретный ключ.

### 6. Подготовка базы данных

Находясь в директории `backend`, выполните:

```bash
npx prisma generate
npx prisma db push
```

### 7. Запуск Backend

В директории `backend` выполните:

```bash
npm run dev
```

Не закрывайте этот терминал, пока работает приложение.

### 8. Запуск Frontend

Откройте второй терминал, перейдите в корневую директорию проекта и выполните:

```bash
cd react_task_8
npm run dev
```

### 9. Адрес приложения

Frontend: http://localhost:3000

Backend: http://localhost:3001

## Маршруты

- `/auth/login` — вход.
- `/auth/signup` — регистрация.
- `/auth/forgot-password` — восстановление пароля.
- `/auth/reset-password` — сброс пароля.
- `/users/[userId]/profile` — профиль пользователя.

Страница профиля содержит три вкладки: Profile, Skills и Languages. Переключение между вкладками не изменяет URL.

Владелец профиля может редактировать свои данные, навыки и языки. При просмотре чужого профиля доступен только просмотр.

## Проверка

Запуск unit-тестов:

```bash
npm run test:unit
```

Проверка TypeScript:

```bash
npx tsc --noEmit
```
