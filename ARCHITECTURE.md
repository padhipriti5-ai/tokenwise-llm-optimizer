# TokenWise – System Architecture

## 1. Overview

TokenWise is a web-based LLM cost optimization application built with React, TypeScript, Node.js, Express, and PostgreSQL.

The application allows users to define AI workloads, estimate costs, and explore cost optimization opportunities.

## 2. High-Level Architecture

```text
             USER
               |
               v
       REACT FRONTEND
       (TypeScript + Vite)
               |
               | HTTP REST API
               v
       NODE.JS + EXPRESS
               |
       +-------+--------+
       |                |
       v                v
  POSTGRESQL         GEMINI API
  (Neon Database)    (AI Intake)
       |
       v
  WORKLOAD DATA
```

## 3. Frontend Layer

The frontend is developed using React and TypeScript.

Responsibilities:
- Display the workload management interface.
- Accept workload details from users.
- Send API requests to the backend.
- Display cost estimates and optimization results.
- Present charts and savings information.

Main technologies:
- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- React Router

## 4. Backend Layer

The backend uses Node.js, Express, and TypeScript.

Responsibilities:
- Handle frontend API requests.
- Process workload information.
- Validate AI-generated workload data.
- Communicate with the Gemini API.
- Store and retrieve workload information from PostgreSQL.

## 5. Database Layer

TokenWise uses PostgreSQL hosted through Neon.

The database stores workload information used by the application.

Database access is managed through the backend using a PostgreSQL connection.

## 6. AI Integration

Google Gemini is used for the natural-language workload intake feature.

Workflow:
1. User describes an AI workload in plain English.
2. Frontend sends the description to the backend.
3. Backend sends the request to Gemini.
4. Gemini returns structured workload information.
5. Backend validates the returned data.
6. Valid workload information is returned to the frontend.

The validation layer checks numeric values, workload fields, and supported providers before accepting the response.

## 7. Cost Calculation Engine

The cost engine processes workload information and estimates AI usage costs.

It considers:
- Monthly request volume.
- Input tokens per request.
- Output tokens per request.
- Cached input tokens.
- Batch-eligible requests.
- Configured model pricing.

The engine calculates estimated costs and potential savings.

## 8. Security Considerations

- API keys are stored in environment variables.
- Database credentials are not stored in frontend code.
- Gemini API requests are handled by the backend.
- AI-generated workload values are validated before use.
- Public reports, when implemented, should avoid exposing private user information.

## 9. Deployment Architecture

The planned deployment setup is:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | Neon PostgreSQL |
| AI integration | Google Gemini API |

Production deployment requires separate environment variable configuration.

## 10. Future Improvements

- Cross-provider intelligent model routing.
- Public workload reports with privacy protection.
- Email capture and notifications.
- More comprehensive API and integration testing.
- Production monitoring and analytics.

---

**Architecture Summary:** TokenWise uses a React frontend, an Express backend, Neon PostgreSQL for data storage, and Gemini for natural-language workload intake.
