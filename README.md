# 🩸 LIFORA — Every Drop Connects. Every Life Matters.

<p align="center">
  <strong>A smarter, connected blood donation network built to bring donors, recipients and hospitals together.</strong>
</p>

<p align="center">
  <a href="https://lifora-blood-donation-network.vercel.app/">🌐 Live Demo</a> •
  <a href="https://github.com/tejamurthy-m/LIFORA-Blood-Donation-Network-">💻 GitHub Repository</a>
</p>

---

## 📌 About LIFORA

**LIFORA** is a full-stack blood donation coordination platform designed to bridge the gap between blood donors, recipients and hospitals through a centralized digital network.

Finding compatible blood donors during emergencies can be challenging due to fragmented information, delayed communication and inefficient coordination. LIFORA aims to simplify this process through donor discovery, blood request management, hospital operations, real-time notifications and location-based matching.

Built with a modern web technology stack, LIFORA focuses on accessibility, efficient coordination, privacy-conscious donor management and streamlined hospital workflows.

> **Every Drop Connects. Every Life Matters.**

---

## ✨ Features

### 🩸 Donor Network
- Donor registration and profile management.
- Blood group-based donor discovery.
- Location-based donor search.
- Blood compatibility-based matching.
- Donor availability management.
- Donation history and tracking.

### 🚨 Blood Request Management
- Create and manage blood requests.
- Track request progress through a structured timeline.
- Unique tracking codes for blood requests.
- Manage donor responses.
- Coordinate emergency blood requirements.

### 🏥 Hospital Portal
- Dedicated hospital management portal.
- Hospital staff management and assignments.
- Blood request coordination.
- Donor arrival tracking.
- Donation and phlebotomy-related operational records.

### 🔐 Authentication & Security
- JWT-based authentication.
- Access token and refresh token mechanisms.
- Role-based access control.
- Password hashing with bcrypt.
- Protected routes and API endpoints.
- Rate limiting and security middleware.

### ⚡ Real-Time Communication
- Socket.IO-based communication.
- Real-time updates for relevant workflows.
- Event-based notification infrastructure.
- Room-based communication architecture.

### 📍 Interactive Maps
- Interactive maps using Leaflet and OpenStreetMap.
- Location-aware donor discovery.
- Geographic donor matching.

### 📄 Medical Verification
- Medical document upload infrastructure.
- Supabase Storage integration.
- Temporary signed URLs for protected documents.
- Medical report verification workflows.

### 📊 Analytics & Dashboard
- Blood request and inventory-related metrics.
- Operational analytics.
- Donation and fulfillment insights.
- Data visualization using Recharts.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, Vite 8 |
| Styling | Tailwind CSS v4 |
| Backend | Node.js, Express.js |
| Database | PostgreSQL, Supabase |
| ORM | Prisma 6 |
| Authentication | JWT, bcryptjs |
| Real-Time | Socket.IO |
| Email | Nodemailer |
| File Storage | Supabase Storage |
| Maps | Leaflet, OpenStreetMap |
| Data Visualization | Recharts |
| API Security | Helmet, CORS, Rate Limiting |
| Logging | Winston |
| Deployment | Vercel |

---

## 🏗️ Architecture

LIFORA follows a decoupled full-stack architecture.

```mermaid
flowchart TD
    A[React Frontend] --> B[REST API]
    A --> C[Socket.IO]
    B --> D[Express Backend]
    C --> D
    D --> E[Prisma ORM]
    E --> F[PostgreSQL / Supabase]
    D --> G[Supabase Storage]
    D --> H[Email Notifications]
    A --> I[Leaflet / OpenStreetMap]
    A --> J[Recharts Analytics]
```

The frontend communicates with the backend through REST APIs and real-time Socket.IO connections. The backend manages authentication, business logic, database operations, verification workflows and notification services.

---

## 📂 Project Structure

```text
LIFORA-Blood-Donation-Network/
│
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   │
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── validators/
│   │   ├── app.js
│   │   └── server.js
│   │
│   └── tests/
│
├── docs/
│   └── BACKEND_IMPLEMENTATION_PLAN.md
│
├── public/
│
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── routes/
│   └── services/
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
└── vite.config.js
```

---

## 🚀 Getting Started

Follow these steps to run LIFORA locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git
- PostgreSQL / Supabase account
- Required environment variables

### 1. Clone the Repository

```bash
git clone https://github.com/tejamurthy-m/LIFORA-Blood-Donation-Network-.git
```

```bash
cd LIFORA-Blood-Donation-Network-
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root for frontend configuration.

Use `.env.example` as the template.

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_NAME="LIFORA – Blood Donation Network"
VITE_APP_TAGLINE="Every Drop Connects. Every Life Matters."
```

### 4. Configure Backend

Navigate to the backend directory:

```bash
cd backend
```

Install backend dependencies:

```bash
npm install
```

Configure the backend environment variables using the backend's environment configuration and required service credentials.

### 5. Configure the Database

Configure your PostgreSQL/Supabase database connection and required storage settings.

Run the database setup and migrations according to the backend configuration.

### 6. Seed the Database

```bash
npm run seed
```

### 7. Start the Backend

```bash
npm start
```

The backend API and Socket.IO server run on the configured server port.

### 8. Start the Frontend

Open a separate terminal in the project root:

```bash
npm run dev
```

Open the development URL displayed by Vite in your browser.

---

## 🧪 Testing

LIFORA includes an automated backend testing suite covering major backend modules.

Testing coverage includes:

- Health endpoints.
- Database integration.
- Authentication and authorization.
- Donor management and search.
- Medical document storage and verification.
- Blood request workflows.
- Hospital portal operations.
- Real-time communication and notifications.

The project's documented test results report **59 passing tests across 14 suites**.

Run the test suite from the backend directory:

```bash
npm test
```

---

## 🔒 Security Considerations

- Password hashing using bcrypt.
- JWT-based authentication and authorization.
- Role-based access control.
- Rate limiting for API protection.
- Security headers through Helmet.
- Input validation.
- Protected medical document access.
- Environment-based configuration.

**Never commit your `.env` files or expose database credentials, JWT secrets, email credentials or private API keys.**

---

## 🌐 Deployment

Explore the live application:

### [🚀 Visit LIFORA](https://lifora-blood-donation-network.vercel.app/)

### [💻 View Source Code](https://github.com/tejamurthy-m/LIFORA-Blood-Donation-Network-)

---

## 🎯 Project Goals

LIFORA aims to:

- Reduce the time required to find compatible blood donors.
- Improve coordination between recipients, donors and hospitals.
- Digitize blood request and donor response workflows.
- Provide location-aware donor discovery.
- Enable structured hospital operations.
- Support transparent request tracking.
- Build a scalable digital blood donation ecosystem.

---

## 👥 Team & Development

Developed as a collaborative full-stack project focused on real-world healthcare coordination, modern web development and digital innovation.

---

## 📜 License

This project is developed as part of the LIFORA Blood Donation Network initiative.

All rights reserved unless otherwise specified.
