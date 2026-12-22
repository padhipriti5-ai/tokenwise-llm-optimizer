
import { Router } from 'express'
import { pool } from '../db.js'

const router = Router()

router.post('/', async (req, res) => {
    try {
        const {
            name,
            provider,
            modelId,
            requests,
            inputTokens,
            outputTokens,
            repeatedPrefix = 0,
            batchEligible = 0,
        } = req.body

        if (
            typeof name !== 'string' || !name.trim() ||
            typeof provider !== 'string' || !provider.trim() ||
            typeof modelId !== 'string' || !modelId.trim()
        ) {
            return res.status(400).json({
                error: 'Name, provider and model are required.',
            })
        }

        const numericValues = [
            requests,
            inputTokens,
            outputTokens,
            repeatedPrefix,
            batchEligible,
        ]

        if (
            numericValues.some(
                value => typeof value !== 'number' || !Number.isFinite(value)
            ) ||
            requests < 0 ||
            inputTokens < 0 ||
            outputTokens < 0 ||
            repeatedPrefix < 0 || repeatedPrefix > 100 ||
            batchEligible < 0 || batchEligible > 100
        ) {
            return res.status(400).json({
                error: 'Invalid workload values.',
            })
        }

        const result = await pool.query(
            `INSERT INTO workloads
    (name, provider, model_id, requests, input_tokens,
     output_tokens, repeated_prefix, batch_eligible)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
    ON CONFLICT (name, provider, model_id)
    DO UPDATE SET
        requests = EXCLUDED.requests,
        input_tokens = EXCLUDED.input_tokens,
        output_tokens = EXCLUDED.output_tokens,
        repeated_prefix = EXCLUDED.repeated_prefix,
        batch_eligible = EXCLUDED.batch_eligible
    RETURNING *`,
            [
                name.trim(),
                provider.trim(),
                modelId.trim(),
                requests,
                inputTokens,
                outputTokens,
                repeatedPrefix,
                batchEligible,
            ]
        )

        res.status(201).json({
            message: 'Workload saved successfully',
            workload: result.rows[0],
        })
    } catch (error) {
        console.error('Save workload error:', error)

        res.status(500).json({
            error: 'Unable to save workload.',
        })
    }
})

router.get('/', async (_req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM workloads ORDER BY created_at DESC'
        )

        res.json({
            count: result.rowCount,
            workloads: result.rows,
        })
    } catch (error) {
        console.error('Fetch workloads error:', error)

        res.status(500).json({
            error: 'Unable to fetch workloads.',
        })
    }
})
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params

        const result = await pool.query(
            'DELETE FROM workloads WHERE id = $1 RETURNING *',
            [id]
        )

        if (result.rowCount === 0) {
            return res.status(404).json({
                error: 'Workload not found.'
            })
        }

        res.json({
            message: 'Workload deleted successfully',
            workload: result.rows[0]
        })
    } catch (error) {
        console.error('Delete workload error:', error)
        res.status(500).json({
            error: 'Unable to delete workload.'
        })
    }
})
export default router
