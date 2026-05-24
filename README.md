# Job Board Platform

A scalable, production-ready Job Board Platform built with Express.js, Node.js, Prisma, PostgreSQL, and Next.js.

## Core Features
* Role-based Auth (Admin, Employer, Candidate)
* Comprehensive Job Listings with Filtering, Search, and Pagination
* Resume Uploads (PDF/DOCX)
* Application Tracking System (ATS)

## Prerequisites
* Docker & Docker Compose
* Node.js (v18+)

## Quick Start (Docker)
1. Clone the repository: `git clone <repo-url>`
2. Copy environment variables: 
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env