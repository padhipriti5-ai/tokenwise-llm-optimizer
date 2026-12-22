
import { describe, it, expect } from 'vitest'
import { calculateCost, calculateSavings } from './costEngine'
import type { Model } from '../data/models'

const testModel: Model = {
    id: 'test-model',
    name: 'Test Model',
    provider: 'Test',
    tier: 'flagship',
    inputPrice: 2,
    outputPrice: 10,
    cachedInputPrice: 0.5,
    batchDiscount: 0.5,
    source: 'test',
}

describe('Cost Engine Tests', () => {
    it('calculates normal input and output cost', () => {
        const result = calculateCost({
            requests: 2,
            inputTokens: 100000,
            outputTokens: 50000,
            repeatedPrefix: 0,
            batchEligible: 0,
        }, testModel)

        expect(result.total).toBeCloseTo(1.4)
    })

    it('applies cached input pricing', () => {
        const result = calculateCost({
            requests: 1,
            inputTokens: 100000,
            outputTokens: 50000,
            repeatedPrefix: 50,
            batchEligible: 0,
        }, testModel, true)

        expect(result.cachedInputCost).toBeCloseTo(0.025)
        expect(result.total).toBeCloseTo(0.625)
    })

    it('applies batch discount', () => {
        const result = calculateCost({
            requests: 1,
            inputTokens: 100000,
            outputTokens: 50000,
            repeatedPrefix: 0,
            batchEligible: 50,
        }, testModel, true)

        expect(result.batchInputCost).toBeCloseTo(0.05)
        expect(result.batchOutputCost).toBeCloseTo(0.125)
        expect(result.total).toBeCloseTo(0.525)
    })

    it('does not double-discount overlapping tokens', () => {
        const result = calculateCost({
            requests: 1,
            inputTokens: 100000,
            outputTokens: 50000,
            repeatedPrefix: 50,
            batchEligible: 50,
        }, testModel, true)

        expect(result.total).toBeCloseTo(0.4875)
    })

    it('handles invalid negative and NaN values safely', () => {
        const result = calculateCost({
            requests: NaN,
            inputTokens: -100000,
            outputTokens: 50000,
            repeatedPrefix: 50,
            batchEligible: 50,
        }, testModel, true)

        expect(result.total).toBe(0)
    })
})

describe('Savings Tests', () => {
    it('calculates monthly and annual savings', () => {
        const result = calculateSavings(100, 40)

        expect(result.monthlySavings).toBe(60)
        expect(result.annualSavings).toBe(720)
        expect(result.savingsPercent).toBe(60)
    })

    it('returns zero cost for zero requests', () => {
        const result = calculateCost({
            requests: 0,
            inputTokens: 100000,
            outputTokens: 50000,
            repeatedPrefix: 50,
            batchEligible: 50,
        }, testModel, true)

        expect(result.total).toBe(0)
    })

    it('does not apply caching when cached pricing is unavailable', () => {
        const modelWithoutCache: Model = {
            ...testModel,
            cachedInputPrice: undefined,
        }

        const result = calculateCost({
            requests: 1,
            inputTokens: 100000,
            outputTokens: 0,
            repeatedPrefix: 50,
            batchEligible: 0,
        }, modelWithoutCache, true)

        expect(result.cachedInputCost).toBe(0)
        expect(result.inputCost).toBeCloseTo(0.2)
        expect(result.total).toBeCloseTo(0.2)
    })

})
