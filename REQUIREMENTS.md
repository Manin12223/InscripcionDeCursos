# Course Enrollment System - Requirements Document

## 1. Project Idea

The **Course Enrollment System** is a distributed web application for managing
free course enrollments. It allows an educational center to register courses,
students, and enrollments, track payment statuses, manage seat availability,
and view summary reports through an interactive dashboard.

## 2. General Objective

Develop a full-stack solution with a layered ASP.NET Core Web API backend,
SQL Server database, and a React + TypeScript frontend, applying distributed
architecture, separation of concerns, and Object-Oriented Programming concepts.

## 3. Scope

The system covers the management of courses, students, and enrollments,
including CRUD operations, business validations, seat availability control,
payment tracking, and a reporting dashboard. It does not include advanced
authentication, scheduling, or financial management.

## 4. Architecture

| Layer          | Project                          | Responsibility                                      |
|----------------|----------------------------------|-----------------------------------------------------|
| Frontend       | CourseEnrollment.Frontend        | React + TypeScript UI that consumes the REST API.   |
| API            | CourseEnrollment.API             | REST controllers for all entities + Dashboard.      |
| Application    | CourseEnrollment.Application     | DTOs, validations, and business service logic.      |
| Infrastructure | CourseEnrollment.Infrastructure  | DbContext, repositories, EF Core, SQL Server.       |
| Domain         | CourseEnrollment.Domain          | Entities, BaseEntity, and navigation properties.    |

## 5. Functional Requirements

| Code  | Requirement                                                                 | Priority |
|-------|-----------------------------------------------------------------------------|----------|
| RF-01 | Register courses with name, description, and total seats.                   | High     |
| RF-02 | List, query, edit, and delete courses.                                      | High     |
| RF-03 | Register students with first name, last name, ID number, email, and phone.  | High     |
| RF-04 | List, query, edit, and delete students.                                     | High     |
| RF-05 | Create enrollments associating a student with a course.                     | High     |
| RF-06 | Validate that a course has available seats before creating an enrollment.   | High     |
| RF-07 | Track enrollment status: Pending, Paid, Cancelled.                          | High     |
| RF-08 | Automatically decrease available seats when an enrollment is created.       | High     |
| RF-09 | Restore available seats when an enrollment is cancelled or deleted.         | High     |
| RF-10 | Show a dashboard with total courses, students, enrollments, and revenue.    | High     |
| RF-11 | Show a chart with enrollments grouped by course.                            | Medium   |
| RF-12 | Show a chart with enrollments grouped by status (Pending/Paid/Cancelled).   | Medium   |
| RF-13 | Validate that no two students share the same identification number.         | High     |
| RF-14 | The frontend must consume the API and display forms, lists, and reports.    | High     |

## 6. Non-Functional Requirements

- The backend must be separated into layers; the API must not access DbContext directly.
- SQL Server must be used via Entity Framework Core.
- The API must respond with JSON and proper HTTP status codes.
- The frontend must run independently and consume the API over HTTP.
- CORS must be configured to allow the frontend to connect to the API.
- All code, variable names, and comments must be in English.

## 7. Entity Diagram

```
Course (Id, Name, Description, TotalSeats, AvailableSeats)
    |
    | 1 --- * Enrollment
    |
Enrollment (Id, StudentId, CourseId, EnrollmentDate, Status, AmountPaid)
    |
    | * --- 1 Student
    |
Student (Id, FirstName, LastName, IdentificationNumber, Email, Phone)
```

## 8. GitHub Repository

- Repository: https://github.com/Manin12223/InscripcionDeCursos
- Branches:
  - `main` → stable code
  - `develop` → Domain + Infrastructure layers
  - `feature/service-layer` → Application (service) layer
  - `feature/frontend` → React frontend + Dashboard endpoints
