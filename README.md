# Lumos Discussion Thread System

A full-stack discussion platform built with Node.js, Express, MongoDB, and React. This project features a modern dark theme UI and supports nested threading for comments.

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)

### Frontend
- React (Vite)
- Tailwind CSS v4
- DiceBear API (for avatars)

## Features

- **Discussions**: Create and view text-based posts.
- **Threaded Comments**: Support for infinitely nested replies.
- **Modern UI**: High-contrast dark theme with gradient accents and glassmorphism effects.
- **Avatars**: Deterministic robotic avatars generated based on unique IDs.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB running locally or a connection string

### Backend Setup

1. Navigate to the backend directory:
   cd backend

2. Install dependencies:
   npm install

3. Configure Environment Variables:
   Create a .env file in the backend directory with the following:
   MONGO_URI=mongodb://localhost:27017/lumos
   PORT=5001

4. Start the server:
   npm start

The backend will run on port 5001.

### Frontend Setup

1. Navigate to the frontend directory:
   cd frontend

2. Install dependencies:
   npm install

3. Start the development server:
   npm run dev

The frontend will usually run on http://localhost:5173.

## API Endpoints

### Posts
- GET /posts - Retrieve all posts
- GET /posts/:id - Retrieve a specific post
- POST /posts - Create a new post

### Comments
- GET /comments/:postId - Retrieve comments for a post (nested structure)
- POST /comments - Add a comment or reply

## License

This project is open source and available under the MIT License.
