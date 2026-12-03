# RMMBR-ME Data Model

Draft schema for MVP (v1.0). It follows ADR-006: a place is its own record owned by a user, and a contact optionally references one place. 


## Diagram

```mermaid
erDiagram
    USERS ||--o{ CONTACTS : owns
    USERS ||--o{ PLACES : owns
    PLACES |o--o{ CONTACTS : "met at"

    USERS {
        int user_id PK
        text email UK
        text name
        text password_hash
        timestamptz created_at
        timestamptz updated_at
    }

    CONTACTS {
        int contact_id PK
        int user_id FK
        text first_name
        text last_name "nullable"
        int place_id FK "nullable"
        text description "nullable"
        text fun_facts "nullable"
        date date_met
        timestamptz created_at
        timestamptz updated_at
    }

    PLACES {
        int place_id PK
        int user_id FK
        text place_name
        timestamptz created_at
        timestamptz updated_at
    }
```

Mermaid cannot show composite keys, check constraints, or delete behavior.
Those are described below.

## Tables

### users

| Column | Type | Rules |
|---|---|---|
| user_id | auto-incrementing int | PK, required |
| email | text | Required, unique, stored lowercase |
| name | text | Required |
| password_hash | text | Required |
| created_at | timestamptz | Required |
| updated_at | timestamptz | Required, set by the application |

### contacts

| Column | Type | Rules |
|---|---|---|
| contact_id | auto-incrementing int | PK, required |
| user_id | int | FK to users, required |
| first_name | text | Required |
| last_name | text | Optional |
| place_id | int | FK to places, optional (composite FK with user_id, see Cross-user Safety) |
| description | text | Optional |
| fun_facts | text | Optional |
| date_met | date | Required |
| created_at | timestamptz | Required |
| updated_at | timestamptz | Required, set by the application |

### places

| Column | Type | Rules |
|---|---|---|
| place_id | auto-incrementing int | PK, required |
| user_id | int | FK to users, required |
| place_name | text | Required |
| created_at | timestamptz | Required |
| updated_at | timestamptz | Required, set by the application |


## Design decisions

**Primary keys.** IDs are auto-incrementing integers because this is a small
database with minimal complexity and no need to tie into other databases.

**Timestamps.** `timestamptz` accounts for time zones. `created_at` and
`updated_at` are both required. They are equal for a row that has never been
edited and differ afterward. The application updates `updated_at` on every
edit. `date_met` is a plain `date`, since only the day matters.

**Names.** `users` has a single `name`. A contact has a required
`first_name` and an optional `last_name`, since the full name is often unknown.

**Email.** The application trims, lowercases, and validates email with the
`@Email` bean validation. The database enforces uniqueness and a check
constraint that `email = lower(email)`, so mixed-case values cannot be stored.

**Place names.** The original casing is preserved for display. Uniqueness is
enforced per user and case-insensitively with a unique index on
`(user_id, lower(place_name))`. Two users can each have a place named "Gym".


## Cross-user Safety

Every contact and place belongs to one user. Two protections keep users apart:

1. **Queries.** The application scopes every query by the logged-in user's ID. 
Requesting another user's contact or place returns "not found". 
Automated tests should cover this by logging in as user A and requesting user B's data.

2. **Composite foreign key.** `places` has a unique constraint on `(place_id, user_id)`. `contact` references that pair, so a contact cannot point to a place owned by a different user, even if application code has a bug.


## Deletion behavior

- **Deleting a user:** cascades to that user's contacts and places.

- **Deleting a contact:** removes only that row.

- **Deleting a place:** does not delete contacts. Those contacts become placeless by setting only `place_id` to null. Because of the composite foreign key, the delete rule must name `place_id` as the column to null,
otherwise it would also try to null the required `user_id`. This is supported in PostgreSQL 15 and later. The UI warns how many contacts use a place before the user confirms the delete. This lets contacts survive a place deletion without the user having to reassign them first.


## Indexes

Primary keys and unique constraints are indexed automatically. Foreign key columns are not. 
Listing contacts, filtering by place, and clearing a deleted
place from contacts would otherwise scan every row.

| Table | Index | Purpose | Created |
|---|---|---|---|
| users | `user_id` (PK) | Lookup by ID | Automatic |
| users | `email` (unique) | Login by email | Automatic |
| contacts | `contact_id` (PK) | Lookup by ID | Automatic |
| contacts | `(user_id, place_id)` | List my contacts, filter by place, find a place's contacts on delete | Manual |
| places | `place_id` (PK) | Lookup by ID | Automatic |
| places | `(place_id, user_id)` (unique) | Target of contact's composite foreign key | Automatic |
| places | `(user_id, lower(place_name))` (unique) | Per-user name rule, list my places | Manually written (unique index) |

`user_id` comes first in the contact index because an index can serve queries
on its leading columns: `user_id` alone, or `user_id` with `place_id`.

Contact search uses simple substring matching (ADR-005), which these indexes
do not speed up. This is acceptable at this app's scale.


## Out of scope for the MVP

Quiz tracking (v1.1), place coordinates and venue details (v1.2), and tags.