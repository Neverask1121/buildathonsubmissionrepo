# Hyderabad Grooming Marketplace

Production-ready monorepo for an AI-powered grooming marketplace focused on Hyderabad.

## Stack

- React + TypeScript + Tailwind CSS
- Node.js + Express
- PostgreSQL
- Firebase Authentication
- Groq API for chatbot, natural language search, and recommendations

## Structure

- `apps/api` - REST API server
- `apps/web` - React frontend
- `packages/shared` - shared types, schema, and utilities

## Setup

1. Copy `.env.example` to `.env` and fill the values.
2. Install dependencies.
3. Start both apps with `npm run dev`.

## Production notes

- Backend validates Firebase bearer tokens when Firebase Admin credentials are present.
- AI features gracefully degrade to deterministic search and recommendation logic if Groq is unavailable.
- Sample seed data is included for local development.
