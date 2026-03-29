# Task Management API - Kyanon Entrance Test

This is a simple in-memory REST API for the Node.js Trainee entrance test. 

## How to run it

1. Open your terminal in this folder.
2. Run `npm install` to install Express.
3. Run `node index.js` to start the server.

The server will run on `http://localhost:3000`.

## Endpoints I created:

- `POST /tasks` : Create a task
- `GET /tasks` : Get the list of all tasks
- `GET /tasks/:id` : Get one task by its ID
- `PUT /tasks/:id` : Update a task
- `DELETE /tasks/:id` : Delete a task