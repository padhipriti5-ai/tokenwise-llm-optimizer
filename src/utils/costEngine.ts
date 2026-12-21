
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

function safePercent(value: number): number {
    return Math.min(100, Math.max(0, value || 0)) / 100
}

export function calculateCost(
    workload: CostInput,
    model: Model,
    useOptimizations = false
): CostBreakdown {
    const requests = Math.max(0, workload.requests)
    const totalInput = requests * Math.max(0, workload.inputTokens)
    const totalOutput = requests * Math.max(0, workload.outputTokens)

    const batchShare = useOptimizations
        ? safePercent(workload.batchEligible)
        : 0

    const cacheShare = useOptimizations &&
        model.cachedInputPrice !== undefined
        ? safePercent(workload.repeatedPrefix)
        : 0

    // Batch is applied first. Caching applies only to
    // the remaining non-batch input tokens.
    // This avoids double-counting overlapping discounts.

    const batchInputTokens = totalInput * batchShare
    const regularInputTokens = totalInput - batchInputTokens
    const cachedTokens = regularInputTokens * cacheShare
    const normalTokens = regularInputTokens - cachedTokens

    const batchOutputTokens = totalOutput * batchShare
    const normalOutputTokens = totalOutput - batchOutputTokens

    const batchInputCost =
        (batchInputTokens / PER_MILLION) *
        model.inputPrice *
        (1 - model.batchDiscount)

    const inputCost =
        (normalTokens / PER_MILLION) * model.inputPrice

    const cachedInputCost =
        (cachedTokens / PER_MILLION) *
        (model.cachedInputPrice ?? model.inputPrice)

    const batchOutputCost =
        (batchOutputTokens / PER_MILLION) *
        model.outputPrice *
        (1 - model.batchDiscount)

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
    const monthlySavings = Math.max(0, currentCost - optimizedCost)

    return {
        monthlySavings,
        annualSavings: monthlySavings * 12,
        savingsPercent: currentCost > 0
            ? (monthlySavings / currentCost) * 100
            : 0,
    }
}
