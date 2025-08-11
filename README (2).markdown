# Udyam Registration Mimic Project

## 🚀 Setup Instructions

### **Prerequisites**
- Node.js (v18 or later) and npm installed.
- PostgreSQL running locally or via Docker (`docker run --name postgres-db -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres`).
- Git (optional, for version control).

### **Frontend**
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   - Runs on: `http://localhost:5173`
   - The frontend interacts with the backend at `http://localhost:4000/api/submit`.

### **Backend**
1. Set up the PostgreSQL database:
   - Create a database named `udyam_db` (e.g., via `psql`: `CREATE DATABASE udyam_db;`).
   - Create a `.env` file in the `backend` directory:
     ```env
     DATABASE_URL="postgresql://postgres:password@localhost:5432/udyam_db?schema=public"
     ```
     Adjust `user`, `password`, and `host` as per your setup.

2. Navigate to the backend directory:
   ```bash
   cd backend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Generate Prisma client and apply migrations:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

5. Start the backend server:
   ```bash
   npm start
   ```
   - Runs on: `http://localhost:4000`

### **Testing**
1. Run backend tests:
   ```bash
   cd backend
   npm test
   ```
   - Tests validation logic using Jest (e.g., invalid PAN, empty fields).

### **Deployment (Bonus)**
1. Build Docker images:
   - Frontend: `docker build -f Dockerfile.frontend -t udyam-frontend .`
   - Backend: `docker build -f Dockerfile.backend -t udyam-backend .`

2. Run locally with Docker:
   - Backend: `docker run -p 4000:4000 --env-file backend/.env udyam-backend`
   - Frontend: `docker run -p 5173:4173 udyam-frontend`

3. Deploy:
   - **Frontend**: Build with `npm run build` in `frontend`, deploy `dist/` to Netlify/Vercel.
   - **Backend**: Push to Railway/Heroku, set `DATABASE_URL` env var, and link to a PostgreSQL instance.

### **Usage**
- Open `http://localhost:5173`.
- Step 1: Enter a 12-digit Aadhaar number and name, click "Validate & Generate OTP" (simulated), then enter a 6-digit OTP to proceed.
- Step 2: Select organization type, enter a valid PAN (e.g., ABCDE1234F), optionally enter a PIN code for auto-filled city/state, and submit.
- Check database (`npx prisma studio`) for stored submissions.

### 📌 Tech Stack
- **Frontend**: React (Vite, JavaScript)
- **Backend**: Node.js (Express, Prisma)
- **Database**: PostgreSQL
- **Testing**: Jest
- **Containerization**: Docker

### **Notes**
- **CORS**: If frontend can't reach backend, add `cors` to `backend/src/index.js`:
  ```js
  const cors = require('cors');
  app.use(cors());
  ```
  Install with `npm install cors`.
- **Git**: Initialize with `git init`, commit files, and push to a repository.
- **Scraping**: Uses provided JSON schema; for real scraping, use Puppeteer locally.