<div align="center">

# 🔗 LinkSnap
**Turn long URLs into smart, shareable links.**

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-F2F4F9?style=for-the-badge&logo=spring-boot)](https://spring.io/projects/spring-boot)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white)](https://render.com/)

[**🚀 Live Demo**](https://link-snap-url-shortener-9bvp-nine.vercel.app) • [**⚙️ Backend API**](https://link-snap-url-shortener.onrender.com/) • [**📦 GitHub**](https://github.com/purnakoppadi/link-snap-url-shortener)

</div>

---

## 📖 Project Overview

LinkSnap is a modern, full-stack URL shortener designed to help users condense long, messy links into clean, shareable URLs. Beyond simple shortening, LinkSnap provides an intuitive dashboard where users can track the performance of their links through click analytics.

It was built as a professional portfolio project to demonstrate end-to-end full-stack development, incorporating secure JWT authentication, relational database management, dynamic frontend charting, and decoupled cloud deployments.

## ✨ Key Features

- **Secure Authentication:** User registration and login protected by JWT (JSON Web Tokens).
- **URL Shortening:** Instantly convert long URLs into compact, shareable links.
- **Personal Dashboard:** View all your generated links in one place.
- **Click Tracking & Analytics:** Real-time click tracking and visual graphs detailing link performance over time.
- **Quick Copy:** One-click copy functionality for your short URLs.
- **Responsive UI:** A beautifully designed, mobile-friendly interface built with Tailwind CSS.

## 🛠️ Tech Stack

### **Frontend**
- **Framework:** React + Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router DOM
- **Data Fetching:** Axios, TanStack Query (React Query)
- **Forms:** React Hook Form
- **Animations:** Framer Motion
- **Charts:** Chart.js

### **Backend**
- **Framework:** Java / Spring Boot
- **Security:** Spring Security + JWT
- **ORM:** JPA / Hibernate
- **Build Tool:** Maven

### **Database & Deployment**
- **Database:** PostgreSQL (hosted on Neon)
- **Frontend Hosting:** Vercel
- **Backend Hosting:** Render (via Docker)

## 🏗️ Architecture & Application Flow

```mermaid
graph TD
    User([User]) -->|HTTP Requests| Vercel[Vercel: React Frontend]
    Vercel -->|REST API Calls| Render[Render: Spring Boot Backend]
    Render -->|Read/Write| Neon[(Neon: PostgreSQL Database)]
```

**How it works:**
1. A user creates an account and logs in securely.
2. The Spring Boot backend authenticates the credentials and issues a JWT token.
3. The user submits a long URL via the React dashboard.
4. The backend processes the request, generates a unique short code, and saves it to PostgreSQL.
5. When anyone visits the short URL, the backend intercepts the request, increments the click counter, and redirects the browser to the original destination.

## 📂 Project Structure

```text
link-snap-url-shortener/
├── backend/                  # Spring Boot application
│   ├── src/main/java/...     # Controllers, Services, Models, Security, Repositories
│   ├── Dockerfile            # Production Docker image configuration
│   └── pom.xml               # Maven dependencies
├── frontend/                 # React + Vite application
│   ├── src/                  # React components, pages, hooks, api, context
│   ├── vercel.json           # Vercel SPA routing configuration
│   └── package.json          # Node dependencies
├── README.md                 
└── .gitignore
```

## 🔌 API Overview

| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| `POST` | `/api/auth/public/register` | Register a new user | ❌ |
| `POST` | `/api/auth/public/login` | Authenticate user & get JWT | ❌ |
| `GET`  | `/{shortUrl}` | Redirect to the original URL | ❌ |
| `POST` | `/api/urls/shorten` | Create a new short URL | 🔒 Yes |
| `GET`  | `/api/urls/myurls` | Fetch all URLs for the logged-in user | 🔒 Yes |
| `GET`  | `/api/urls/analytics/{shortUrl}`| Get time-series click data for a specific link | 🔒 Yes |
| `GET`  | `/api/urls/totalClicks` | Get total aggregated clicks over a date range | 🔒 Yes |

## 🚀 Local Development

### Prerequisites
- Java 17 or higher
- Node.js 18+
- A PostgreSQL database instance (local or cloud)

### 1. Clone the repository
```bash
git clone https://github.com/purnakoppadi/link-snap-url-shortener.git
cd link-snap-url-shortener
```

### 2. Backend Setup
Navigate to the backend directory and configure your environment:
```bash
cd backend
```
Set up your local PostgreSQL database and run the application using the Maven wrapper:
```bash
# On Windows
./mvnw.cmd spring-boot:run

# On Mac/Linux
./mvnw spring-boot:run
```

### 3. Frontend Setup
Open a new terminal, navigate to the frontend directory, install dependencies, and start the development server:
```bash
cd frontend
npm install
npm run dev
```

## 🔐 Environment Variables

To run this project securely, you must configure environment variables. **Never commit secret keys to GitHub.**

### Frontend (`frontend/.env`)
```env
VITE_BACKEND_URL=http://localhost:8080
VITE_REACT_FRONT_END_URL=http://localhost:5173
```

### Backend (Render Dashboard or `backend/src/main/resources/application.yaml`)
```yaml
DATABASE_URL=jdbc:postgresql://your-host/dbname
DATABASE_USERNAME=your_db_username
DATABASE_PASSWORD=your_db_password
DATABASE_DIALECT=org.hibernate.dialect.PostgreSQLDialect
JWT_SECRET=your_super_secret_jwt_key_here
FRONTEND_URL=http://localhost:5173
SERVER_PORT=8080
```

## 🌐 Production Notes & Security
- **JWT Authentication:** Stateful sessions are avoided. Security relies on cryptographically signed JWTs passed in headers.
- **CORS Configuration:** The backend explicitly restricts CORS access to the origin defined in `FRONTEND_URL` to prevent unauthorized cross-origin requests.
- **SPA Routing Fallback:** The frontend utilizes `vercel.json` to route all unmatched paths back to `index.html` to prevent 404 errors on direct navigation.

## 🔮 Future Improvements
- [ ] Add custom link aliases (e.g., `linksnap.com/s/my-custom-name`).
- [ ] QR code generation for shortened links.
- [ ] Implement rate limiting to prevent spam and abuse.
- [ ] Configurable link expiration dates.

## 👨‍💻 Author

**Purna Sai Koppadi**  
*B.Tech – Artificial Intelligence & Machine Learning*  
*SRKR Engineering College*  
[GitHub Profile](https://github.com/purnakoppadi)
