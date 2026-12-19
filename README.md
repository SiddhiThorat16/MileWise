# MileWise – Smart Vehicle Management System

**MileWise** is a MERN-stack web application designed to help individual car owners and families manage their vehicles, service records, maintenance schedules, and vehicle-related expenses through a centralized platform.

The application provides an intuitive dashboard to monitor vehicle information, maintain service history, track upcoming maintenance, and analyse vehicle maintenance expenses.

---

## Features

### 1. User Authentication
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected routes for authenticated users.

### 2. Vehicle Management
- Add vehicles to a personal garage.
- View registered vehicle details.
- Update vehicle information.
- Delete vehicles.
- Manage vehicle details such as brand, model, registration number, manufacturing year, fuel type, and odometer reading.

### 3. Service History
- Maintain vehicle service records.
- Record service date, service type, description, cost, and odometer reading.
- Store next service date and odometer information.
- View and manage service records.

### 4. Maintenance Tracker
- Track upcoming maintenance schedules.
- Identify overdue maintenance based on recorded dates and odometer readings.
- View maintenance information in one place.

### 5. Expense Summary
- View total vehicle maintenance expenses.
- Analyse monthly expenses.
- Compare expenses across vehicles.
- Visualize service-related expenses through charts and summaries.

### 6. Dashboard
- View vehicle and service statistics.
- Access recently added service records.
- Monitor maintenance reminders.
- Navigate to the main application features.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| API Communication | Axios, REST APIs |
| Routing | React Router DOM |
| Charts | Recharts |
| Icons | Lucide React |
| Development Tools | VS Code, Git, GitHub, Postman, Code0 |

---

## Project Architecture

MileWise follows a client-server architecture.

```text
                 MILEWISE APPLICATION
                          |
              +-----------+-----------+
              |                       |
        React Frontend          Express Backend
              |                       |
         React Router              REST APIs
         Axios                     Controllers
         Tailwind CSS              Middleware
              |                       |
              +----------+------------+
                         |
                   MongoDB Atlas
                         |
              Users | Vehicles | Service Records
```

### Application Flow

1. Users interact with the React frontend.
2. Axios sends HTTP requests to the Express.js backend.
3. Authentication middleware verifies protected requests using JWT.
4. Backend controllers process requests and apply business logic.
5. Mongoose communicates with MongoDB Atlas.
6. The backend returns JSON responses to the frontend.

---

## Project Structure

```text
MileWise/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## Installation and Setup

Follow these steps to run MileWise locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/SiddhiThorat16/MileWise.git
cd MileWise
```

### 2. Set Up the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Replace the placeholder values with your own MongoDB connection string and a strong JWT secret.

Start the backend:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

### 3. Set Up the Frontend

Open another terminal from the project root:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

---

## API Overview

The backend provides REST APIs for the application's main operations.

| Module | Endpoint | Method |
|---|---|---|
| Authentication | `/api/auth/register` | POST |
| Authentication | `/api/auth/login` | POST |
| Vehicles | `/api/vehicles` | GET, POST |
| Vehicles | `/api/vehicles/:id` | GET, PUT, DELETE |
| Service Records | `/api/service-records/vehicle/:vehicleId` | GET, POST |
| Service Records | `/api/service-records/:id` | GET, PUT, DELETE |
| Dashboard | `/api/dashboard` | GET |
| Maintenance | `/api/maintenance` | GET |
| Expenses | `/api/expenses` | GET |

Protected endpoints require a valid JWT authentication token.

---

## Database Models

MileWise uses MongoDB with Mongoose models.

- **User:** Stores user account information and authentication details.
- **Vehicle:** Stores vehicle information and its owner reference.
- **ServiceRecord:** Stores maintenance and service information linked to a vehicle and its owner.

User-specific access is enforced through authenticated backend requests and ownership checks.

---

## Validation and Error Handling

- Backend input validation using Express Validator.
- Required-field and data-format checks.
- MongoDB ID validation.
- Authentication and authorization checks.
- Structured error responses for invalid requests.

---

## Testing

The application development and verification process includes:

- **Postman:** API endpoint testing, authentication, and request validation.
- **MongoDB Atlas:** Database connectivity and data persistence verification.
- **Browser Testing:** Frontend navigation and application workflow verification.
- **Manual Testing:** Vehicle management, service records, maintenance tracking, and expense calculations.

---

## AI-Assisted Development – Code0

Code0, an AI-powered VS Code extension, was used during the development of MileWise to assist with project understanding, security reviews, API analysis, and application quality assessment.

The following activities were performed using Code0:

### Activity 1: Project Structure and Architecture Analysis

- **AI Assistance:** Reviewed the existing project structure and explained the frontend-backend architecture, technology stack, and recommended application organization.
- **Independent Verification:** Inspected project folders, configuration files, dependencies, and application entry points.
- **Outcome:** Gained a clearer understanding of the MERN architecture and the responsibilities of different project components.

### Activity 2: Authentication and Security Review

- **AI Assistance:** Reviewed user registration, login, JWT authentication, password hashing, authentication middleware, and protected routes. Identified potential security concerns, including browser-accessible token storage, missing login rate limiting, and limited password policy.
- **Independent Verification:** Checked the findings against `authController.js`, `authMiddleware.js`, `AuthContext.jsx`, and `api.js`.
- **Outcome:** Improved understanding of authentication, authorization, token management, and potential security improvements. No files were modified during the review.

### Activity 3: Vehicle and Service Record API Review

- **AI Assistance:** Analysed vehicle and service record CRUD operations, Express routes, controllers, Mongoose models, validation middleware, and user ownership checks. Identified potential data-integrity and update-validation edge cases.
- **Independent Verification:** Inspected the existing backend routes, controllers, models, and validators. Reviewed suggested Postman testing scenarios.
- **Outcome:** Improved understanding of REST API development, MongoDB relationships, input validation, and user-specific data access. No files were modified and no tests were run during this review.

### Activity 4: Dashboard, Maintenance, and Expense Review

- **AI Assistance:** Reviewed dashboard statistics, maintenance reminder calculations, expense summaries, Axios service functions, and frontend-backend data flow. Identified potential issues involving reminder counts, date boundaries, monthly calculations, and deleted vehicles.
- **Independent Verification:** Inspected the frontend service modules, backend controllers, and corresponding pages. Reviewed the recommended manual testing scenarios.
- **Outcome:** Improved understanding of data aggregation, maintenance scheduling, expense analytics, and frontend-backend integration. No files were modified and no tests were run during this review.

**AI Usage Approach:** Code0 was used as a development assistant for analysis and review. Its suggestions were checked against the existing implementation to improve understanding and support independent verification.

---

## Future Enhancements

- Email notifications for upcoming maintenance.
- Downloadable vehicle expense reports.
- Configurable service reminders.
- Improved analytics and vehicle expense insights.
- Deployment for public access.

---

## Author

**Siddhi Thorat**

- GitHub Profile: [SiddhiThorat16](https://github.com/SiddhiThorat16)
- Project Repository: [MileWise – Smart Vehicle Management System](https://github.com/SiddhiThorat16/MileWise)

---

*Built with React, Node.js, Express.js, and MongoDB.*
