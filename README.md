# RMMBR-ME

Rolodex style app to help remember the names of acquaintances you meet day-to-day. Record who they are, what you talked about, and where you met.

> **Status:** Early development. 
> Planning is done and project setup is in progress.


## Planned features

- Add, edit, search, and delete contacts with notes
- Group and filter contacts by the place you met them
- Quiz mode to practice remembering names
- Optional location capture with venue suggestions


## Planned tech stack

- **Frontend:** React, TypeScript
- **Backend:** Java 21, Spring Boot, Maven
- **Database:** PostgreSQL 19
- **Tooling:** Docker, GitHub Actions


## Getting started

Versions below are the ones this project was set up and tested with.

| Tool  | Version | Check |
|------ |---------|-------|
| Java (Temurin) | 21 | `java -version` |
| Maven | 3.9.16 | `mvn -v` |
| Node.js  | 26.13.1 | `node -v` |
| npm  | 12.2.3 | `npm -v` |
| Docker  | 29.7.2 | `docker --version` |


## Run the database locally

PostgreSQL runs in a Docker container, so nothing is installed on your machine.

1. Create a file named `rmmbr-postgres.env` in the repo root containing `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` with your own values. This file is git-ignored and must never be committed. 

2. Start the container:

   ```bash
    docker run -d --name rmmbr-postgres --env-file rmmbr-postgres.env \
      -p 127.0.0.1:5432:5432 -v rmmbr-pgdata:/var/lib/postgresql postgres:19
   ```

Backend and frontend setup will be added once those projects exist.


## Project structure

- `backend/`: Spring Boot API
- `frontend/`: React app
- `docs/adr/`: architecture decision records explaining key design choices


## Documentation

Design decisions are recorded in [`docs/adr/`](docs/adr/).


## License

MIT. See [LICENSE](LICENSE).
