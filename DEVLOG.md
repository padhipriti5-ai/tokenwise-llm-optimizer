# TokenWise – Development Log

## Project Overview
TokenWise is an LLM Cost Optimizer developed for the Credex Web Development Intern Assignment – Round 1.

The goal is to help users estimate AI workload costs, compare different AI models, and identify opportunities to reduce monthly AI spending.

## Development Progress

### Day 1 – Project Setup
- Set up the React, TypeScript and Vite project.
- Planned the application structure and main features.
- Created the initial landing page.

### Day 2 – Workload Management
- Developed the workload input form.
- Added AI provider, model, request volume and token usage fields.
- Implemented multiple workload support.
- Added local storage persistence.

### Day 3 – Cost Optimization
- Implemented the cost calculation engine.
- Added model recommendations across supported providers.
- Added monthly cost and savings calculations.
- Developed cost comparison charts.

### Day 4 – AI Workload Generator
- Integrated Gemini API for natural-language workload generation.
- Added workload validation.
- Added error handling and manual input fallback.

### Day 5 – Backend and Database
- Developed the Express backend.
- Integrated Neon PostgreSQL.
- Added workload API endpoints.
- Configured environment variables for deployment.

### Day 6 – Testing and Deployment
- Added unit tests and GitHub Actions CI.
- Fixed TypeScript and build issues.
- Deployed frontend on Vercel and backend on Render.
- Added screenshots and demo video to the repository.
- Fixed Vercel routing and workload persistence.
- Fixed AI workload generation so new generated workloads append instead of replacing existing workloads.

## Current Status
- Frontend deployed.
- Backend deployed.
- GitHub repository public.
- Production build successful.
- Automated tests passing.
- Customer interviews are still pending.

## Future Improvements
- Conduct real customer interviews.
- Improve model quality comparisons.
- Add more real-world workload examples.
- Improve performance and user experience.