# Research Project Management Tool

![Year](https://img.shields.io/badge/Built%20in-2022-blue)
![SLIIT](https://img.shields.io/badge/SLIIT-Year%203%20%C2%B7%20SE3040-orange)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![React](https://img.shields.io/badge/React%2018-20232A?logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-C21325?logo=jest&logoColor=white)

A MERN web application for running undergraduate research projects: students form groups, register topics, request supervisors and submit work, while staff review topics, publish marking schemes and release marks.

> **Archived university project.** Built April–June 2022 (SLIIT Year 3, Application Frameworks, SE3040) by a **group of four students**. It is published here with a fresh history, with personal data and credentials removed and a few bugs fixed.

## My contribution

- Student sign-up and sign-in
- Student profile: view, edit and delete
- Research group management: register and list groups, frontend and API
- Shared header, sidebar and routing work

The other modules were built by my teammates.

## Features

| Role | What they can do |
|---|---|
| Student | Register and sign in, manage a profile, register a group and topic, request a supervisor, submit documents and videos |
| Staff | Register with research interests, review topics and supervision requests, evaluate submissions |
| Admin | Sign in, create submission types, upload marking schemes |

## Screenshots

| Staff sign-up | Topic document submission |
|---|---|
| ![Staff sign-up form](docs/staff-sign-up.png) | ![Topic document submission form](docs/topic-document-submission.png) |

| Video submission | Submission types |
|---|---|
| ![Video submission form](docs/video-submission.png) | ![Add submission types form](docs/submission-types.png) |

### Use cases

![Use case diagram for students, supervisors, panel members and admins](docs/use-case-diagram.png)

## Tech stack

- **Frontend:** React 18, React Router 5, Material UI, Axios, Parcel
- **Backend:** Node.js, Express, Mongoose, JWT, bcrypt, Nodemailer
- **Database:** MongoDB
- **File storage:** Cloudinary (unsigned uploads from the browser)
- **Testing:** Jest and Supertest

## Getting started

You need Node.js 18 or later and a MongoDB instance.

```bash
# API: http://localhost:8070
cd backend
cp .env.example .env
npm install
npm run dev
```

```bash
# Web client: http://localhost:3000
cd frontend
cp .env.example .env
npm install
npm start
```

The client expects the API on port 8070. Uploads need a Cloudinary account, and Google sign-in and the footer map need your own keys; both are described in `.env.example`.

There is no admin sign-up page. Create the first admin through the API:

```bash
curl -X POST http://localhost:8070/admin/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","email":"admin@example.com","password":"change-me-please"}'
```

Run the API test, which needs `MONGODB_URL` to point at a test database:

```bash
cd backend
npm test
```

## Project structure

```
backend/    Express API: controllers, models, routes, middleware
frontend/   React client, one folder per module under src/components
docs/       Screenshots and use case diagram
```

## Known limitations

This is coursework, not production software:

- Only account deletion checks the JWT. The other endpoints, including admin sign-up, are open.
- Google sign-in stores the Google token in the browser but is not verified by the API.
- Some menu entries (support, feedback) point to pages that were never built.
- Photographs from the original submission are replaced with placeholders.
