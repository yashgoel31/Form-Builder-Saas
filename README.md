# Form Builder Backend API

A powerful, type-safe robust backend for a form builder web application. This project is structured as a modern Monorepo using **Turborepo** and relies heavily on TypeScript and tRPC for seamless end-to-end type safety.

## 🚀 Built With

This project uses the following modern stack:
- **Node.js** & **Express** - Powerful web framework for routing.
- **tRPC** - End-to-end type safety without generating boilerplate code.
- **Zod** - TypeScript-first schema declaration and validation library.
- **Turborepo** (Monorepo) - High-performance build system for JS/TS codebases.
- **MongoDB** & **Mongoose** - NoSQL document database and Object Data Modeling library.
- **Scalar** - Interactive OpenAPI reference documentation.
- **Helmet** & **Rate-Limit** - Security middlewares for Express.

## 📂 Project Architecture

Because this is a Turborepo Monorepo, the codebase is modularly divided as follows:
```text
/
├── apps/
│   └── api/            # Primary Express Server (Provides API routes, runs on port 4000)
├── packages/
│   ├── db/             # Database package (Connects to MongoDB, defines Mongoose Models: User, Form, FormResponse)
│   └── schema/         # Shared Schema package (Zod validation schemas for forms and APIs)
└── package.json        # Workspace configuration
```

## ⚙️ How to Setup and Run Locally

**1. Install Dependencies**
Open your terminal at the root of the project and run:
```bash
npm install
```

**2. Configure Environment Variables**
In the backend server folder (`apps/api`), you must create an `.env` file that defines your MongoDB connection string.
Location: `apps/api/.env`
```env
MONGODB_URI=mongodb://localhost:27017/form-builder
PORT=4000
JWT_SECRET=your_super_secret_jwt_key
```

**3. Start the Development Server**
Run the following command from the root of the project:
```bash
npm run dev
```

## 📖 Interactive API Documentation

Once the server is running successfully, the interactive OpenAPI documentation is automatically generated.
You can explore the endpoints, view request/response shapes, and trigger test commands directly from your browser by navigating to:
👉 **[http://localhost:4000/docs](http://localhost:4000/docs)**


---

## 📡 API Endpoints & Usage Guide

Below is a detailed list of all available REST endpoints exposed by the API, along with JavaScript (Fetch/Axios) code snippets demonstrating how to use them.

The base URL for all endpoints is: `http://localhost:4000/api`

### 1. Authentication Endpoints

#### Register a New User
* **Endpoint:** `POST /auth/register`
* **Description:** Creates a new user account and returns an access token.
* **Request Body:**
  ```json
  {
    "email": "user@example.com",
    "name": "John Doe",
    "password": "securepassword123"
  }
  ```

**Code Snippet (Fetch):**
```javascript
const response = await fetch('http://localhost:4000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    name: 'John Doe',
    password: 'securepassword123'
  })
});
const data = await response.json();
console.log(data); // { message: "User registered successfully", token: "eyJhbG..." }
```

#### Login
* **Endpoint:** `POST /auth/login`
* **Description:** Authenticates a user and returns a JSON Web Token (JWT).
* **Request Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "securepassword123"
  }
  ```

**Code Snippet (Axios):**
```javascript
import axios from 'axios';

const loginUser = async () => {
  const { data } = await axios.post('http://localhost:4000/api/auth/login', {
    email: 'user@example.com',
    password: 'securepassword123'
  });
  
  // Save the token to local storage for future authenticated requests
  localStorage.setItem('token', data.token);
};
```

---

### 2. Form Management Endpoints

#### Create a Form (Requires Authentication)
* **Endpoint:** `POST /forms`
* **Description:** Creates a new form inside a workspace.
* **Headers Required:** `Authorization: Bearer <your_token>`

**Code Snippet (Fetch):**
```javascript
const token = localStorage.getItem('token');

const response = await fetch('http://localhost:4000/api/forms', {
  method: 'POST',
  headers: { 
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}` 
  },
  body: JSON.stringify({
    title: 'Customer Feedback Form',
    description: 'Please let us know how we did!',
    workspaceId: 'workspace_123',
    fields: [
      { id: "q1", type: "text", label: "What is your name?", required: true },
      { id: "q2", type: "rating", label: "Rate our service out of 5", required: false }
    ]
  })
});

const form = await response.json();
console.log(form); // { id: "65f2a...", message: "Form created successfully" }
```

#### Get Form Details by ID
* **Endpoint:** `GET /forms/{id}`
* **Description:** Retrieves the structure and details of a specific form using its unique ID. This is a public endpoint used to render the form to end-users.

**Code Snippet (Fetch):**
```javascript
const formId = "65f2a2cbd7b2c01d9f8e4a9c";

const response = await fetch(`http://localhost:4000/api/forms/${formId}`);
const formData = await response.json();

console.log(formData.title); // "Customer Feedback Form"
console.log(formData.fields); // Array of form questions to render
```

---

### 3. Response Ingestion Endpoints

#### Submit a Form Response
* **Endpoint:** `POST /forms/{formId}/responses`
* **Description:** Submits a user's answers to a specific form. This is typically public.
* **Request Body:**
  ```json
  {
    "formId": "65f2a2cbd7b2c01d9f8e4a9c",
    "data": {
      "q1": "John Doe",
      "q2": 5
    }
  }
  ```

**Code Snippet (Fetch):**
```javascript
const formId = "65f2a2cbd7b2c01d9f8e4a9c";

const response = await fetch(`http://localhost:4000/api/forms/${formId}/responses`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    formId: formId,
    data: {
      "q1": "Alice Smith", // Answer to question 1
      "q2": 4            // Answer to question 2
    }
  })
});

const result = await response.json();
console.log(result); // { message: "Response recorded", responseId: "65f2b..." }
```

---

### System Health
* **Endpoint:** `GET /health`
* **Description:** Used generally for load-balancers or uptime monitors to verify the API status.
* **Response:** `{ "status": "ok" }`
