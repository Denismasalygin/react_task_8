# Запуск модуля аутентификации

Инструкция по локальному запуску Frontend и Backend проекта `react_task_8`.

## 1. Клонирование репозитория

Откройте терминал и выполните:

```bash
git clone <URL_РЕПОЗИТОРИЯ>
cd react_task_8
git switch feature/auth
```

## 2. Установка зависимостей Frontend

Перейдите в корневую директорию проекта и установите зависимости:

```bash
npm install
```

## 3. Настройка Frontend

В корне проекта создайте файл `.env.local` и добавьте:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api/auth
```

## 4. Установка зависимостей Backend

Перейдите в директорию `backend`:

```bash
cd backend
npm install
```

## 5. Настройка Backend

В директории `backend` создайте файл `.env` со следующим содержимым:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key"
```

Замените `your-secret-key` на собственный секретный ключ.

## 6. Подготовка базы данных

Находясь в директории `backend`, выполните команды:

```bash
npx prisma generate
npx prisma db push
```

Эти команды сгенерируют Prisma Client и синхронизируют структуру базы данных со схемой Prisma.

## 7. Запуск Backend

В директории `backend` выполните:

```bash
npm run dev
```

**Важно:** не закрывайте этот терминал — Backend должен продолжать работать.

## 8. Запуск Frontend

Откройте второй терминал, вернитесь в корневую директорию проекта и выполните:

```bash
cd ..
npm run dev
```

## 9. Открытие приложения

После успешного запуска откройте приложение в браузере:

**Frontend:** http://localhost:3000

