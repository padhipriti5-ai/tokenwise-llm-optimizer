
import { Router } from 'express'
import { validateGeminiWorkload } from '../utils/workloadValidation.js'
const router = Router()

const allowedProviders = [
    'OpenAI',
    'Anthropic',
    'Google Gemini',
    'Mistral',
    'DeepSeek',
    'Groq',
]

router.post('/', async (req, res) => {
    try {
        const { description } = req.body

        if (
            typeof description !== 'string' ||
            description.trim().length < 10 ||
            description.length > 3000
        ) {
            return res.status(400).json({
                error: 'Please enter a description between 10 and 3000 characters.',
            })
        }

        const apiKey = process.env.GEMINI_API_KEY

        if (!apiKey) {
            return res.status(500).json({
                error: 'Gemini AI service is not configured.',
            })
        }

        const prompt = `
You convert plain-English AI workload descriptions into structured JSON.

Return exactly these fields:
{
  "name": "short workload name",
  "provider": "one supported provider",
  "requests": 10000,
  "inputTokens": 1000,
  "outputTokens": 500,
  "task": "short task description",
  "repeatedPrefix": 0,
  "batchEligible": 0
}

Supported providers: OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, Groq.

Rules:
- Requests means monthly requests.
- InputTokens and outputTokens mean average tokens per request.
- Use reasonable estimates when information is missing.
- repeatedPrefix and batchEligible must be percentages from 0 to 100.
- Return only valid JSON without markdown.

User description:
${description.trim()}
`

        const response = await fetch(
            'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-goog-api-key': apiKey,
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [{ text: prompt }],
                        },
                    ],
                    generationConfig: {
                        responseMimeType: 'application/json',
                        temperature: 0.2,
                    },
                }),
            }
        )

        if (!response.ok) {
            const errorData = await response.json()
            console.error('Gemini API error:', errorData)

            return res.status(502).json({
                error: 'Gemini could not process the description. Please try again.',
            })
        }

        const data = await response.json()

        const content =
            data.candidates?.[0]?.content?.parts
                ?.map((part: { text?: string }) => part.text || '')
                .join('')

        if (!content) {
            return res.status(502).json({
                error: 'Gemini returned an empty response.',
            })
        }

        const parsed = JSON.parse(content)

        const result = validateGeminiWorkload(parsed)

        if (!result) {
            return res.status(502).json({
                error: 'Gemini returned invalid workload values.',
            })
        }

        return res.json({
            success: true,
            workload: result,
        })
    } catch (error) {
        console.error('Intake error:', error)

        return res.status(500).json({
            error: 'Something went wrong while processing your description.',
        })
    }
})

export default router
