# TokenWise – LLM Cost Optimizer

TokenWise is an AI workload cost optimization platform that helps developers and businesses estimate, analyze, and reduce the cost of using Large Language Models (LLMs).

Users can describe their AI workloads, calculate estimated token costs, explore optimization opportunities, and compare potential savings.

## Features

- **AI Workload Generator:** Convert plain-English workload descriptions into structured workload data using Gemini.
- **Workload Management:** Add and manage AI workloads.
- **Cost Estimation:** Calculate estimated input and output token costs.
- **Caching Optimization:** Estimate potential savings from cached input tokens.
- **Batch Optimization:** Calculate potential savings from eligible batch requests.
- **Cost Comparison:** Compare estimated current and optimized costs.
- **Savings Analysis:** View estimated monthly and annual savings.
- **Model Recommendations:** Explore lower-cost model options.
- **LLM Workload Validation:** Validate AI-generated workload data before using it.

## Technology Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- Lucide React
- React Router

### Backend
- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Neon Database
- Google Gemini API

### Testing
- Vitest
- TypeScript

## Project Structure

```text
tokenwise-llm-optimizer/
│
├── src/
│   ├── pages/
│   ├── components/
│   └── utils/
│       └── costEngine.test.ts
│
├── server/
│   ├── src/
│   │   ├── routes/
│   │   └── utils/
│   │       ├── workloadValidation.ts
│   │       └── workloadValidation.test.ts
│   ├── package.json
│   └── tsconfig.json
│
├── TESTS.md
├── README.md
└── package.json
```

## Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL database
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/padhipriti5-ai/tokenwise-llm-optimizer.git
cd tokenwise-llm-optimizer
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
DATABASE_URL=your_neon_database_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

Never commit API keys or database credentials to GitHub.

### 5. Start the backend

From the `server` directory:

```bash
npm run dev
```

The backend runs on:

`http://localhost:5000`

### 6. Configure the frontend

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:5000
```

### 7. Start the frontend

From the project root:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Testing

### Frontend Cost Engine Tests

```bash
npx vitest run src/utils/costEngine.test.ts
```

### Backend LLM Validation Tests

```bash
cd server
npx vitest run
```

### Backend Build

```bash
npm run build
```

### Frontend Build

From the project root:

```bash
npm run build
```

See [TESTS.md](./TESTS.md) for test details and results.

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| DATABASE_URL | PostgreSQL connection string |
| GEMINI_API_KEY | Google Gemini API key |
| VITE_API_URL | Frontend API base URL |

## Deployment

The intended deployment architecture is:

- Frontend: Vercel
- Backend: Render
- Database: Neon PostgreSQL

Deployment configuration and production environment variables must be configured separately.

## Testing Results

The project currently has 10 passing automated tests:

- 8 Cost Engine tests
- 2 LLM Workload Validation tests

Both frontend and backend builds have been verified successfully.

## Repository

GitHub: https://github.com/padhipriti5-ai/tokenwise-llm-optimizer

## Disclaimer

Cost estimates are based on configured model pricing and workload assumptions. Actual AI provider charges may vary depending on usage, pricing changes, caching eligibility, and other provider-specific conditions.

---

**TokenWise – Understand your AI costs. Optimize your AI spending.**
