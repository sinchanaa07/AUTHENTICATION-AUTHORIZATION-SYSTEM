# Authentication & Authorization System

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

---

# Features
- User Registration
- User Login
- JWT Authentication
- Role-Based Authorization
- Admin and Student Roles
- Protected Routes

---

# Installation

## Install Packages

```bash
npm install
```

## Run Server

```bash
npm run dev
```

---

# Environment Variables

Create `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=mysecretkey
PORT=5000
```

---

# API Endpoints

## Register

```bash
POST /api/auth/register
```

## Login

```bash
POST /api/auth/login
```

## Get All Users

```bash
GET /api/auth/users
```

## Get Profile

```bash
GET /api/auth/profile
```

## Update Profile

```bash
PUT /api/auth/profile
```

## Delete User

```bash
DELETE /api/auth/users/:id
```

---

# User Roles

## Admin
- View all users
- Delete users
- Access all data

## Student
- View own profile
- Update own profile

---

# Project Structure

```bash
auth-system
│
├── config
├── middleware
├── models
├── routes
├── .env
├── package.json
├── server.js
└── README.md
```