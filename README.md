# Move37 Real-Time Polling - Backend

Backend for real-time polls using Node.js, Express, PostgreSQL, Prisma and socket.io.

## Features
- REST API for Users, Polls, PollOptions, and Votes
- Prisma schema modeling one-to-many and many-to-many (via `Vote` join table)
- Real-time updates via socket.io (clients join a poll room to receive live results)
- Simple duplicate-vote prevention (unique constraint on `userId`+`pollOptionId`)

## Requirements
- Node.js (>= 18 recommended)
- PostgreSQL
- npm

## Setup

1. Clone / copy project files.

2. Install dependencies:
```bash
npm install
```
## Generate Prisma client and run migration:

npx prisma generate
npx prisma migrate dev --name init


# 🗳️ Real-Time Polling App - Project Documentation

## User Request

Please provide a complete `README.md` file for my Node.js polling app. It should include the project overview, setup instructions, tech stack, and all API endpoint documentation with example requests and responses. Everything should be in a single Markdown file.

---

# 🗳️ Real-Time Polling App (Node.js + Express + MongoDB + Socket.io)

This is a real-time polling application backend built with:
- Node.js + Express for the API
- MongoDB (Mongoose) for the database
- Socket.io for live vote updates

---

## 🚀 Setup Instructions

1. **Clone project & install dependencies**
npm install

markdown
Copy code

2. **Environment variables**  
Create a `.env` file in the project root with:
MONGO_URI="mongodb://127.0.0.1:27017/move37_polling"
PORT=4000

markdown
Copy code

3. **Start server**
npm run dev

yaml
Copy code
Server runs at:  
👉 http://localhost:4000

---

## 🗂️ Tech Stack & Features

**Tech Stack**
- Backend: Node.js, Express
- Database: MongoDB (Mongoose ODM)
- Real-Time: Socket.io
- Security: bcrypt (password hashing)

**Features**
- Create users
- Create polls with multiple options
- Cast votes (1 vote per user per poll)
- Fetch poll results
- Real-time updates via WebSocket

---

## 📋 API Endpoints Documentation

### 👤 Users

**Create User**  
POST `/users`  

Request Body:
{
"name": "Haris",
"email": "harismanzar@gmail.com",
"password": "pass123"
}

makefile
Copy code

Response:
{
"id": "68c5b80980743835886c5be6",
"name": "Haris",
"email": "harismanzar@gmail.com"
}

yaml
Copy code

**Get User by ID**  
GET `/users/:id`

---

### 📊 Polls

**Create Poll**  
POST `/polls`  

Request Body:
{
"question": "Which framework do you like most?",
"creatorId": "68c5b80980743835886c5be6",
"options": [
{ "text": "Express.js" },
{ "text": "Next.js" },
{ "text": "NestJS" }
]
}

makefile
Copy code

Response:
{
"question": "Which framework do you like most?",
"isPublished": true,
"creator": "68c5b80980743835886c5be6",
"options": [
{ "text": "Express.js", "votes": [], "_id": "68c5b84880743835886c5be9" },
{ "text": "Next.js", "votes": [], "_id": "68c5b84880743835886c5bea" },
{ "text": "NestJS", "votes": [], "_id": "68c5b84880743835886c5beb" }
],
"_id": "68c5b84880743835886c5be8",
"createdAt": "2025-09-13T18:30:32.798Z",
"updatedAt": "2025-09-13T18:30:32.798Z",
"__v": 0
}

vbnet
Copy code

**Get Poll with Results**  
GET `/polls/:id`  

Response:
{
"id": "68c5b84880743835886c5be8",
"question": "Which framework do you like most?",
"creator": {
"_id": "68c5b80980743835886c5be6",
"name": "Haris",
"email": "harismanzar@gmail.com"
},
"options": [
{ "id": "68c5b84880743835886c5be9", "text": "Express.js", "votes": 0 },
{ "id": "68c5b84880743835886c5bea", "text": "Next.js", "votes": 1 },
{ "id": "68c5b84880743835886c5beb", "text": "NestJS", "votes": 0 }
]
}

bash
Copy code

**Cast a Vote**  
POST `/polls/:pollId/vote`  

Request Body:
{
"userId": "68c5b80980743835886c5be6",
"optionId": "68c5b84880743835886c5bea"
}

makefile
Copy code

Response:
{ "success": true }

yaml
Copy code

---

## 🔌 WebSocket (Socket.io)

Clients connect to `ws://localhost:4000`.

**Join a Poll Room**
socket.emit("joinPoll", { pollId });

markdown
Copy code

**Receive Live Updates**
socket.on("pollResults", data => {
console.log("Updated results:", data);
});