Запуск модуля аутентификации 

1. Клонирование репозитория

git clone <URL_РЕПОЗИТОРИЯ>
cd react_task_8
git switch feature/auth

2. Установка зависимостей Frontend

В корне проекта:

npm install

3. Настройка Frontend

Создать .env.local в корне проекта:

NEXT_PUBLIC_API_URL=http://localhost:3001/api/auth

4. Установка зависимостей Backend

cd backend
npm install

5. Настройка Backend

Создать backend/.env:

DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key"

6. Подготовка базы данных

В папке backend:

npx prisma generate
npx prisma db push

7. Запуск Backend

npm run dev

Не закрывать терминал.

8. Запуск Frontend

Открыть второй терминал, перейти в корень проекта:

cd ..
npm run dev

9. Открыть приложение

http://localhost:3000
