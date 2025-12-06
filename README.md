# Clothing Ecommerce Project

This is a full-stack clothing ecommerce application with separate frontend (React) and backend (Node.js/Express, MongoDB) projects.

## Project Structure

```
clothing-ecommerce1/
  backend/      # Node.js/Express API
  frontend/     # React frontend
```

---

## Getting Started

### 1. Clone the Repository

```
git clone <your-repo-url>
cd clothing-ecommerce1
```

---

## Backend Setup

### Prerequisites
- Node.js (v14 or higher recommended)
- MongoDB (local or cloud, e.g., MongoDB Atlas)

### Installation
```
cd backend
npm install
```

### Create `.env` file
Create a `.env` file in the `backend` directory with the following variables:

```
# === DATABASE & SERVER CONFIG ===
MONGO_URI=
JWT_SECRET=
PORT=5001
CLIENT_URL=http://localhost:3000

# === EMAIL CONFIG (GMAIL + APP PASSWORD) ===
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=
MAIL_PASS=
MAIL_FROM=
```

- Replace values as needed for your environment.

### Running the Backend
```
npm start
```
- The backend will typically run on `http://localhost:5000` (check your `server.js` for the port).

---

## Frontend Setup

### Prerequisites
- Node.js (v14 or higher recommended)

### Installation
```
cd frontend
npm install
```

### (Optional) Create `.env` file for Frontend
If you need to set environment variables (e.g., API base URL), create a `.env` file in the `frontend` directory:

```
REACT_APP_API_URL=http://localhost:5000
```

### Running the Frontend
```
npm start
```
- The frontend will typically run on `http://localhost:3000`.

---

## Additional Notes
- Make sure MongoDB is running before starting the backend.
- For email features, use valid credentials or set up a test SMTP service.
- For production, update environment variables and security settings accordingly.

---

## License
MIT
