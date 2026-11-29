# 🌸 Nolana Floral Studio

## Project Overview

Nolana Floral Studio is a web application developed as a group project for the Web Application Development course at Centennial College.

The application aims to provide an online platform where customers can explore flowers and related floral products. It will include functionalities for managing flower products and user accounts.

The project is being developed in multiple phases, beginning with backend development, database integration, and API testing.

## Project Objectives

- Develop a functional flower shop web application.
- Implement a backend using Node.js and Express.js.
- Integrate MongoDB Atlas as the database.
- Develop RESTful APIs for managing users and flower products.
- Implement Create, Read, Update, and Delete (CRUD) operations.
- Implement user authentication and authorization.
- Test API endpoints using Postman.
- Develop a frontend and integrate it with the backend in a later phase.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime environment |
| Express.js | Backend web framework |
| MongoDB Atlas | Cloud database |
| Yarn | Package management |
| Git & GitHub | Version control and collaboration |
| Postman | API development and testing |
| Jira | Project management |
| React + Vite | Frontend development (Part 2) |
| Material UI (MUI) | UI components and theme |
| React Router | Page navigation |

## Project Development Phases

### Part 1 – Backend Development and API Testing

- Initial project setup.
- MongoDB database and collection configuration.
- Backend development using Node.js and Express.js.
- RESTful API development.
- CRUD operations for users and flower products.
- Authentication and authorization.
- API testing using Postman.

### Part 2 – Frontend Development

- Develop the user interface using React.
- Implement frontend functionality.
- Integrate the frontend with backend APIs.
- Test the complete application.

### Part 3 – Project Presentation and Demonstration

- Prepare a PowerPoint presentation containing two slides introducing the project and team members.
- Include the team name, logo, members' full names, student IDs, roles, course information, and project details.
- Record a short video presentation demonstrating the application's functionality.
- Demonstrate the main features and operations of the application.
- Explain the code and technologies used to implement the application's features.
- Showcase the backend, database integration, APIs, and other implemented functionalities.
- Ensure the video has clear audio and screen resolution so that the application and code are easy to view.
- Publish the demonstration video on YouTube or another supported streaming platform and provide the video link.

## Running the project locally

```bash
# 1. API
yarn server:install
cp server/.env.example server/.env      # then fill MONGODB_URI and JWT_SECRET
yarn server:seed                        # loads categories, products, users and orders
yarn server:dev                         # http://localhost:3000/api

# 2. Client (new terminal)
yarn client:install
cp client/.env.example client/.env
yarn client:dev                         # http://localhost:5173
```

Demo accounts (from `seed.js`): `admin@floralstudio.test / admin@1234` (admin) and `amir@example.com / amir@1234` (customer).
See `docs/PART2_GUIDE.md` for the client structure, Git workflow and Jira backlog.

## Team Collaboration

Our team uses the following tools to coordinate development:

- **GitHub:** Source code management, branches, pull requests, and code reviews.
- **Jira:** Task management and project progress tracking.
- **MongoDB Atlas:** Shared cloud database environment.

All team members will contribute to the development process and collaborate through GitHub pull requests.

## Project Status

**Status:** Part 2 – Frontend / Backend integration in progress

This repository is currently being prepared for the first project release. Development features and implementation details will be updated as the project progresses.

---

**Project Name:** Nolana Floral Studio

**Course:** Web Application Development

**Institution:** Centennial College