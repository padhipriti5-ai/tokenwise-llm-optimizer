# TokenWise – LLM Cost Optimizer

TokenWise is an LLM cost optimization platform that helps developers and businesses estimate AI workload costs, compare models, and identify opportunities to reduce spending.

Users can describe their AI workloads in plain English or enter workload details manually. The platform calculates estimated costs and provides lower-cost model recommendations.

## Live Demo

- **Frontend:** https://tokenwise-llm-optimizer.vercel.app/
- **Backend:** https://tokenwise-llm-optimizer.onrender.com/
- **GitHub Repository:** https://github.com/padhipriti5-ai/tokenwise-llm-optimizer

## Features

- **AI Workload Generator:** Converts plain-English workload descriptions into structured workload data using Google Gemini.
- **Workload Management:** Add, edit, and manage multiple AI workloads.
- **Workload Persistence:** Retains workload form values across page refreshes.
- **Cost Estimation:** Calculates estimated input and output token costs.
- **Caching Optimization:** Estimates savings from cached input tokens.
- **Batch Optimization:** Calculates potential savings from batch-eligible requests.
- **Cost Comparison:** Compares current and optimized monthly costs.
- **Savings Analysis:** Displays estimated monthly and annual savings.
- **Model Recommendations:** Recommends lower-cost models across supported providers.
- **LLM Workload Validation:** Validates AI-generated workload data before using it.

## Screenshots
## Demo images
Home Page.png
workload page.png
result.png

### 1. Landing Page

![TokenWise Landing Page](docs/screenshots/home.png)

### 2. Workload Generator

![TokenWise Workload Generator](docs/screenshots/workload.png)

### 3. Cost Results and Recommendations

![TokenWise Cost Results](docs/screenshots/results.png)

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

### Testing and CI/CD
- Vitest
- TypeScript
- GitHub Actions

## Supported AI Providers

- OpenAI
- Anthropic
- Google Gemini
- Mistral
- DeepSeek
- Groq (hosted open-weight models)

## Project Structure

```text
tokenwise-llm-optimizer/
├── .github/
│   └── workflows/
│       └── ci.yml
├── src/
│   ├── components/
│   ├── data/
│   ├── pages/
│   └── utils/
├── server/
│   └── src/
│       ├── routes/
│       ├── utils/
│       └── db.ts
├── docs/
│   └── screenshots/
├── README.md
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── TESTS.md
├── PRICING_SOURCES.md
├── MODEL_TIERS.md
├── PROMPTS.md
├── GTM.md
├── UNIT_ECONOMICS.md
├── CUSTOMER_CONVERSATIONS.md
├── LANDING_COPY.md
├── METRICS.md
├── RETRO.md
└── package.json
```

## Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL database
- Google Gemini API credentials

### 1. Clone the Repository


git clone https://github.com/padhipriti5-ai/tokenwise-llm-optimizer.git
cd tokenwise-llm-optimizer


### 2. Install Frontend Dependencies


npm install

### 3. Install Backend Dependencies


cd server
npm install


### 4. Configure Your Local Environment

Configure the required backend and frontend environment variables locally before running the application. Keep credentials private and never commit secret values to GitHub.

### 5. Start the Backend

From the `server` directory:
npm run dev src


Backend runs at:
`http://localhost:5000`

### 6. Start the Frontend

Open another terminal in the project root:
npm run dev

Open the local URL displayed by Vite.

## Testing

### Frontend Tests

From the project root:
npx vitest run


### Backend Tests
From the `server` directory:
npx vitest run src


### Frontend Production Build
npm run build


### Backend Production Build

From the `server` directory:
npm run build


See [TESTS.md](./TESTS.md) for detailed testing information.

## Automated Test Results

The project currently has 14 passing automated tests:

- 8 Cost Engine tests
- 4 Model Recommendation tests
- 2 LLM Workload Validation tests

Frontend and backend production builds have been verified successfully.

GitHub Actions CI checks are configured to run on pushes and pull requests.

## Deployment Architecture

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | Neon PostgreSQL |

## Documentation

- [Architecture](./ARCHITECTURE.md)
- [Build Log](./BUILD_LOG.md)
- [Testing](./TESTS.md)
- [Pricing Sources](./PRICING_SOURCES.md)
- [Model Tiers](./MODEL_TIERS.md)
- [AI Prompts](./PROMPTS.md)
- [Go-To-Market Strategy](./GTM.md)
- [Unit Economics](./UNIT_ECONOMICS.md)
- [Customer Conversations](./CUSTOMER_CONVERSATIONS.md)
- [Landing Page Copy](./LANDING_COPY.md)
- [Metrics](./METRICS.md)
- [Retrospective](./RETRO.md)


## Demo Video
tokenwise-llm-optimizer vidio.mp4

## Disclaimer

Cost estimates are based on configured model pricing and workload assumptions. Actual AI provider charges may vary depending on usage, pricing changes, caching eligibility, and provider-specific conditions.