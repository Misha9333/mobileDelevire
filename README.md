# Система информации о доставке

Монорепозиторий для демонстрационного сервиса доставки:

* `apps/backend` — REST API на NestJS, Prisma, PostgreSQL, JWT, Swagger.
* `apps/admin` — административная панель на React + Vite.
* `apps/mobile` — мобильное приложение на React Native + Expo.
* `infra` — файлы базы данных и конфигурации nginx.
* `postman` — коллекция API для Postman.

## Требования

* Node.js 20 или новее.
* npm.
* Docker Desktop для PostgreSQL и запуска контейнеров.
* Expo Go на телефоне для запуска мобильного приложения.

Если в Windows PowerShell блокирует запуск `npm` с ошибкой `npm.ps1 cannot be loaded`, используйте `npm.cmd` вместо `npm` или выполняйте команды через `cmd.exe`.

---

# Быстрый запуск через Docker

Сначала запустите Docker Desktop и дождитесь, пока он полностью загрузится.

Из корневой папки проекта выполните:

```powershell
docker compose up --build
```

Доступные адреса:

* Swagger Backend: `http://localhost:3000/docs`
* Админ-панель: `http://localhost:8080`

Если Docker выводит ошибку вида:

```text
failed to connect to the docker API
```

значит Docker Desktop не запущен.

Backend внутри Docker автоматически применяет миграции базы данных. Если демонстрационные пользователи отсутствуют, выполните:

```powershell
docker compose exec backend npm run prisma:seed
```

---

# Локальная разработка без Docker Backend

Установите зависимости:

```powershell
npm.cmd install
```

Запустите только PostgreSQL:

```powershell
docker compose up -d postgres
```

Выполните миграции и заполните базу тестовыми данными:

```powershell
npm.cmd run db:migrate
npm.cmd run db:seed
```

Запустите Backend:

```powershell
npm.cmd run dev:backend
```

В отдельном терминале запустите админ-панель:

```powershell
npm.cmd run dev:admin
```

Доступные адреса:

* Swagger Backend: `http://localhost:3000/docs`
* Админ-панель: `http://localhost:5173`

---

# Запуск мобильного приложения на телефоне

Backend уже должен быть запущен на компьютере.

## Способ 1: Expo Go (рекомендуется для быстрой разработки)

Узнайте IP-адрес компьютера в локальной Wi-Fi сети:

```powershell
ipconfig
```

Найдите строку `IPv4 Address` в разделе Wi-Fi адаптера. Например:

```text
192.168.1.25
```

Создайте или отредактируйте файл:

```text
apps/mobile/.env
```

Укажите IP вашего компьютера:

```env
EXPO_PUBLIC_API_URL=http://192.168.1.25:3000
```

Не используйте `localhost` для реального телефона. Для телефона `localhost` означает сам телефон, а не ваш компьютер.

Запустите Expo:

```powershell
npm.cmd run dev:mobile:phone
```

Откройте Expo Go на телефоне и отсканируйте QR-код.

Компьютер и телефон должны быть подключены к одной Wi-Fi сети.

Перед входом в приложение проверьте API с телефона в браузере:

```text
http://IP_ВАШЕГО_КОМПЬЮТЕРА:3000/health
```

Ожидаемый ответ:

```json
{"ok":true,"service":"delivery-backend"}
```

Для проверки соединения используйте именно `/health`, а не `/docs`. Swagger UI на `/docs` может открыться пустым экраном в мобильном браузере, даже если backend работает.

Если соединение всё равно не работает, разрешите Node.js и Docker в брандмауэре Windows для частных сетей.

## Способ 2: Expo Development Build (нативное приложение)

Этот способ создаёт нативное приложение с встроенным development client. Требуется больше времени на первоначальную настройку, но работает быстрее и стабильнее.

### Первоначальная настройка (один раз)

Для Android:

```powershell
npm.cmd run prebuild:android
```

Для iOS (требуется Mac):

```powershell
npm.cmd run prebuild:ios
```

### Запуск на телефоне

Подключите телефон через USB и включите режим разработчика.

Для Android:

```powershell
npm.cmd run dev:android
```

Для iOS:

```powershell
npm.cmd run dev:ios
```

Приложение автоматически установится на телефон и откроется с development client.

---

# Android Emulator

Для Android Emulator используйте следующий адрес API:

```env
EXPO_PUBLIC_API_URL=http://10.0.2.2:3000
```

После этого запустите Expo:

```powershell
npm.cmd run start -w apps/mobile -- --port 8090 --clear
```

---

# Демо-аккаунты

Пароль для всех демонстрационных пользователей:

```text
Password123!
```

Учетные записи:

| Роль          | Email                     |
| ------------- | ------------------------- |
| Администратор | `admin@delivery.local`    |
| Менеджер      | `manager@delivery.local`  |
| Курьер        | `courier@delivery.local`  |
| Клиент        | `customer@delivery.local` |

Для входа в админ-панель используйте учетную запись администратора или менеджера.

Для мобильного приложения используйте учетную запись клиента или курьера.

---

# Полезные команды

Сборка Backend:

```powershell
npm.cmd run build -w apps/backend
```

Сборка админ-панели:

```powershell
npm.cmd run build -w apps/admin
```

Тестирование Backend:

```powershell
npm.cmd run test -w apps/backend -- --runInBand
```

Остановка Docker-контейнеров:

```powershell
docker compose down
```

Полный сброс базы данных Docker:

```powershell
docker compose down -v
docker compose up --build
```

---

# Частые проблемы

## Ошибка `P1001: Can't reach database server at localhost:5432`

PostgreSQL не запущен.

Запустите его:

```powershell
docker compose up -d postgres
```

---

## Ошибка `Invalid credentials`

Выполните заполнение базы данных тестовыми данными:

```powershell
npm.cmd run db:seed
```

Для Docker:

```powershell
docker compose exec backend npm run prisma:seed
```

---

## Телефон не может войти в систему или получить данные

Проверьте файл:

```text
apps/mobile/.env
```

В нем должен быть указан IP-адрес компьютера, а не `localhost`:

```env
EXPO_PUBLIC_API_URL=http://IP_ВАШЕГО_КОМПЬЮТЕРА:3000
```

После изменения `.env` обязательно перезапустите Expo.

---

## Порт Expo уже занят

Используйте другой порт:

```powershell
npm.cmd run start -w apps/mobile -- --host lan --port 8091 --clear
```

Если ранее уже был запущен Expo на `8084`, лучше закройте старый терминал через `Ctrl+C`. Старый Metro-сервер может продолжать отдавать старый bundle, из-за чего кажется, что исправления не применились.

---

## PowerShell блокирует npm

Используйте:

```powershell
npm.cmd install
```

вместо:

```powershell
npm install
```
