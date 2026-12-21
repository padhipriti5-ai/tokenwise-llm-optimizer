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
    {
        id: 'gpt-6-astra',
        name: 'GPT-6 Astra',
        provider: 'OpenAI',
        tier: 'flagship',
        inputPrice: 5,
        outputPrice: 25,
        cachedInputPrice: 0.5,
        batchDiscount: 0.5,
        source: 'https://platform.openai.com/pricing/',
    },
    {
        id: 'gpt-6.1-sol',
        name: 'GPT-6.1 Sol',
        provider: 'OpenAI',
        tier: 'mid',
        inputPrice: 1,
        outputPrice: 5,
        cachedInputPrice: 0.05,
        batchDiscount: 0.5,
        source: 'https://platform.openai.com/pricing/',
    },
    {
        id: 'gpt-6-luna',
        name: 'GPT-6 Luna',
        provider: 'OpenAI',
        tier: 'small',
        inputPrice: 0.05,
        outputPrice: 0.25,
        cachedInputPrice: 0.005,
        batchDiscount: 0.5,
        source: 'https://platform.openai.com/pricing/',
    },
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
        id: 'claude-haiku-4-5',
        name: 'Claude Haiku 4.5',
        provider: 'Anthropic',
        tier: 'small',
        inputPrice: 1,
        outputPrice: 5,
        cachedInputPrice: 0.1,
        batchDiscount: 0.5,
        source: 'https://platform.claude.com/docs/en/about-claude/pricing',
    },
]