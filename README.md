# RMMBR-ME

Rolodex style app to help remember the names of acquaintances you meet day-to-day. Record who they are, what you talked about, and where you met.
 
 **Live demo (frontend skeleton):** https://rmmbr.marksosa.dev

> **Status:** Early development. 
> The backend and frontend skeletons and CI are in place. Feature work has not started.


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

Backend and frontend run instructions are in [`backend/README.md`](backend/README.md) and [`frontend/README.md`](frontend/README.md).

## Continuous integration

GitHub Actions runs [`.github/workflows/ci.yml`](.github/workflows/ci.yml) on every pull request targeting `main` and on every push to `main`. Two jobs run in parallel:

- **Backend:** sets up JDK 21 (Temurin), then runs `./mvnw verify` in `backend/`. This compiles the code, runs the tests, and packages the jar.
- **Frontend:** sets up Node from [`frontend/.nvmrc`](frontend/.nvmrc), then runs `npm ci`, `npm run lint`, `npm test`, and `npm run build` in `frontend/`.

Both jobs should pass before a change is merged. CI runs the same commands used locally, so a failure can be reproduced on your machine.


### Design notes

- **Dependency caching.** Maven and npm downloads are cached, keyed on a hash of `backend/pom.xml` and `frontend/package-lock.json`. Caching only saves download time. Tests and builds always run.
- **Least privilege.** The workflow token has read-only access to repository contents.
- **One workflow file, no path filters.** Both jobs run on every change, which keeps required checks simple once branch protection is on.
- **No database yet.** The backend tests don't need PostgreSQL. A database service will be added when the first test requires one.
- **Pinned versions.** Java and Node versions are fixed, and actions are pinned to major version tags.

### Branch protection

`main` is protected by a branch protection rule:

- Changes go through a pull request. Direct pushes to `main` are not the normal workflow.
- The `Backend` and `Frontend` checks are required to pass before a pull request can be merged.
- No approvals are required, because there is one contributor and GitHub does not allow approving your own pull request.
- Administrator bypass is allowed. It exists as a safety valve for when CI itself is broken, not for skipping failing tests. If it is ever used, the cause is fixed in the next pull request.

## Project structure

- `backend/`: Spring Boot API
- `frontend/`: React app
- `docs/adr/`: architecture decision records explaining key design choices
- `.github/workflows/`: CI workflow

## Documentation

Design decisions are recorded in [`docs/adr/`](docs/adr/).


## License

MIT. See [LICENSE](LICENSE).





