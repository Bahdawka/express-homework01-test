# RESTful API with Express.js

## Project Description

This project is a RESTful API server built with Express.js that handles various HTTP requests (GET, POST, PUT, DELETE) to defined routes and returns appropriate text responses. The server implements a complete CRUD (Create, Read, Update, Delete) functionality for users and articles resources.

### Features

- ✅ Express.js server running on port 3000
- ✅ Modular code structure with separate route modules
- ✅ RESTful API endpoints for users and articles
- ✅ Proper HTTP status codes (200, 201, 204, 400, 404, 500)
- ✅ Two-level error handling (route-level and global)
- ✅ Request data validation for POST and PUT requests
- ✅ 404 handling for non-existent routes
- ✅ 500 handling for unexpected errors

### Technologies Used

- **Node.js** - JavaScript runtime environment
- **Express.js** - Web framework for Node.js
- **JavaScript/ES6** - Programming language

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
```

2. Install dependencies:
```bash
npm install
```

3. Run the tests:
```bash
npm run test
```

The server will start on `http://localhost:3000`

### API Endpoints

#### Root Route
- **GET** `/` - Returns "Get root route" (Status: 200)

#### Users Routes
- **GET** `/users` - Returns "Get users route" (Status: 200)
- **POST** `/users` - Returns "Post users route" (Status: 201)
- **GET** `/users/:userId` - Returns "Get user by Id route: {userId}" (Status: 200/404)
- **PUT** `/users/:userId` - Returns "Put user by Id route: {userId}" (Status: 200/404/400)
- **DELETE** `/users/:userId` - Returns "Delete user by Id route: {userId}" (Status: 204/404)

#### Articles Routes
- **GET** `/articles` - Returns "Get articles route" (Status: 200)
- **POST** `/articles` - Returns "Post articles route" (Status: 201)
- **GET** `/articles/:articleId` - Returns "Get article by Id route: {articleId}" (Status: 200/404)
- **PUT** `/articles/:articleId` - Returns "Put article by Id route: {articleId}" (Status: 200/404/400)
- **DELETE** `/articles/:articleId` - Returns "Delete article by Id route: {articleId}" (Status: 204/404)

### HTTP Status Codes

- **200 OK** - Successful GET and PUT requests
- **201 Created** - Successful POST requests (resource created)
- **204 No Content** - Successful DELETE requests
- **400 Bad Request** - Invalid request data
- **404 Not Found** - Resource or route not found
- **500 Internal Server Error** - Unexpected server errors

### Error Handling

The application implements two levels of error handling:

1. **Route-level error handling:**
   - Validates resource existence for ID-based routes
   - Validates input data for POST and PUT requests
   - Returns appropriate 404 or 400 status codes

2. **Global error handling:**
   - Middleware for non-existent routes (404)
   - Middleware for unexpected errors (500)

### Usage Examples

**Get all users:**
```bash
curl http://localhost:3000/users
```

**Create a new user:**
```bash
curl -X POST http://localhost:3000/users
```

**Get user by ID:**
```bash
curl http://localhost:3000/users/123
```

**Update user:**
```bash
curl -X PUT http://localhost:3000/users/123
```

**Delete user:**
```bash
curl -X DELETE http://localhost:3000/users/123
```

---

## 🇺🇦 Українська

### Опис проекту

Цей проект є RESTful API сервером, побудованим з використанням Express.js, який обробляє різні HTTP запити (GET, POST, PUT, DELETE) до визначених маршрутів та повертає відповідні текстові відповіді. Сервер реалізує повний функціонал CRUD (Create, Read, Update, Delete) для ресурсів користувачів та статей.

### Функціональність

- ✅ Express.js сервер, що працює на порту 3000
- ✅ Модульна структура коду з окремими модулями маршрутів
- ✅ RESTful API endpoints для користувачів та статей
- ✅ Правильні HTTP статус-коди (200, 201, 204, 400, 404, 500)
- ✅ Дворівнева обробка помилок (на рівні маршрутів та глобальна)
- ✅ Валідація даних запитів для POST та PUT запитів
- ✅ Обробка 404 для неіснуючих маршрутів
- ✅ Обробка 500 для непередбачених помилок

### Використані технології

- **Node.js** - Середовище виконання JavaScript
- **Express.js** - Веб-фреймворк для Node.js
- **JavaScript/ES6** - Мова програмування

### Встановлення

1. Клонуйте репозиторій:
```bash
git clone <repository-url>
cd express-hw01-tests-master
```

2. Встановіть залежності:
```bash
npm install
```

3. Запустіть тести:
```bash
npm run test
```

Сервер запуститься на `http://localhost:3000`

### API Endpoints

#### Кореневий маршрут
- **GET** `/` - Повертає "Get root route" (Статус: 200)

#### Маршрути користувачів
- **GET** `/users` - Повертає "Get users route" (Статус: 200)
- **POST** `/users` - Повертає "Post users route" (Статус: 201)
- **GET** `/users/:userId` - Повертає "Get user by Id route: {userId}" (Статус: 200/404)
- **PUT** `/users/:userId` - Повертає "Put user by Id route: {userId}" (Статус: 200/404/400)
- **DELETE** `/users/:userId` - Повертає "Delete user by Id route: {userId}" (Статус: 204/404)

#### Маршрути статей
- **GET** `/articles` - Повертає "Get articles route" (Статус: 200)
- **POST** `/articles` - Повертає "Post articles route" (Статус: 201)
- **GET** `/articles/:articleId` - Повертає "Get article by Id route: {articleId}" (Статус: 200/404)
- **PUT** `/articles/:articleId` - Повертає "Put article by Id route: {articleId}" (Статус: 200/404/400)
- **DELETE** `/articles/:articleId` - Повертає "Delete article by Id route: {articleId}" (Статус: 204/404)

### HTTP Статус-коди

- **200 OK** - Успішні GET та PUT запити
- **201 Created** - Успішні POST запити (ресурс створено)
- **204 No Content** - Успішні DELETE запити
- **400 Bad Request** - Некоректні дані запиту
- **404 Not Found** - Ресурс або маршрут не знайдено
- **500 Internal Server Error** - Непередбачені помилки сервера

### Обробка помилок

Додаток реалізує два рівні обробки помилок:

1. **Обробка помилок на рівні маршрутів:**
   - Валідація існування ресурсу для маршрутів з ID
   - Валідація вхідних даних для POST та PUT запитів
   - Повернення відповідних статус-кодів 404 або 400

2. **Глобальна обробка помилок:**
   - Middleware для неіснуючих маршрутів (404)
   - Middleware для непередбачених помилок (500)

### Приклади використання

**Отримати всіх користувачів:**
```bash
curl http://localhost:3000/users
```

**Створити нового користувача:**
```bash
curl -X POST http://localhost:3000/users
```

**Отримати користувача за ID:**
```bash
curl http://localhost:3000/users/123
```

**Оновити користувача:**
```bash
curl -X PUT http://localhost:3000/users/123
```

**Видалити користувача:**
```bash
curl -X DELETE http://localhost:3000/users/123
```