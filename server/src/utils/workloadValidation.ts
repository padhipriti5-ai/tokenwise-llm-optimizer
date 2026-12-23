const allowedProviders = [
    'OpenAI',
    'Anthropic',
    'Google Gemini',
    'Mistral',
    'DeepSeek',
    'Groq',
]

export function validateGeminiWorkload(parsed: any) {
    if (!parsed || typeof parsed !== 'object') {
        return null
    }

    const result = {
        name: String(parsed.name || 'My AI Workload').slice(0, 150),
        provider:
            allowedProviders.find(
                item =>
                    item.toLowerCase() ===
                    String(parsed.provider).toLowerCase()
            ) || 'OpenAI',
        requests: Math.round(Number(parsed.requests)),
        inputTokens: Math.round(Number(parsed.inputTokens)),
        outputTokens: Math.round(Number(parsed.outputTokens)),
        task: String(parsed.task || 'General AI task').slice(0, 100),
        repeatedPrefix: Number(parsed.repeatedPrefix),
        batchEligible: Number(parsed.batchEligible),
    }

    const values = [
        result.requests,
        result.inputTokens,
        result.outputTokens,
        result.repeatedPrefix,
        result.batchEligible,
    ]

    if (
        values.some(value => !Number.isFinite(value) || value < 0) ||
        result.requests < 1 ||
        result.repeatedPrefix > 100 ||
        result.batchEligible > 100
    ) {
        return null
    }

    return result
}