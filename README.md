# Message Board

A simple message board built with **Node.js and Express**. Users enter a name and a message, and the message appears in a shared chat-style list. Messages are saved to a JSON file on the server, so they survive page refreshes and server restarts. The page also checks for new messages every 3 seconds.

## Features

- Send and view messages (name, text, timestamp)
- Messages persist in `data/messages.json`
- Auto-refresh every 3 seconds (polling)
- Server-side validation (empty name or message is rejected)
- Responsive, chat-style UI

## Tech Stack

- **Backend:** Node.js, Express 5, dotenv
- **Frontend:** HTML, CSS, vanilla JavaScript
- **Storage:** JSON file (`data/messages.json`)
- **Dev tool:** nodemon

## Project Architecture

```
├── server.js                # App entry point: loads env, serves static files, mounts API
├── routes/
│   └── messageRoutes.js     # GET/POST /api/messages + load/save logic for the JSON file
├── public/                  # Frontend, served statically by Express
│   ├── index.html           # Page structure
│   ├── style.css            # Styling
│   └── app.js               # Fetches, renders and sends messages
├── data/
│   └── messages.json        # Saved messages (auto-created, git-ignored)
├── nodemon.json             # Stops nodemon restarting when data/ changes
├── .env                     # Local config, e.g. PORT (git-ignored)
└── package.json
```

**How it works**

```
Browser (public/app.js)  --fetch-->  Express (server.js)  -->  routes/messageRoutes.js  -->  data/messages.json
```

1. On startup, the server loads `data/messages.json` into an in-memory array.
2. `GET /api/messages` returns all messages.
3. `POST /api/messages` validates `{ name, text }`, adds a timestamp, pushes it to the array, and writes the array back to the file.
4. The frontend loads messages on page load and then every 3 seconds, and re-renders the list.

## API

| Method | Endpoint        | Body                  | Response                                  |
|--------|-----------------|-----------------------|-------------------------------------------|
| GET    | `/api/messages` | -                     |  array of `{ name, text, timeStamp }` |
| POST   | `/api/messages` | `{ "name", "text" }`  | on success, `400` if name/text is empty |

## Setup Guide

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher (includes npm)
- Git

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/krushna1406/skill-me-w1.git
   cd skill-me-w1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   ```bash
   npm install -D nodemon # Optional
   ```

3. **Create the environment file (.env)** (optional, the default port is 3000)
   ```bash
   echo "PORT=3000" > .env
   ```

4. **Create messages.json file**
- Create data/ folder inside main project folder and messages.json in data/ . 
- Add  ```[ ]``` brackets to initialize empty array

5. **Start the server**
   ```bash
   npm start          # normal mode
   # or
   npm run dev        # auto-restart on code changes (nodemon)
   ```

6. **Open the app** at [http://localhost:3000](http://localhost:3000)

The `data/` folder and `messages.json` are created automatically when the first message is sent.

## Scripts

| Command       | Description                              |
|---------------|------------------------------------------|
| `npm start`   | Run the server with Node                 |
| `npm run dev` | Run the server with nodemon (auto-reload) |