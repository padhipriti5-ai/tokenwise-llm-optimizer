
import { describe, it, expect } from 'vitest'
import { getModelRecommendations } from './modelRecommendations'
import type { Model } from '../data/models'

const testModels: Model[] = [
    {
        id: 'openai-flagship',
        name: 'OpenAI Flagship',
        provider: 'OpenAI',
        tier: 'flagship',
        inputPrice: 8,
        outputPrice: 40,
        cachedInputPrice: 0.4,
        batchDiscount: 0,
        source: 'test',
    },
    {
        id: 'anthropic-mid',
        name: 'Anthropic Mid',
        provider: 'Anthropic',
        tier: 'mid',
        inputPrice: 2,
        outputPrice: 10,
        cachedInputPrice: 0.2,
        batchDiscount: 0,
        source: 'test',
    },
    {
        id: 'google-small',
        name: 'Google Small',
        provider: 'Google Gemini',
        tier: 'small',
        inputPrice: 0.1,
        outputPrice: 0.5,
        cachedInputPrice: 0.01,
        batchDiscount: 0,
        source: 'test',
    },
    {
        id: 'mistral-mid',
        name: 'Mistral Mid',
        provider: 'Mistral',
        tier: 'mid',
        inputPrice: 0.5,
        outputPrice: 2,
        cachedInputPrice: 0.05,
        batchDiscount: 0,
        source: 'test',
    },
]

const workload = {
    requests: 1000,
    inputTokens: 1000,
    outputTokens: 500,
    repeatedPrefix: 0,
    batchEligible: 0,
    task: 'Chat',
}

describe('Model Recommendation Tests', () => {
    it('only recommends flagship models for frontier quality', () => {
        const recommendations = getModelRecommendations(
            { ...workload, quality: 'must stay frontier' },
            testModels,
            testModels[0]
        )

        expect(recommendations.length).toBe(1)
        expect(recommendations[0].tier).toBe('flagship')
    })

    it('excludes small models for good enough quality', () => {
        const recommendations = getModelRecommendations(
            { ...workload, quality: 'good enough is fine' },
            testModels,
            testModels[0]
        )

        expect(recommendations.every(model => model.tier !== 'small')).toBe(true)
    })

    it('allows all tiers for cheapest that works', () => {
        const recommendations = getModelRecommendations(
            { ...workload, quality: 'cheapest that works' },
            testModels,
            testModels[0]
        )

        expect(recommendations.some(model => model.tier === 'small')).toBe(true)
    })

    it('compares models across providers and returns cheapest three', () => {
        const recommendations = getModelRecommendations(
            { ...workload, quality: 'cheapest that works' },
            testModels,
            testModels[0]
        )

        expect(recommendations).toHaveLength(3)
        expect(recommendations[0].estimatedCost).toBeLessThanOrEqual(
            recommendations[1].estimatedCost
        )
        expect(recommendations[1].estimatedCost).toBeLessThanOrEqual(
            recommendations[2].estimatedCost
        )
        expect(new Set(recommendations.map(model => model.provider)).size).toBeGreaterThan(1)
    })
})
