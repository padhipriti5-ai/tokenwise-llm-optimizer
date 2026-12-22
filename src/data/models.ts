
export type Model = {
    id: string
    name: string
    provider: string
    tier: 'flagship' | 'mid' | 'small'
    inputPrice: number
    outputPrice: number
    cachedInputPrice?: number
    batchDiscount: number
    source: string
}

export const models: Model[] = [
    // OPENAI
    {
        id: 'gpt-6.3-astra',
        name: 'GPT-6.3 Astra',
        provider: 'OpenAI',
        tier: 'flagship',
        inputPrice: 8,
        outputPrice: 40,
        cachedInputPrice: 0.4,
        batchDiscount: 0.5,
        source: 'https://developers.openai.com/api/docs/pricing',
    },
    {
        id: 'gpt-6.2-sol',
        name: 'GPT-6.2 Sol',
        provider: 'OpenAI',
        tier: 'mid',
        inputPrice: 2,
        outputPrice: 10,
        cachedInputPrice: 0.1,
        batchDiscount: 0.5,
        source: 'https://developers.openai.com/api/docs/pricing',
    },
    {
        id: 'gpt-6-luna',
        name: 'GPT-6 Luna',
        provider: 'OpenAI',
        tier: 'small',
        inputPrice: 0.1,
        outputPrice: 0.5,
        cachedInputPrice: 0.01,
        batchDiscount: 0.5,
        source: 'https://developers.openai.com/api/docs/pricing',
    },

    // ANTHROPIC
    {
        id: 'claude-opus-5-5',
        name: 'Claude Opus 5.5',
        provider: 'Anthropic',
        tier: 'flagship',
        inputPrice: 4,
        outputPrice: 20,
        cachedInputPrice: 0.2,
        batchDiscount: 0.5,
        source: 'https://platform.claude.com/docs/en/about-claude/pricing',
    },
    {
        id: 'claude-sonnet-5-5',
        name: 'Claude Sonnet 5.5',
        provider: 'Anthropic',
        tier: 'mid',
        inputPrice: 2,
        outputPrice: 10,
        cachedInputPrice: 0.1,
        batchDiscount: 0.5,
        source: 'https://platform.claude.com/docs/en/about-claude/pricing',
    },
    {
        id: 'claude-haiku-5-5',
        name: 'Claude Haiku 5.5',
        provider: 'Anthropic',
        tier: 'small',
        inputPrice: 0.1,
        outputPrice: 0.5,
        cachedInputPrice: 0.01,
        batchDiscount: 0.5,
        source: 'https://platform.claude.com/docs/en/about-claude/pricing',
    },

    // GOOGLE GEMINI
    {
        id: 'gemini-3.1-pro-preview',
        name: 'Gemini 3.1 Pro',
        provider: 'Google Gemini',
        tier: 'flagship',
        inputPrice: 2,
        outputPrice: 12,
        cachedInputPrice: 0.2,
        batchDiscount: 0,
        source: 'https://cloud.google.com/model-garden/pricing',
    },
    {
        id: 'gemini-3.8-flash',
        name: 'Gemini 3.8 Flash',
        provider: 'Google Gemini',
        tier: 'mid',
        inputPrice: 0.75,
        outputPrice: 3.75,
        cachedInputPrice: 0.075,
        batchDiscount: 0,
        source: 'https://cloud.google.com/model-garden/pricing',
    },
    {
        id: 'gemini-3.1-flash-lite',
        name: 'Gemini 3.1 Flash-Lite',
        provider: 'Google Gemini',
        tier: 'small',
        inputPrice: 0.25,
        outputPrice: 1.5,
        cachedInputPrice: 0.025,
        batchDiscount: 0,
        source: 'https://cloud.google.com/model-garden/pricing',
    },

    // MISTRAL
    {
        id: 'mistral-large-4',
        name: 'Mistral Large 4',
        provider: 'Mistral',
        tier: 'flagship',
        inputPrice: 0.70,
        outputPrice: 2.10,
        cachedInputPrice: 0.07,
        batchDiscount: 0,
        source: 'https://docs.mistral.ai/inference/pricing'
    },
    {
        id: 'mistral-small-4',
        name: 'Mistral Small 4',
        provider: 'Mistral',
        tier: 'mid',
        inputPrice: 0.15,
        outputPrice: 0.60,
        cachedInputPrice: 0.015,
        batchDiscount: 0,
        source: 'https://docs.mistral.ai/inference/pricing'
    },
    {
        id: 'ministral-3-3b',
        name: 'Ministral 3 3B',
        provider: 'Mistral',
        tier: 'small',
        inputPrice: 0.10,
        outputPrice: 0.10,
        cachedInputPrice: 0.01,
        batchDiscount: 0,
        source: 'https://docs.mistral.ai/inference/pricing'
    },

    // DEEPSEEK
    {
        id: 'deepseek-v4-pro',
        name: 'DeepSeek V4 Pro',
        provider: 'DeepSeek',
        tier: 'flagship',
        inputPrice: 0.66,
        outputPrice: 1.98,
        cachedInputPrice: 0.022,
        batchDiscount: 0,
        source: 'https://api-docs.deepseek.com/quick_start/pricing/',
    },
    {
        id: 'deepseek-flash',
        name: 'DeepSeek V4 Flash',
        provider: 'DeepSeek',
        tier: 'small',
        inputPrice: 0.15,
        outputPrice: 0.6,
        cachedInputPrice: 0.003,
        batchDiscount: 0,
        source: 'https://api-docs.deepseek.com/quick_start/pricing/',
    },

    // GROQ - HOSTED OPEN-WEIGHT MODELS
    {
        id: 'openai/gpt-oss-120b',
        name: 'GPT OSS 120B',
        provider: 'Groq',
        tier: 'flagship',
        inputPrice: 0.33,
        outputPrice: 0.71,
        batchDiscount: 0,
        source: 'https://console.groq.com/docs/models',
    },
    {
        id: 'openai/gpt-oss-20b',
        name: 'GPT OSS 20B',
        provider: 'Groq',
        tier: 'small',
        inputPrice: 0.17,
        outputPrice: 0.36,
        batchDiscount: 0,
        source: 'https://console.groq.com/docs/models',
    },
    {
        id: 'qwen/qwen3.8-27b',
        name: 'Qwen 3.8 27B',
        provider: 'Groq',
        tier: 'mid',
        inputPrice: 0.80,
        outputPrice: 4.00,
        batchDiscount: 0,
        source: 'https://console.groq.com/docs/models'
    },
]
