# Проект: мобильная информационная система службы доставки

## 1. Анализ предметной области

Служба доставки - это организация или подразделение, которое принимает заявки на перемещение отправлений, назначает курьеров, контролирует маршрут, статус, оплату и качество выполнения заказа. В типовом процессе участвуют клиент, курьер, оператор или менеджер и администратор системы.

Мобильная информационная система решает задачи приема заявок, автоматизации распределения заказов, отслеживания статусов, уведомления участников, ведения истории, контроля пользователей и получения статистики. Без автоматизации менеджеры вынуждены вести заказы вручную в таблицах и мессенджерах: это приводит к потере заявок, ошибкам назначения, отсутствию прозрачной истории и невозможности быстро оценить загрузку курьеров.

Преимущества автоматизации:

- единая база заказов, клиентов, курьеров и статусов;
- быстрый прием заявки через мобильное приложение;
- прозрачный жизненный цикл заказа;
- контроль ролей и прав доступа;
- push-уведомления клиентам, курьерам и менеджерам;
- статистика по заказам, пользователям и выручке;
- возможность масштабирования через API, web admin и Docker.

Основные бизнес-процессы:

- регистрация и авторизация пользователя;
- создание заявки на доставку;
- подтверждение и назначение курьера;
- принятие заказа курьером;
- получение отправления;
- движение по маршруту;
- завершение доставки;
- уведомление клиента и менеджера;
- просмотр истории и статистики.

Жизненный цикл заказа:

`CREATED -> CONFIRMED -> ASSIGNED -> ACCEPTED -> PICKED_UP -> IN_TRANSIT -> DELIVERED`.

Альтернативные переходы: `CANCELLED` из управляемых состояний, если заказ отменен клиентом или менеджером.

## 2. Техническое задание

Цель разработки: создать мобильную информационную систему для автоматизации работы службы доставки, включающую мобильное приложение, backend API, базу данных PostgreSQL, административную панель и инфраструктуру деплоя.

Назначение системы: обеспечить клиентам оформление доставок, курьерам - выполнение заказов, менеджерам - операционное управление, администраторам - контроль пользователей и всей системы.

Пользователи:

- клиент;
- курьер;
- менеджер или оператор;
- администратор.

Функциональные требования:

- регистрация, вход, refresh/logout;
- JWT-аутентификация;
- role-based access control;
- создание и просмотр заказов;
- назначение курьера;
- смена статуса заказа;
- история статусов заказа;
- просмотр заказов клиента;
- просмотр доступных и назначенных заказов курьера;
- уведомления в базе и push через Expo Notifications;
- административное управление пользователями;
- статистика по заказам, пользователям и выручке;
- Swagger/OpenAPI документация.

Нефункциональные требования:

- REST API должен возвращать JSON;
- backend должен валидировать входные DTO;
- пароли должны храниться только в виде bcrypt hash;
- refresh tokens должны храниться в виде hash;
- API должен быть контейнеризован;
- база данных должна иметь индексы по часто используемым полям;
- frontend должен показывать loading/error состояния;
- система должна запускаться локально через npm и Docker Compose.

Ограничения:

- платежи реализованы как модель и статусы, без подключения реального платежного провайдера;
- маршрутизация реализована как базовая карта и координаты, без платного построения маршрута;
- production-домен в Nginx нужно заменить на реальный.

Требования к безопасности:

- HTTPS на production;
- JWT access token с коротким временем жизни;
- refresh token rotation;
- RBAC на уровне guards;
- CORS только для доверенных доменов на production;
- секреты только через переменные окружения.

Требования к производительности:

- индексы `orders.status`, `orders.customerId`, `orders.courierId`, `users.role`;
- пагинация для production-списков заказов и пользователей;
- отдельный канал фоновых задач для массовых push-уведомлений на следующем этапе.

## 3. Пользовательские сценарии

Клиент:

1. Регистрируется или входит в приложение.
2. Создает заявку, указывает адрес отправления, адрес доставки, описание груза и стоимость.
3. Видит заказ в истории.
4. Получает уведомления о смене статуса.
5. Отслеживает курьера и итоговый статус.

Курьер:

1. Входит в приложение.
2. Открывает список доступных заказов.
3. Принимает заказ или получает назначение от менеджера.
4. Меняет статусы `PICKED_UP`, `IN_TRANSIT`, `DELIVERED`.
5. Открывает карту и передает текущую геопозицию.

Менеджер:

1. Входит в систему.
2. Просматривает все заказы.
3. Фильтрует заявки по статусу и поиску.
4. Назначает курьера.
5. Контролирует выполнение и отменяет проблемные заказы.

Администратор:

1. Входит в admin panel.
2. Управляет пользователями и ролями.
3. Просматривает статистику.
4. Контролирует настройки уведомлений и справочников.

## 4. Use Case и UML

Use cases:

- Register;
- Login;
- Create Delivery Order;
- Track Order;
- View Order History;
- View Available Orders;
- Accept Order;
- Change Order Status;
- Assign Courier;
- Manage Users;
- Manage Roles;
- View Statistics;
- Read Notifications.

Текстовое описание use case diagram:

- Actor `Customer` связан с `Register`, `Login`, `Create Delivery Order`, `Track Order`, `View Order History`.
- Actor `Courier` связан с `Login`, `View Available Orders`, `Accept Order`, `Change Order Status`, `View Route`.
- Actor `Manager` связан с `Login`, `View Orders`, `Assign Courier`, `Change Order Status`, `Filter Orders`.
- Actor `Administrator` связан с `Manage Users`, `Manage Roles`, `View Statistics`, `Manage Dictionaries`.

Sequence diagram создания заказа:

```mermaid
sequenceDiagram
  actor Customer
  participant Mobile as Expo Mobile App
  participant API as NestJS API
  participant DB as PostgreSQL
  participant Push as Expo Notifications
  Customer->>Mobile: Заполняет форму заявки
  Mobile->>API: POST /orders
  API->>API: Проверка JWT и DTO
  API->>DB: Создать адреса, заказ, платеж, историю
  DB-->>API: Order
  API->>DB: Найти менеджеров
  API->>Push: Отправить push менеджерам
  API-->>Mobile: Order JSON
  Mobile-->>Customer: Показать созданный заказ
```

Activity diagram процесса доставки:

```mermaid
flowchart TD
  A["Клиент создает заявку"] --> B["Менеджер подтверждает заказ"]
  B --> C["Менеджер назначает курьера"]
  C --> D["Курьер принимает заказ"]
  D --> E["Курьер забирает отправление"]
  E --> F["Курьер доставляет отправление"]
  F --> G["Заказ завершен"]
  B --> H["Заказ отменен"]
  C --> H
```

ER diagram в текстовом виде:

```mermaid
erDiagram
  USERS ||--o| CUSTOMERS : has
  USERS ||--o| COURIERS : has
  USERS ||--o{ ORDERS : creates
  USERS ||--o{ ORDERS : delivers
  USERS ||--o{ REFRESH_TOKENS : owns
  USERS ||--o{ NOTIFICATIONS : receives
  ORDERS ||--|| PAYMENTS : has
  ORDERS ||--o{ ORDER_HISTORY : has
  DELIVERY_ADDRESSES ||--o{ ORDERS : pickup
  DELIVERY_ADDRESSES ||--o{ ORDERS : dropoff
```

## 5. Архитектура системы

Компоненты:

- Mobile app: Expo/React Native, экраны по ролям, SecureStore для токенов, Expo Location и Notifications.
- Backend API: NestJS, REST, Swagger, DTO validation, Prisma, RBAC.
- Database: PostgreSQL.
- Admin panel: React/Vite, таблицы заказов и пользователей, статистика.
- Notifications: запись в PostgreSQL и отправка push через Expo SDK.
- Deployment: Docker, Docker Compose, Nginx, HTTPS через Certbot.

Взаимодействие:

- mobile app -> backend API: HTTPS REST requests с bearer token;
- admin panel -> backend API: HTTPS REST requests с bearer token;
- backend API -> database: Prisma Client;
- backend API -> push notifications: Expo server SDK;
- backend API -> external services: карты и платежный провайдер на следующем этапе.

Выбор архитектуры обоснован тем, что монолитный modular backend проще поддерживать в учебном проекте, но границы модулей уже выделены: auth, users, orders, courier, customer, notifications, statistics. Это позволяет позднее вынести уведомления, маршруты или оплату в отдельные сервисы.

## 6. Технологический стек

- Mobile: React Native + Expo.
- Backend: Node.js + NestJS.
- Database: PostgreSQL + Prisma ORM.
- Admin: React + Vite.
- Auth: JWT, refresh tokens, RBAC.
- DevOps: Docker, Docker Compose, Nginx, GitHub Actions как рекомендуемый CI/CD.
- Push: Expo Notifications.
- Maps: Expo Location, React Native Maps, Google Maps или OpenStreetMap.

## 7. База данных

Основные таблицы:

- `users`: учетные записи, роль, телефон, push token, активность.
- `customers`: профиль клиента.
- `couriers`: профиль курьера, транспорт, координаты.
- `orders`: заказ, клиент, курьер, адреса, статус, стоимость.
- `order_statuses`: справочник статусов.
- `delivery_addresses`: адреса и координаты.
- `payments`: платеж по заказу.
- `notifications`: уведомления пользователя.
- `order_history`: аудит статусов заказа.
- `refresh_tokens`: hash refresh token и срок действия.

Полная ORM-схема: `apps/backend/prisma/schema.prisma`.

Raw SQL-версия: `infra/database.sql`.

Seed-данные:

- Prisma seed: `apps/backend/prisma/seed.ts`;
- SQL справочника статусов: `infra/seed.sql`.

## 8. Backend API

Структура backend:

```text
apps/backend
  prisma/schema.prisma
  prisma/seed.ts
  src/common/decorators
  src/common/guards
  src/common/prisma
  src/modules/auth
  src/modules/users
  src/modules/orders
  src/modules/courier
  src/modules/customer
  src/modules/notifications
  src/modules/statistics
```

Ключевые endpoints:

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- `GET /users`
- `GET /users/:id`
- `PATCH /users/:id`
- `DELETE /users/:id`
- `POST /orders`
- `GET /orders`
- `GET /orders/:id`
- `PATCH /orders/:id/status`
- `PATCH /orders/:id/assign-courier`
- `DELETE /orders/:id`
- `GET /courier/available-orders`
- `POST /courier/orders/:id/accept`
- `PATCH /courier/orders/:id/status`
- `GET /courier/my-orders`
- `GET /customer/my-orders`
- `GET /customer/orders/:id/track`
- `GET /notifications`
- `PATCH /notifications/:id/read`
- `GET /statistics/orders`
- `GET /statistics/users`
- `GET /statistics/revenue`

Swagger: `http://localhost:3000/docs`.

## 9. Мобильное приложение

Структура mobile:

```text
apps/mobile
  App.tsx
  src/api/client.ts
  src/context/AuthContext.tsx
  src/navigation/RootNavigator.tsx
  src/components
  src/screens/auth
  src/screens/customer
  src/screens/courier
  src/screens/manager
  src/screens/admin
```

Экраны:

- Splash/loading через `Loading`;
- Login;
- Register;
- Profile;
- Settings;
- Customer Home;
- Create Order;
- Order Details;
- Order Tracking;
- Order History;
- Courier Dashboard;
- Available Orders;
- My Deliveries;
- Delivery Details;
- Route;
- Orders Management;
- Assign Courier;
- Order Filters;
- Users;
- Statistics;
- System Settings.

Токены хранятся через `expo-secure-store`. API URL задается переменной `EXPO_PUBLIC_API_URL`.

## 10. Административная панель

Структура admin:

```text
apps/admin
  src/api/client.ts
  src/components/Layout.tsx
  src/pages/LoginPage.tsx
  src/pages/OrdersPage.tsx
  src/pages/UsersPage.tsx
  src/pages/StatsPage.tsx
  src/pages/SettingsPage.tsx
```

Функции:

- вход администратора;
- список заказов;
- поиск и фильтрация;
- назначение курьера;
- смена статуса заказа;
- список пользователей;
- управление ролями и активностью;
- статистика заказов, пользователей и выручки.

## 11. Push-уведомления

Backend:

- `NotificationsService.create` создает запись в таблице `notifications`;
- если у пользователя есть Expo push token, отправляет push через `expo-server-sdk`;
- `OrdersService` уведомляет менеджеров при создании заказа, клиента при смене статуса и курьера при назначении.

Mobile:

- `SettingsScreen` запрашивает разрешение на push;
- на следующем этапе нужно отправлять полученный Expo push token в `PATCH /users/:id`.

Пример mobile-логики:

```ts
const result = await Notifications.requestPermissionsAsync();
const token = await Notifications.getExpoPushTokenAsync();
```

## 12. Геолокация и маршрут

Mobile использует:

- `expo-location` для запроса разрешений и текущей позиции;
- `react-native-maps` для отображения карты;
- координаты курьера предусмотрены в таблице `couriers`;
- координаты адресов предусмотрены в таблице `delivery_addresses`.

Для production рекомендуется добавить endpoint `PATCH /courier/location` и хранить историю координат в отдельной таблице `courier_locations`.

## 13. Тестирование

Тест-кейсы:

- регистрация клиента с уникальным email;
- запрет регистрации с существующим email;
- успешный login;
- отказ при неверном пароле;
- создание заказа клиентом;
- запрет просмотра чужого заказа клиентом;
- назначение курьера менеджером;
- запрет назначения курьера клиентом;
- смена статуса курьером;
- создание уведомления при смене статуса;
- получение статистики только менеджером или администратором.

Команды:

```bash
npm run test -w apps/backend
npm run build -w apps/backend
npm run build -w apps/admin
```

Postman collection: `postman/delivery-api.postman_collection.json`.

## 14. Docker и локальный запуск

Локальная БД:

```bash
docker compose up -d postgres
```

Backend:

```bash
npm run db:migrate
npm run db:seed
npm run dev:backend
```

Admin:

```bash
npm run dev:admin
```

Mobile:

```bash
npm run dev:mobile
```

Полный Docker:

```bash
docker compose up --build
```

## 15. Деплой

Подготовка VPS:

```bash
sudo apt update
sudo apt install -y ca-certificates curl nginx
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER
```

Настройка домена:

- `example.com` -> admin panel;
- `api.example.com` -> backend API.

HTTPS через Certbot:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d example.com -d api.example.com
```

Production compose:

```bash
cp .env.example .env
docker compose -f docker-compose.prod.yml up -d
docker compose -f docker-compose.prod.yml exec backend npx prisma migrate deploy
```

Expo EAS Build:

```bash
npm install -g eas-cli
cd apps/mobile
eas login
eas build:configure
eas build -p android --profile production
```

Результат: APK/AAB для тестирования или публикации в Google Play.

## 16. Рекомендации по развитию

- добавить пагинацию и сортировку в `/orders` и `/users`;
- добавить платежный провайдер;
- добавить WebSocket для real-time статусов;
- добавить endpoint обновления координат курьера;
- добавить отдельную таблицу `courier_locations`;
- добавить аудит действий администратора;
- расширить e2e-тесты через Supertest;
- добавить GitHub Actions pipeline: lint, test, build, docker build.

## 17. Итоговая структура monorepo

```text
.
  apps/
    backend/
    mobile/
    admin/
  docs/
    PROJECT_GUIDE.md
  infra/
    database.sql
    seed.sql
    nginx/
  postman/
  docker-compose.yml
  docker-compose.prod.yml
  README.md
```
