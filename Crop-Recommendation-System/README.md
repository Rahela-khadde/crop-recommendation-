# Crop Recommendation System

A MERN-stack project that provides crop-planning assistance using soil and environmental inputs.

## Technology Stack
- React + Vite (frontend)
- Node.js + Express (backend)
- MongoDB Atlas + Mongoose (database)
- Axios and React Router

## Input Parameters
Nitrogen, Phosphorus, Potassium, temperature, humidity, soil pH, and rainfall.

## Run Locally

### 1. Backend
```bash
cd backend
npm install
```
Create `backend/.env` using the example below:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=replace_with_a_long_random_secret
```
Then run:
```bash
npm run dev
```

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Security
Do not commit `.env`, database passwords, API keys, or `node_modules`.
