# Database Setup & Connection Guide

## 1. Prerequisites
- Node.js (v18+)
- MongoDB Community Server (local) OR a free MongoDB Atlas cloud cluster

## 2. Environment Configuration
Create a `.env` file in the root directory and configure the following variables:

\`\`\`env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/collaborative_todo
NODE_ENV=development
\`\`\`
*(If using MongoDB Atlas, replace `MONGO_URI` with your SRV connection string.)*

## 3. Running & Verifying Persistence
1. Install dependencies: `npm install`
2. Start the server: `npm run dev`
3. Confirm the terminal outputs: `MongoDB Connected: 127.0.0.1`
4. Create a task via `POST /api/tasks`, restart the server, and run `GET /api/tasks` to verify data persists in the `tasks` collection.