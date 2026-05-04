# Task Manager API

A RESTful API for managing tasks and projects built with Node.js, Express, and PostgreSQL.

## Features

- **User Authentication**: Secure JWT-based authentication with bcrypt password hashing
- **Project Management**: Create and manage projects with ownership
- **Task Management**: Create, assign, and track tasks within projects
- **Security**: Helmet for security headers, input validation with Joi
- **Database**: PostgreSQL with Knex.js query builder and migrations

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcrypt, Helmet, CORS
- **Validation**: Joi
- **Query Builder**: Knex.js
- **Environment**: dotenv

## Database Schema

### Users Table

- `id` (Primary Key)
- `username` (Unique, Not Null)
- `password` (Hashed, Not Null)
- `role` (Default: 'user')

### Projects Table

- `id` (Primary Key)
- `name` (Not Null)
- `owner_id` (Foreign Key → Users.id)

### Tasks Table

- `id` (Primary Key)
- `title` (Not Null)
- `description` (Text)
- `project_id` (Foreign Key → Projects.id, CASCADE on delete)
- `assigned_to` (Foreign Key → Users.id)
- `status` (Default: 'pending')

## Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation

1. **Clone the repository**

   ```bash
   git clone <your-github-repo-url>
   cd task-manager-api
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:

   ```env
   DATABASE_URL=postgres://username:password@localhost:5432/task-manager-api
   JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
   PORT=3000
   ```

4. **Database Setup**

   ```bash
   # Run migrations to create tables
   npx knex migrate:latest
   ```

5. **Start the server**

   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

The server will start on `http://localhost:3000`

## API Endpoints

### Authentication

#### Register User

```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "password": "securepassword123"
}
```

#### Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "johndoe",
  "password": "securepassword123"
}
```

**Response:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Projects

All project endpoints require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

#### Create Project

```http
POST /api/projects
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "My Awesome Project"
}
```

#### Get User's Projects

```http
GET /api/projects
Authorization: Bearer <token>
```

#### Get Project Tasks

```http
GET /api/projects/:projectId/tasks
Authorization: Bearer <token>
```

### Tasks

#### Create Task

```http
POST /api/projects/:projectId/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Implement user authentication",
  "description": "Add JWT-based authentication system",
  "assigned_to": 1
}
```

## Testing

Use the provided `test.http` file with VS Code REST Client extension or tools like Postman/Insomnia.

### Test Flow:

1. Register a new user
2. Login to get JWT token
3. Create a project
4. Create tasks within the project
5. Fetch projects and tasks

## Project Structure

```
task-manager-api/
├── src/
│   ├── app.js              # Express app configuration
│   ├── server.js           # Server startup
│   ├── config/
│   │   ├── db.js           # Database connection
│   │   └── migrations/     # Database migrations
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   ├── auth.js         # JWT authentication middleware
│   │   └── validate.js     # Input validation
│   └── routes/
│       ├── authRoutes.js
│       └── projectRoutes.js
├── knexfile.js             # Knex configuration
├── package.json
├── .env                    # Environment variables (create this)
└── test.http               # API testing file
```

## Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Security Headers**: Helmet middleware for security headers
- **Input Validation**: Joi schema validation
- **SQL Injection Protection**: Parameterized queries with Knex.js

## Development

### Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (currently not implemented)

### Database Commands

```bash
# Create new migration
npx knex migrate:make migration_name

# Run migrations
npx knex migrate:latest

# Rollback last migration
npx knex migrate:rollback
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Author

[Your Name] - Backend Internship Project
