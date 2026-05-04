# Inventory Management System

A Full Stack CRUD application built with Node.js, Express, React (Vite), and MongoDB. This system allows you to manage an inventory of items with features like pagination, search, and a premium glassmorphic UI.

## Features
- **Frontend**: React.js (Vite), Axios, Lucide-React for icons, Vanilla CSS with Glassmorphism design.
- **Backend**: Node.js, Express, MongoDB (Mongoose).
- **Functionality**: Create, Read (with pagination and search), Update, and Soft Delete items.

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally on default port 27017, or update `MONGO_URI` in backend `.env`)

## Setup Instructions

### 1. Database Setup
Ensure MongoDB is running locally. You can import the sample data provided in `items.json`:
```bash
mongoimport --db inventory_db --collection items --file items.json --jsonArray
```

### 2. Backend Setup
Navigate to the `backend` directory, install dependencies, and start the server:
```bash
cd backend
npm install
npm run dev
```
The backend server will run on `http://localhost:5000`.

### 3. Frontend Setup
Open a new terminal, navigate to the `frontend` directory, install dependencies, and start the development server:
```bash
cd frontend
npm install
npm run dev
```
The frontend will run on `http://localhost:5173`.

## API Endpoints
Base URL: `http://localhost:5000/api`

- **GET /items** : Get all items (Query params: `page`, `limit`, `search`)
- **GET /items/:id** : Get a single item by ID
- **POST /items** : Create a new item (Requires `name`, `category`, `quantity`, `price` in body)
- **PUT /items/:id** : Update an existing item
- **DELETE /items/:id** : Soft delete an item

## Design
The UI features a modern, premium design with a dark mode base, glassmorphism panels, and smooth micro-interactions.
