import { describe, it, expect } from 'vitest'
import { validateGeminiWorkload } from './workloadValidation.js'

describe('Gemini Workload Validation', () => {

    it('should accept a valid Gemini response', () => {
        const response = {
            name: 'Customer Support Chatbot',
            provider: 'OpenAI',
            requests: 10000,
            inputTokens: 1500,
            outputTokens: 500,
            task: 'Customer support chat',
            repeatedPrefix: 20,
            batchEligible: 30,
        }

        const result = validateGeminiWorkload(response)

        expect(result).not.toBeNull()
        expect(result?.name).toBe('Customer Support Chatbot')
        expect(result?.requests).toBe(10000)
    })

    it('should reject invalid Gemini workload values', () => {
        const response = {
            name: 'Invalid Workload',
            provider: 'OpenAI',
            requests: -100,
            inputTokens: 1500,
            outputTokens: 500,
            task: 'Chat',
            repeatedPrefix: 120,
            batchEligible: 30,
        }

        const result = validateGeminiWorkload(response)

        expect(result).toBeNull()
    })

})