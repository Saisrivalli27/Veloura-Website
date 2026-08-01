# Veloura E-Commerce Platform

Veloura is a portfolio-ready women’s clothing e-commerce website that provides an exceptional premium shopping experience, clean architecture, and responsive behavior.

## Tech Stack
* **Frontend**: React.js with TypeScript, Vite, Tailwind CSS, React Router, Redux Toolkit/Zustand, Lucide React, Framer Motion.
* **Backend**: Java Spring Boot, Spring Security, JWT authentication, Spring Data JPA, REST APIs.
* **Database**: PostgreSQL (via Supabase).

## Prerequisites
* Node.js (v18+)
* Java (v17+)
* Maven
* PostgreSQL database (e.g., Supabase)

## Local Setup

### 1. Database Setup
1. Create a Supabase project or any local PostgreSQL database.
2. Run the SQL scripts in `database/schema.sql` to build the tables.
3. Run `database/seed.sql` to populate sample data.

### 2. Backend Setup
1. Navigate to `/backend`.
2. Copy `src/main/resources/application.yml.example` to `src/main/resources/application.yml`.
3. Update the database URL, username, password, and JWT secret in the configuration.
4. Run the Spring Boot application using Maven or your IDE.

### 3. Frontend Setup
1. Navigate to `/frontend`.
2. Run `npm install` to install dependencies.
3. Copy `.env.example` to `.env.local` and configure your backend API URL (usually `http://localhost:8080`).
4. Run `npm run dev` to start the Vite development server.

## Default Credentials
- **Admin**: admin@veloura.com / password
- **Customer**: customer@veloura.com / password
