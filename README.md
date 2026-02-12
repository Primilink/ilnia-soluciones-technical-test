# Primitivo Vejar - Technical Test

## Project creation process

### Backend (Symfony 8)
Created project with `composer create-project symfony/skeleton backend`, then added the following dependencies:
- `nelmio/cors-bundle` - CORS handling for API requests from the frontend
- `symfony/maker-bundle` (dev) - Code generation utilities

### Frontend (React 19 + Vite + Tailwind CSS 4)
Created project with `npm create vite@latest frontend -- --template react`, then added:
- `tailwindcss` + `@tailwindcss/vite` - Utility-first CSS framework

## Prerequisites
- PHP >= 8.4
- Composer
- Node.js >= 20
- npm

## How to install and run the project

```bash
# 1. Clone the repository
git clone <repository-url>
cd ilnia-soluciones-technical-test

# 2. Install backend dependencies
cd backend
composer install

# 3. Install frontend dependencies
cd frontend
npm install

# 4. Start the backend server (port 8000)
cd backend
php -S localhost:8000 -t public

# 5. Start the frontend dev server (port 5173) in a separate terminal
cd frontend
npm run dev

# 6. Open http://localhost:5173 in your browser
```

## API endpoint

- `POST /api/sum` - Accepts a JSON payload with two numbers and returns their sum.

## Screenshots

![Successful request](Successful%20request%20-%20ilnia.png)

![Error request](Error%20request%20-%20ilnia.png)
