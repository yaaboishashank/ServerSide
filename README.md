# ServerSide

Day-by-day practice projects for building a Node.js server with Express and MongoDB. Each `day-*` folder is a separate project with its own `package.json`, so run `npm install` inside the folder you want to try.

All projects use ES modules (`"type": "module"`).

## Folders

| Folder | What it covers |
| --- | --- |
| `day-1` | Express server with an in-memory notes API. Notes live in an array, so they reset when the server restarts. Listens on port 3000. |
| `day-2` | First MongoDB connection with Mongoose, and a note model with `title` and `description`. The server only connects to the database and starts on port 3000. |
| `day-2.0` | Notes API backed by MongoDB. Note model with `title` (3 to 100 characters) and `discription`, both required. |
| `day-3` | Notes project structure split into `app`, `config`, `model` and `routes` folders. Reads the database URL from a `.env` file, logs requests with Morgan, and has a `/health` route. Listens on port 6001. |

## Routes

`day-1` and `day-2.0` expose the same notes routes:

- `POST /notes` creates a note.
- `GET /notes` lists notes.
- `PATCH /notes/:index` (`day-1`) or `/notes/:id` (`day-2.0`) updates a note.
- `DELETE /notes/:index` (`day-1`) or `/notes/:id` (`day-2.0`) deletes a note.

`day-3`:

- `GET /health` returns `{ "status": "ok", "message": "Server is healthy" }`.

## Run a project

```bash
cd day-3
npm install
```

For `day-3`, create a `.env` file in the folder with your own MongoDB connection string:

```
MONGO_URI=<your MongoDB connection string>
```

Then start the server:

```bash
npm run dev      # day-3, uses nodemon
node server.js   # day-1 and day-2.0
```

## Stack

Node.js, Express 5, Mongoose, dotenv, Morgan.
