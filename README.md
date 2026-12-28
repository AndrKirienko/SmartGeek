# SmartGeek

SmartGeek is an online learning platform: course catalog, mentors, modules, lessons, categories, and student messages. I built the product from the idea through database design, backend architecture, client state, and UI.

<img width="1920" height="1080" alt="smartgeek-01-home" src="https://github.com/user-attachments/assets/2337b171-a9d1-4608-85ca-691eda886c5f" />
<img width="1920" height="1080" alt="smartgeek-02-courses" src="https://github.com/user-attachments/assets/6ba96496-401c-43eb-b16c-123ba9bd21d9" />
<img width="1622" height="938" alt="Screenshot from 2026-12-28 12-22-11" src="https://github.com/user-attachments/assets/cb428477-f6e3-4cae-8f24-bf4115fdbb3f" />


## Stack

| Layer | Technologies |
|---|---|
| App | Next.js Pages Router, React, TypeScript |
| UI | Tailwind CSS, Formik |
| Client state | Redux Toolkit, redux-saga, next-redux-wrapper, normalizr |
| DI | Awilix on server and client, `reflect-metadata` |
| API | Next.js API routes, controller decorators, AJV validation |
| DB | MySQL, Sequelize, sequelize-cli migrations and seeders |
| Auth | Passport local strategy, bcrypt, Redis sessions |

## Features

- Home, courses, course details with modules and lessons
- Mentor list and mentor profile
- Categories, modules, lessons, resources, messages
- Sign up, login, logout
- Roles: `student`, `mentor`, `admin`
- Enrollment tables for user courses and user lessons
- SSR pages that load domain data through the same controllers as the API

## What I did

I implemented SmartGeek from scratch:

- product idea and page map
- MySQL schema, migrations, and Faker seeders
- Sequelize models and associations
- service layer and controllers
- Awilix DI container
- decorator-based routing (`@GET`, `@POST`, `@USE`)
- AJV request validation and custom exceptions
- Passport + Redis session auth
- `composeServerSideProps` for SSR
- client DI, `BaseEntity`, saga auto-registration
- normalized Redux store
- UI: layout, catalog cards, mentor cards, course accordion, auth forms

## Architecture

```text
pages/api/*  ->  Controller.API()  ->  Service  ->  Sequelize  ->  MySQL
pages/*      ->  composeServerSideProps  ->  Controller  ->  normalize  ->  Redux
UI actions   ->  entity saga  ->  API  ->  ADD_ENTITIES
```

## Run locally
```bash
npm install
npm run dev
```
