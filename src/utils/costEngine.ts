
import type { Model } from '../data/models'

export type CostInput = {
    requests: number
    inputTokens: number
    outputTokens: number
    repeatedPrefix: number
    batchEligible: number
}

export type CostBreakdown = {
    inputCost: number
    cachedInputCost: number
    batchInputCost: number
    outputCost: number
    batchOutputCost: number
    total: number
}

const PER_MILLION = 1_000_000

function safeNumber(value: number): number {
    return Number.isFinite(value) ? Math.max(0, value) : 0
}

function safePercent(value: number): number {
    return Math.min(100, safeNumber(value)) / 100
}

export function calculateCost(
    workload: CostInput,
    model: Model,
    useOptimizations = false
): CostBreakdown {
    const requests = safeNumber(workload.requests)
    const totalInput = requests * safeNumber(workload.inputTokens)
    const totalOutput = requests * safeNumber(workload.outputTokens)

    const batchShare = useOptimizations
        ? safePercent(workload.batchEligible)
        : 0

    const cacheShare =
        useOptimizations && model.cachedInputPrice !== undefined
            ? safePercent(workload.repeatedPrefix)
            : 0

    // Batch and caching are treated as separate token groups.
    // This prevents applying both discounts to the same tokens.

    const batchInputTokens = totalInput * batchShare
    const regularInputTokens = totalInput - batchInputTokens

    const cachedTokens = regularInputTokens * cacheShare
    const normalTokens = regularInputTokens - cachedTokens

    const batchOutputTokens = totalOutput * batchShare
    const normalOutputTokens = totalOutput - batchOutputTokens

    const batchInputCost =
        (batchInputTokens / PER_MILLION) *
        model.inputPrice *
        (1 - safePercent(model.batchDiscount * 100))

    const inputCost =
        (normalTokens / PER_MILLION) * model.inputPrice

    const cachedInputCost =
        (cachedTokens / PER_MILLION) *
        (model.cachedInputPrice ?? model.inputPrice)

    const batchOutputCost =
        (batchOutputTokens / PER_MILLION) *
        model.outputPrice *
        (1 - safePercent(model.batchDiscount * 100))

    const outputCost =
        (normalOutputTokens / PER_MILLION) * model.outputPrice

    const total =
        inputCost +
        cachedInputCost +
        batchInputCost +
        outputCost +
        batchOutputCost

    return {
        inputCost,
        cachedInputCost,
        batchInputCost,
        outputCost,
        batchOutputCost,
        total,
    }
}

export function calculateSavings(
    currentCost: number,
    optimizedCost: number
) {
    const current = safeNumber(currentCost)
    const optimized = safeNumber(optimizedCost)

    const monthlySavings = Math.max(0, current - optimized)

    return {
        monthlySavings,
        annualSavings: monthlySavings * 12,
        savingsPercent: current > 0
            ? (monthlySavings / current) * 100
            : 0,
    }
}
