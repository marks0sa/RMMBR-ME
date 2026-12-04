# RMMBR-ME Backend

Spring Boot REST API for RMMBR-ME. Java 21, Maven.

## Run locally

From this folder:
- Build and test: `./mvnw verify`
- Run the app: `./mvnw spring-boot:run`
- Health check: `http://localhost:8080/actuator/health` should return `{"status":"UP"}`


## Package structure
Code is grouped by feature, not by technical layer. The root package is `io.github.marks0sa.rmmbr`. Spring scans from there downward, so main class stays at the root.

Planned layout:

```
io.github.marks0sa.rmmbr
├── contact/   controller, service, repository, entity, DTOs
├── place/     controller, service, repository, entity, DTOs
├── user/      controller, service, repository, entity, DTOs
└── config/    security and other shared setup
```

Packages are created when the first class for that feature is added.

No Lombok: boilerplate is written by hand, and DTOs use records.

### Why organized by feature

The project is built in vertical slices, where each feature is implemented through every layer before the next starts. Grouping by feature keeps one slice in place, so a change touches one package instead of files spread across `controller/`, `service/`, and `repository/`.

### Layers inside each feature

- **Controller:** handles HTTP requests and responses. No business logic.
- **Service:** holds business logic, rules, and transactions, acting as middleman between controller and repositories.
- **Repository:** database access handling CRUD operations.
- **Entity:** mirrors a database table.
- **DTO:** the shape of data sent to and from the API. Kept separate so entities (and fields like `password_hash`) are not exposed.

### Trade-offs

- It is less familiar than the layer-based layout common in school projects and tutorials.
- Shared code needs a home. For now that is `config/`, and a `common/` package may be added if repeated logic appears.
