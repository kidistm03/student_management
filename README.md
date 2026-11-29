# Student Management REST API

## Project Description

The Student Management REST API is a backend application built using Node.js and Express.js. It provides RESTful endpoints for managing student information, searching and filtering student records, and generating student statistics.

The application uses an in-memory array to store student data.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman
- Git and GitHub

## Features

### 1. Student Management (CRUD)
- Create a new student.
- Retrieve all students.
- Retrieve a student by ID.
- Update an entire student record.
- Partially update student information.
- Delete a student.

### 2. Search and Filtering
- Search students by name or email.
- Filter students by status.
- Filter students by course.
- Filter students by minimum and maximum GPA.
- Combine multiple search and filtering conditions.

### 3. Student Statistics
- Calculate the total number of students.
- Calculate the average GPA.
- Count students by course.

### 4. Middleware
- **Logger Middleware:** Records incoming HTTP requests.
- **Validation Middleware:** Validates student information before creating or updating records.
- **Error Handling Middleware:** Handles application errors in a centralized way.

## Project Structure

```text
student-management-api/
├── controllers/
│   └── studentController.js
├── data/
│   └── students.js
├── middleware/
│   ├── logger.js
│   ├── validateStudent.js
│   └── errorHandler.js
├── routes/
│   └── students.js
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## API Endpoints

Base URL: `http://localhost:3000/api/students`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get all students |
| GET | `/:id` | Get a student by ID |
| POST | `/` | Create a student |
| PUT | `/:id` | Update a complete student record |
| PATCH | `/:id` | Partially update a student |
| DELETE | `/:id` | Delete a student |
| GET | `/search` | Search and filter students |
| GET | `/stats` | Get student statistics |

## Example Student JSON

```json
{
  "name": "Hana Bekele",
  "email": "hana@example.com",
  "age": 22,
  "course": "Software Engineering",
  "gpa": 3.8,
  "status": "Active"
}
```

## Search and Filtering Examples

Search by name:

```text
GET /api/students/search?search=Amina
```

Filter by course:

```text
GET /api/students/search?course=Software%20Engineering
```

Filter by status:

```text
GET /api/students/search?status=Active
```

Filter by minimum GPA:

```text
GET /api/students/search?minGpa=3.5
```

Combine filters:

```text
GET /api/students/search?status=Active&minGpa=3.5
```

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Student created successfully |
| 400 | Invalid request or validation error |
| 404 | Student or resource not found |
| 500 | Internal server error |

## Testing

The API endpoints were tested using Postman, including:

- Student CRUD operations.
- Search and filtering functionality.
- Student statistics.
- Input validation.
- Logger middleware.
- Centralized error handling.

## Data Storage

This project currently uses an in-memory JavaScript array to store student records. Therefore, changes to student data are lost when the server restarts.

