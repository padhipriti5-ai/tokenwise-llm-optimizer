# TokenWise – Project Retrospective

## 1. What went well during the development of this project?

One of the best parts of developing TokenWise was getting the frontend, backend, database, and AI integration to work together. I used React and TypeScript to build the frontend and Node.js with Express for the backend. Neon PostgreSQL was selected for database storage.

The cost calculation engine was an important part of the project. It calculates estimated input and output token costs and considers caching and batch optimization. This helped me understand how AI usage costs can be calculated using workload information and model pricing.

Another positive achievement was integrating Google Gemini for natural-language workload intake. Users can describe their AI workload in simple English instead of entering every field manually. The backend converts the response into structured data and validates it before returning it to the frontend.

I also added automated tests using Vitest. Eight cost engine tests and two LLM validation tests passed successfully. Both frontend and backend builds were verified.

Overall, this project helped me understand how different technologies work together in a practical full-stack application.

## 2. What were the biggest challenges?

One of the biggest challenges was connecting the frontend and backend correctly. The frontend needed to send workload information to the backend and display the returned data. Debugging these API connections helped me understand request handling and response processing.

Another challenge was integrating the Gemini API. The AI response needed to follow a structured format because the application expects specific workload fields such as provider, monthly requests, input tokens, and output tokens. An invalid response could cause problems in later calculations.

Database integration was another learning experience. I worked with Neon PostgreSQL and learned how backend services communicate with a hosted database.

I also faced TypeScript compilation issues related to ECMAScript module imports. The test file required an explicit `.js` extension even though the source file was written in TypeScript. Fixing this issue helped me understand TypeScript module resolution.

Testing was important because a successful build does not always mean the application logic is correct. Writing separate tests for cost calculations and LLM validation helped identify and verify important cases.

These challenges improved my debugging and problem-solving skills.

## 3. Which technical decisions worked well?

Using React and TypeScript for the frontend was a useful decision because they helped organize the application into reusable components and pages. TypeScript also helped identify certain errors during development.

I selected Node.js and Express for the backend because they provide a straightforward way to create REST APIs. This made it possible to separate frontend responsibilities from backend processing.

Neon PostgreSQL provided a hosted database option without requiring a locally running database server for the deployed environment. Keeping database access in the backend also helped avoid exposing database credentials in frontend code.

Another important decision was separating workload validation into its own utility file. Instead of keeping all validation logic inside the API route, the application now has a reusable validation function. This also made it easier to write independent tests.

I used Vitest for automated testing. The cost engine and LLM validation tests are maintained separately so that different parts of the application can be checked independently.

Gemini is used for natural-language workload intake, while cost calculations are handled by application code. This separation is useful because cost calculations should remain predictable and testable instead of depending on an AI-generated calculation.

## 4. What would you improve if you started again?

If I started this project again, I would first prepare a detailed development plan and divide the work into smaller milestones. This would help me track which features are completed, which are being tested, and which still need implementation.

I would also design the database structure and API contracts earlier. Having clear request and response formats from the beginning would make frontend and backend integration easier.

I would add more automated tests during development instead of waiting until several features were already implemented. The current tests cover important cost calculation and LLM validation cases, but additional API integration tests and database tests would improve confidence in the application.

I would also improve error handling for external API failures. For example, Gemini may return an error, an unexpected response, or a temporary service failure. The application should provide clear messages and handle these situations safely.

Another improvement would be to document environment variables and deployment instructions earlier. This would make it easier to move from local development to production hosting.

Finally, I would test the complete application with different workload examples and verify that displayed savings match the underlying calculation logic.

## 5. What are the next steps for this project?

The next step is to complete and verify the remaining assignment requirements. This includes reviewing model pricing information, documenting model tiers, and checking whether intelligent model routing works correctly across providers.

I also plan to verify the committed-capacity assumption for Meterline and document the assumptions used in cost calculations. Pricing information should be supported by reliable sources and clearly identified as estimates where appropriate.

Another important improvement is implementing email capture through the backend. I also plan to add public workload reports with appropriate privacy protection so that private information is not exposed through shared URLs.

The application needs additional documentation, including pricing sources, prompts, business strategy, unit economics, landing-page copy, and product metrics. GitHub Actions CI should also be configured to automate build and test checks.

After completing these tasks, I will perform final frontend and backend testing and work on deployment using Vercel, Render, and Neon PostgreSQL.

My long-term goal is to make TokenWise a useful tool that helps developers and businesses understand their LLM usage costs and identify practical optimization opportunities.

---

**Project:** TokenWise – LLM Cost Optimizer