Collaborative To-Do List REST API

A production-ready RESTful backend API for a collaborative To-Do List application built with Node.js, Express.js, and MongoDB (Mongoose). This project demonstrates modular Model-View-Controller (MVC) architecture, strict request payload validation, query parameter filtering, semantic HTTP status code signaling, centralized error handling, and persistent database storage.

Table of Contents

Features

Tech Stack

Project Structure

Prerequisites

Installation & Setup

Environment Variables

Running the Server

Database Schema

API Endpoints

Testing the API

Error Handling

Features

Full CRUD Operations: Create, retrieve, filter, update, and delete tasks via RESTful endpoints.

Database Persistence: Connected to MongoDB using Mongoose with automatic createdAt and updatedAt timestamps.

Query Filtering: Filter tasks by completion status (GET /api/tasks?completed=true or false).

Input Validation: Enforces required fields, string trimming, maximum title length (100 characters), and valid MongoDB ObjectId verification.

Global Error Handling: Centralized middleware safely parses JSON bodies and catches unknown routes (404), malformed JSON (400), and runtime errors (500) without leaking raw stack traces.

Tech Stack

Runtime: Node.js

Framework: Express.js (v5+)

Database & ODM: MongoDB & Mongoose

Middleware & Utilities: cors, dotenv, nodemon

Project Structure

Todo-Task/
└── server/
    ├── config/
    │   └── db.js               # MongoDB connection setup via Mongoose
    ├── controllers/
    │   └── taskController.js   # Request validation & CRUD business logic
    ├── middleware/
    │   └── errorHandler.js     # 404 Not Found & global 500 error handlers
    ├── models/
    │   └── Task.js             # Mongoose Task schema & JSON transform rules
    ├── routes/
    │   └── taskRoutes.js       # Express router mapping /api/tasks endpoints
    ├── .env                    # Environment variables (excluded from Git)
    ├── .gitignore              # Ignored files and folders
    ├── api.http                # VS Code REST Client sample requests
    ├── DATABASE_SETUP.md       # Database configuration & verification guide
    ├── package.json            # Dependencies and npm execution scripts
    └── server.js               # Express application entry point


Prerequisites

Node.js (v18 or higher)

npm (v9 or higher)

MongoDB Community Server (local via mongodb://localhost:27017) or a MongoDB Atlas cloud cluster

Installation & Setup

Clone the repository:

git clone https://github.com/<your-username>/Todo-Task.git
cd Todo-Task/server


Install dependencies:

npm install


Configure environment variables:
Create a .env file inside the server/ directory and add the configuration variables listed below.

Environment Variables

Create a .env file in the server/ root directory:

PORT=5002
MONGO_URI=mongodb://localhost:27017/taskdb
NODE_ENV=development


Note: If using MongoDB Atlas, replace MONGO_URI with your MongoDB Atlas SRV connection string.

Running the Server

Development Mode (with auto-reload via nodemon):

npm run dev


Production Mode:

npm start


When started successfully, you should see:

Server running on http://localhost:5002
MongoDB Connected: localhost


Database Schema

Each task document stored in the tasks collection adheres to the following Mongoose schema (models/Task.js):

Field

Type

Constraints / Default

Description

id

ObjectId (Virtual)

Auto-generated

Unique task identifier exposed as id in JSON responses

title

String

Required, trimmed, max 100 chars

Short title of the task

description

String

Optional, trimmed, defaults to ""

Detailed description of the task

isCompleted

Boolean

Defaults to false

Completion status of the task

dueDate

Date

Optional, defaults to null

Target due date/timestamp

createdAt

Date

Auto-generated

Timestamp when the task was created

updatedAt

Date

Auto-generated

Timestamp when the task was last modified

API Endpoints

Base URL: http://localhost:5002/api/tasks

Method

Endpoint

Description

Success Status

Error Statuses

GET

/

Health check (http://localhost:5002/)

200 OK

—

POST

/api/tasks

Create a new task

201 Created

400 Bad Request

GET

/api/tasks

Retrieve all tasks

200 OK

500 Server Error

GET

/api/tasks?completed=true

Filter tasks by isCompleted (true/false)

200 OK

400 Bad Request

GET

/api/tasks/:id

Retrieve a single task by ID

200 OK

404 Not Found

PUT / PATCH

/api/tasks/:id

Update an existing task by ID

200 OK

400, 404 Not Found

DELETE

/api/tasks/:id

Delete a task by ID

200 OK

404 Not Found

Sample Request & Response (POST /api/tasks)

Request Body:

{
  "title": "Design REST API Architecture",
  "description": "Configure Express routes, MongoDB persistence, and Postman verification.",
  "isCompleted": false,
  "dueDate": "2026-12-15"
}


Response (201 Created):

{
  "success": true,
  "data": {
    "title": "Design REST API Architecture",
    "description": "Configure Express routes, MongoDB persistence, and Postman verification.",
    "isCompleted": false,
    "dueDate": "2026-12-15T00:00:00.000Z",
    "createdAt": "2026-12-11T06:54:06.022Z",
    "updatedAt": "2026-12-11T06:54:06.022Z",
    "id": "6b1b9e0eec79116a05644739"
  }
}
