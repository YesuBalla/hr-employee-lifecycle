# HR Employee Lifecycle & Audit System

## Overview
This is a simple HR Employee Lifecycle & Audit System built as part of a full-stack assessment.
The application allows HR users to view employees, track lifecycle events over time, and understand an employee’s history at a glance.

The focus of this solution is on clarity, clean structure, and practical handling of data rather than advanced UI polish.

---

## Tech Stack
- **Frontend:** React.js, Material UI (MUI)
- **Backend:** Node.js, Express.js
- **Database:** SQLite (provided database file)

---

## Features
- Employee list with server-side pagination
- Filter employees by status and department
- Search employees by name
- View detailed employee profile
- Track employee lifecycle events (HIRED, PROMOTED, TRANSFERRED, EXITED)
- Add new lifecycle events with validation
- Responsive, dashboard-style UI
- Independent scrolling for lifecycle history (no page-level scrolling)

---

## Performance Considerations
- Server-side pagination is used to efficiently handle large datasets.
- Filtering and search are applied at the database level using indexed columns.
- Only required data is fetched and rendered at any given time to minimize UI overhead.

---

## Logging
- Basic request logging is implemented using **Morgan**.
- Logs include HTTP method, endpoint, response status, and response time.
- Logging is intended for development and debugging purposes.

---

## API Testing (Postman)
- A **Postman collection** is included in this repository for easy API testing.
- The collection covers key endpoints such as:
  - Employee listing with pagination and filters
  - Employee detail retrieval
  - Lifecycle event retrieval
  - Adding new lifecycle events
- This allows reviewers to quickly verify backend functionality without setting up a frontend.

> Import the Postman collection into Postman and ensure the backend server is running on `http://localhost:5000`.

---

## Database
- Uses the SQLite database file provided with the assessment.
- The existing schema and constraints were preserved.
- No schema changes were made unless required for lifecycle tracking.
- Lifecycle events follow predefined event types.
- Employee status is updated automatically when applicable  
  (e.g., `EXITED → INACTIVE`).

---

## How to Run the Project

### Backend
```bash
cd backend
npm install
npm start
```

Server runs on:
```
http://localhost:5000
```

---

### Frontend
```bash
cd frontend
npm install
npm start
```

Frontend runs on:
```
http://localhost:5173
```

---

## Assumptions
- Single HR user (no authentication required)
- Internal admin-style application
- Desktop-first usage with responsive support for smaller screens
- Lifecycle event types are predefined and controlled

---

## Limitations
- No authentication or authorization
- No production deployment configuration
- Minimal UI theming (focus is on functionality and layout)

---

## Notes
This project is intentionally kept simple and readable to demonstrate core full-stack concepts,
database-driven filtering, API testing via Postman, and clean UI structure.
