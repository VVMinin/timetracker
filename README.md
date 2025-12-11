# React + Vite Time Tracker Application

This project is a time tracker application built with React, Redux, React Router on the frontend, and Express.js with MongoDB on the backend.

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

Before you begin, ensure you have the following installed:

*   **Node.js** (LTS version recommended)
*   **npm** (Node Package Manager, usually comes with Node.js)
*   **MongoDB** (Community Server or a cloud service like MongoDB Atlas)

### 1. Clone the Repository (if not already done)

```bash
git clone <your-repository-url>
cd timetracker
```

### 2. Install Dependencies

You need to install dependencies for both the frontend and the backend.

#### Frontend Dependencies

Navigate to the project root directory (`E:/timetracker/`) and install:

```bash
npm install
```

#### Backend Dependencies

Navigate to the backend directory (`E:/timetracker/backend/`) and install:

```bash
cd backend
npm install
cd .. # Go back to the project root
```

### 3. MongoDB Setup

The backend connects to a MongoDB database. The connection URI is hardcoded in `backend/src/index.js`.

**Connection URI:**
`mongodb+srv://mininFrontend:passtime@cluster0.qeyqy8j.mongodb.net/?appName=Cluster0`

If you wish to use a different database, update the `MONGO_URI` constant in `backend/src/index.js`.

### 4. Running the Backend Server

To start the backend server, open a **new terminal** and run the following command from the **project root directory** (`E:/timetracker/`):

```bash
npm run backend-dev
```

You should see messages indicating that the server is running on port 5000 and connected to MongoDB.

### 5. Running the Frontend Application

To start the frontend application, open **another new terminal** and run the following command from the **project root directory** (`E:/timetracker/`):

```bash
npm run dev
```

The application will typically open in your browser at `http://localhost:5174`.

### 6. Setting up an Admin User

For demonstration purposes, an admin user can be created or assigned the 'admin' role.

#### Option A: Register as Admin (for initial setup)

1.  Go to the registration page (`/auth`).
2.  Register with `email: admin` and `password: admin`.
    *   **Note:** The frontend's email input type is dynamically set to 'text' during login to allow non-email formats like 'admin'.
3.  After successful registration, you will be logged in as an admin.

#### Option B: Assign Admin Role to an Existing User

If you have an existing user (e.g., `admin@admin.ru`), you can manually update their role in MongoDB:

1.  Connect to your MongoDB database using a tool like MongoDB Compass or MongoDB Shell.
2.  Navigate to the `users` collection.
3.  Find the user document with the email `admin@admin.ru`.
4.  Update the `role` field of this user to `'admin'`.
    *   **MongoDB Shell example:**
        ```javascript
        db.users.updateOne(
           { email: "admin@admin.ru" },
           { $set: { role: "admin" } }
        )
        ```
5.  After updating, log in with this user's credentials. The frontend will fetch the updated role upon login.

### 7. Accessing the Admin Panel

Once logged in as a user with the 'admin' role, a "Admin Panel" link will appear in the navigation bar.

---

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
