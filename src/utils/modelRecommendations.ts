
import type { Model } from '../data/models'
import { calculateCost } from './costEngine'

export type QualityRequirement =
    | 'must stay frontier'
    | 'good enough is fine'
    | 'cheapest that works'

export type RecommendationWorkload = {
    requests: number
    inputTokens: number
    outputTokens: number
    repeatedPrefix: number
    batchEligible: number
    task: string
    quality: QualityRequirement
}

export type ModelRecommendation = Model & {
    estimatedCost: number
    monthlySavings: number
    savingsPercent: number
    tradeOff: string
}

const tierRank = {
    flagship: 0,
    mid: 1,
    small: 2,
} as const

function getAllowedTiers(quality: QualityRequirement): Model['tier'][] {
    switch (quality) {
        case 'must stay frontier':
            return ['flagship']

        case 'good enough is fine':
            return ['flagship', 'mid']

        case 'cheapest that works':
            return ['flagship', 'mid', 'small']
    }
}

function getTradeOff(tier: Model['tier']): string {
    switch (tier) {
        case 'flagship':
            return 'Higher capability tier; usually higher cost.'
        case 'mid':
            return 'Balances capability and cost; validate on your task.'
        case 'small':
            return 'Lowest capability tier; test quality before production use.'
    }
}

export function getModelRecommendations(
    workload: RecommendationWorkload,
    availableModels: Model[],
    currentModel: Model
): ModelRecommendation[] {
    const allowedTiers = getAllowedTiers(workload.quality)

    const currentCost = calculateCost(workload, currentModel, false).total

    return availableModels
        .filter(model => allowedTiers.includes(model.tier))
        .map(model => {
            const estimatedCost = calculateCost(workload, model, true).total
            const monthlySavings = currentCost - estimatedCost

            return {
                ...model,
                estimatedCost,
                monthlySavings,
                savingsPercent: currentCost > 0
                    ? (monthlySavings / currentCost) * 100
                    : 0,
                tradeOff: getTradeOff(model.tier),
            }
        })
        .sort((a, b) => {
            if (a.estimatedCost !== b.estimatedCost) {
                return a.estimatedCost - b.estimatedCost
            }

            return tierRank[a.tier] - tierRank[b.tier]
        })
        .slice(0, 3)
}
