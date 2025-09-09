# Customer Support Chat System Backend

This is a Node.js backend for a real-time customer support chat system built with TypeScript, Express, MongoDB, Socket.IO, and JWT authentication. It follows the MVC architecture.

## Features
- User roles: Customer, Agent, Admin
- Support ticket creation and assignment
- Real-time chat between customers and agents
- Agent availability management
- Ticket status updates

## Tech Stack
- Node.js, Express, TypeScript
- MongoDB (Mongoose)
- Socket.IO
- JWT authentication

## Project Structure
- `models/` – Mongoose schemas
- `controllers/` – Business logic
- `routes/` – API endpoints
- `services/` – Utilities, Socket.IO
- `middlewares/` – Auth, error handling

## Getting Started
1. Install dependencies: `npm install`
2. Configure environment variables in `.env`
3. Start the server: `npm run dev`

## Scripts
- `npm run dev` – Start server in development mode
- `npm run build` – Compile TypeScript
- `npm start` – Start server from compiled JS

## License
MIT
