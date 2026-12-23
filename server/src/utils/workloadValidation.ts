const allowedProviders = [
    'OpenAI',
    'Anthropic',
    'Google Gemini',
    'Mistral',
    'DeepSeek',
    'Groq',
]

export function validateGeminiWorkload(parsed: unknown) {
    if (
        !parsed ||
        typeof parsed !== 'object' ||
        Array.isArray(parsed)
    ) {
        return null
    }

    const data = parsed as Record<string, unknown>

    const result = {
        name: String(data.name || 'My AI Workload').slice(0, 150),
        provider:
            allowedProviders.find(
                item =>
                    item.toLowerCase() ===
                    String(data.provider).toLowerCase()
            ) || 'OpenAI',
        requests: Math.round(Number(data.requests)),
        inputTokens: Math.round(Number(data.inputTokens)),
        outputTokens: Math.round(Number(data.outputTokens)),
        task: String(data.task || 'General AI task').slice(0, 100),
        repeatedPrefix: Number(data.repeatedPrefix),
        batchEligible: Number(data.batchEligible),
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
