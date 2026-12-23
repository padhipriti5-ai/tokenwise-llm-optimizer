# TokenWise – AI Model Pricing Sources

## 1. Overview

TokenWise maintains a model pricing configuration for six AI providers:

1. OpenAI
2. Anthropic
3. Google Gemini
4. Mistral
5. DeepSeek
6. Groq

The application currently contains 17 configured model entries.

All configured prices are expressed in USD per 1 million tokens.

**Pricing reference date:** December 23, 2026.

Prices are reference estimates and must be checked against the provider's latest pricing before making purchasing decisions.

## 2. Official Pricing Sources

| Provider | Official pricing documentation |
|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing |
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini | https://cloud.google.com/model-garden/pricing |
| Mistral | https://docs.mistral.ai/inference/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ |
| Groq | https://console.groq.com/docs/models |

## 3. Configured Model Pricing

The following values are copied from `src/data/models.ts`.

All prices are USD per million tokens.

| Provider | Model | Input | Output |
|---|---|---:|---:|
| OpenAI | GPT-6.3 Astra | $8.00 | $40.00 |
| OpenAI | GPT-6.2 Sol | $2.00 | $10.00 |
| OpenAI | GPT-6 Luna | $0.10 | $0.50 |
| Anthropic | Claude Opus 5.5 | $4.00 | $20.00 |
| Anthropic | Claude Sonnet 5.5 | $2.00 | $10.00 |
| Anthropic | Claude Haiku 5.5 | $0.10 | $0.50 |
| Google Gemini | Gemini 3.1 Pro | $2.00 | $12.00 |
| Google Gemini | Gemini 3.8 Flash | $0.75 | $3.75 |
| Google Gemini | Gemini 3.1 Flash-Lite | $0.25 | $1.50 |
| Mistral | Mistral Large 4 | $0.70 | $2.10 |
| Mistral | Mistral Small 4 | $0.15 | $0.60 |
| Mistral | Ministral 3 3B | $0.10 | $0.10 |
| DeepSeek | DeepSeek V4 Pro | $0.66 | $1.98 |
| DeepSeek | DeepSeek V4 Flash | $0.15 | $0.60 |
| Groq | GPT OSS 120B | $0.33 | $0.71 |
| Groq | GPT OSS 20B | $0.17 | $0.36 |
| Groq | Qwen 3.8 27B | $0.80 | $4.00 |

## 4. Caching Pricing

The application also defines cached input prices for eligible models.

These values are maintained in the `cachedInputPrice` field of `src/data/models.ts`.

Caching can reduce the estimated cost of repeated input prefixes.

Important considerations:

- Actual cache eligibility depends on the provider.
- Cache duration and minimum token requirements may vary.
- Cache read and cache write prices may differ.
- The application uses a simplified cached-input pricing assumption.
- Groq models currently do not have cached input prices configured in the application.

## 5. Batch Processing Assumptions

The application stores batch discounts in the `batchDiscount` field.

Current configuration:

- OpenAI models: 50% estimated discount.
- Anthropic models: 50% estimated discount.
- Google Gemini models: No batch discount configured.
- Mistral models: No batch discount configured.
- DeepSeek models: No batch discount configured.
- Groq models: No batch discount configured.

These are application assumptions based on configured values. Actual batch eligibility and pricing depend on provider terms and supported models.

## 6. Pricing Calculation Method

The cost engine uses the following formula:

`Token Cost = (Total Tokens / 1,000,000) × Price per Million Tokens`

Total input tokens:

`Monthly Requests × Input Tokens per Request`

Total output tokens:

`Monthly Requests × Output Tokens per Request`

The engine calculates regular input, cached input, batch input, regular output, and batch output costs separately.

Caching and batch optimization are applied to separate token groups to avoid double-discounting the same tokens.

## 7. Pricing Verification Notes

The configured values should not automatically be treated as universally applicable live prices.

Important provider-specific considerations:

- OpenAI pricing can vary by model, context length, speed tier, and service tier.
- Anthropic pricing can vary by model, prompt length, and caching configuration.
- Gemini pricing can vary by model, modality, region, and processing tier.
- Mistral pricing depends on the selected model and inference configuration.
- DeepSeek has different peak and off-peak pricing.
- Groq pricing depends on the hosted model and may include separate cached-input pricing.

DeepSeek's configured V4 prices correspond to the published off-peak rates in the pricing reference. Peak rates can be different.

Model names and prices should be reviewed regularly to account for model updates, renaming, retirement, and pricing changes.

## 8. Sources Reviewed

- OpenAI API Pricing: https://developers.openai.com/api/docs/pricing
- Anthropic Pricing: https://platform.claude.com/docs/en/about-claude/pricing
- Google Cloud Model Garden Pricing: https://cloud.google.com/model-garden/pricing
- Mistral API Pricing: https://docs.mistral.ai/inference/pricing
- DeepSeek Models and Pricing: https://api-docs.deepseek.com/quick_start/pricing/
- Groq Supported Models: https://console.groq.com/docs/models

## 9. Disclaimer

TokenWise provides estimated cost calculations for planning and comparison.

Actual provider invoices may differ due to caching, batch eligibility, context length, regional pricing, model versions, and provider-specific billing rules.

Always verify the latest official provider pricing before using these estimates for financial or production decisions.