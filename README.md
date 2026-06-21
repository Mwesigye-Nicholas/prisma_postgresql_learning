
📚 Overview

This repository contains my journey mastering Prisma ORM with PostgreSQL. I've built a solid foundation in database management, schema design, and type-safe database operations using Prisma.

🛠️ Technologies Used
Technology	Purpose
Prisma ORM	Type-safe database client and schema management
PostgreSQL	Local database (port 5432)
TypeScript	Type-safe application code
tsx	Run TypeScript files directly

📦 Project Setup
Prerequisites
Node.js installed

PostgreSQL installed locally

Installation

# Clone the repository
git clone (https://github.com/Mwesigye-Nicholas/prisma_postgresql_learning)

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database credentials

# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push

📁 Project Structure

├── prisma/
│   ├── schema.prisma          # Database models and configuration
│   └── migrations/            # Migration history
├── generated/
│   └── prisma/                # Auto-generated Prisma Client
├── script.ts                  # Prisma Client configuration
├── test.ts                    # Example usage and testing
├── .env                       # Environment variables
├── prisma.config.ts           # Prisma configuration
└── package.json               # Dependencies and scripts

# 🔑 Key Concepts Mastered

# 1. Prisma Schema Definition

. Defining models with fields, types, and relations

. Using attributes: @id, @default(), @unique, @relation   

# 2. Prisma Client

CRUD Operations: create(), findMany(), update(), delete()

Query Methods: findUnique(), findFirst(), count()

Advanced Queries: Filtering, sorting, pagination

# 3. Database Management

prisma db push - Push schema changes

prisma migrate - Create and apply migrations

prisma generate - Generate Prisma Client

# 4. Connection Setup

PostgreSQL adapter for production-ready connections

Environment variables management with dotenv

Connection pooling with @prisma/adapter-pg

🚀 Common Commands

# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push

# Open Prisma Studio (GUI)
npx prisma studio

# Run TypeScript file
npx tsx test.ts


💡 Key Takeaways

✅ Type-safe database operations - No more raw SQL strings!

✅ Auto-generated client - Always in sync with your schema

✅ Easy migrations - Version control for your database schema

✅ Intelligent query building - Autocomplete and error prevention

✅ Production-ready - Adapter support for connection pooling

