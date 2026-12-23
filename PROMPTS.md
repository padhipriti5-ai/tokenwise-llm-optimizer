# AI Prompts

## Overview

TokenWise uses Google's Gemini API to convert a natural-language workload description into structured AI workload information.

The goal is to reduce manual data entry and help users create workloads more easily.

## Workload Intake

The user provides a description of their AI application.

Example:

"I need a customer support chatbot handling 10,000 requests per month. Each request uses around 1,500 input tokens and 500 output tokens."

The AI intake process is expected to identify:

- Workload name
- AI provider
- Model or model category
- Monthly request count
- Average input tokens per request
- Average output tokens per request
- Repeated-prefix percentage
- Batch-eligible percentage

## Expected Output

The Gemini response is processed by the backend and checked using workload validation.

The application accepts only supported providers and valid workload values. Invalid responses are rejected instead of being saved as valid workloads.

## Prompt Design Considerations

- Keep instructions clear and specific.
- Ask for structured workload information.
- Avoid accepting unsupported provider names.
- Validate numeric values before using them.
- Handle incomplete or invalid AI responses safely.

## Error Handling

If Gemini cannot process the description, the API returns an error.

If the generated workload does not pass validation, the backend rejects it.

## Important Note

This document describes the prompt workflow and expected behavior. It does not reproduce the exact internal prompt text.
