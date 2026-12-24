
import { useEffect, useState } from 'react'
import { ArrowLeft, Plus, Trash2, Cpu } from 'lucide-react'
import { Link } from 'react-router-dom'
import { models } from '../data/models'
import { calculateCost } from '../utils/costEngine'
import { getModelRecommendations } from '../utils/modelRecommendations'
import type { QualityRequirement } from '../utils/modelRecommendations'
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from 'recharts'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
const providerNames = [...new Set(models.map(model => model.provider))]

type Provider = string

const getProviderModels = (provider: string) =>
    models.filter(model => model.provider === provider)



type WorkloadLine = {
    id: number
    dbId?: string
    name: string
    provider: Provider
    model: string
    requests: number
    inputTokens: number
    outputTokens: number
    task: string
    quality: QualityRequirement
    repeatedPrefix: number
    batchEligible: number
}
type DatabaseWorkload = {
    id: string
    name: string
    provider: string
    model_id: string
    requests: number
    input_tokens: number
    output_tokens: number
    repeated_prefix: string | number
    batch_eligible: string | number
}

const createLine = (id: number): WorkloadLine => {
    const defaultProvider = providerNames[0] ?? 'OpenAI'
    const defaultModel = getProviderModels(defaultProvider)[0]

    return {
        id,
        name: '',
        provider: defaultProvider,
        model: defaultModel?.id ?? '',
        requests: 10000,
        inputTokens: 1000,
        outputTokens: 500,
        task: 'Chat',
        quality: 'good enough is fine',
        repeatedPrefix: 0,
        batchEligible: 0,
    }
}

function Workload() {
    const [showResults, setShowResults] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const [saveError, setSaveError] = useState('')
    const [description, setDescription] = useState('')
    const [isGenerating, setIsGenerating] = useState(false)
    const [intakeError, setIntakeError] = useState('')
    const [intakeSuccess, setIntakeSuccess] = useState('')
    const [results, setResults] = useState<
        {
            name: string
            model: string
            currentCost: number
            optimizedCost: number
            savings: number
        }[]
    >([])
    const [lines, setLines] = useState<WorkloadLine[]>(() => {
        try {
            const saved = localStorage.getItem('tokenwise-workloads')
            if (!saved) return [createLine(1)]

            const parsed = JSON.parse(saved) as Array<
                Omit<WorkloadLine, 'quality'> & { quality?: string }
            >

            return parsed.map(line => {
                const oldQuality = String(line.quality ?? '')

                return {
                    ...line,
                    quality:
                        oldQuality === 'Frontier' || oldQuality === 'must stay frontier'
                            ? 'must stay frontier'
                            : oldQuality === 'Cheapest' || oldQuality === 'cheapest that works'
                                ? 'cheapest that works'
                                : 'good enough is fine',
                }
            })
        } catch {
            return [createLine(1)]
        }
    })
    useEffect(() => {
        localStorage.setItem('tokenwise-workloads', JSON.stringify(lines))
    }, [lines])
    const generateWorkload = async () => {
        setIntakeError('')
        setIntakeSuccess('')

        if (description.trim().length < 10) {
            setIntakeError('Please describe your workload in at least 10 characters.')
            return
        }

        setIsGenerating(true)

        try {
            const response = await fetch(`${API_BASE_URL}/api/intake`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ description }),
            })

            const data = await response.json()

            if (!response.ok || !data.success || !data.workload) {
                throw new Error(data.error || 'Unable to generate workload.')
            }

            const workload = data.workload

            const provider =
                providerNames.find(
                    item => item.toLowerCase() === workload.provider.toLowerCase()
                ) ?? providerNames[0]

            const firstModel = getProviderModels(provider)[0]

            const taskOptions = [
                'Chat',
                'Classification / extraction',
                'Summarization',
                'Code generation',
                'RAG / Q&A',
                'Agentic',
            ]

            const task = taskOptions.find(
                item => item.toLowerCase() === String(workload.task).toLowerCase()
            ) ?? 'Chat'

            setLines(current => {
                const id = current[0]?.id ?? Date.now()

                const generatedLine: WorkloadLine = {
                    ...createLine(id),
                    name: workload.name,
                    provider,
                    model: firstModel?.id ?? '',
                    requests: Number(workload.requests),
                    inputTokens: Number(workload.inputTokens),
                    outputTokens: Number(workload.outputTokens),
                    task,
                    repeatedPrefix: Number(workload.repeatedPrefix),
                    batchEligible: Number(workload.batchEligible),
                }

                return current.length > 0
                    ? current.map((line, index) =>
                        index === 0 ? generatedLine : line
                    )
                    : [generatedLine]
            })

            setIntakeSuccess('Workload generated successfully! Review the details below.')
        } catch (error) {
            setIntakeError(
                error instanceof Error ? error.message : 'Something went wrong.'
            )
        } finally {
            setIsGenerating(false)
        }
    }
    useEffect(() => {
        const loadWorkloads = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/workloads`)

                if (!response.ok) {
                    throw new Error('Failed to load workloads')
                }

                const data: { workloads: DatabaseWorkload[] } =
                    await response.json()

                if (data.workloads.length > 0) {
                    const databaseLines: WorkloadLine[] = data.workloads.map(
                        (item, index) => ({
                            id: index + 1,
                            dbId: item.id,
                            name: item.name,
                            provider: item.provider,
                            model: item.model_id,
                            requests: item.requests,
                            inputTokens: item.input_tokens,
                            outputTokens: item.output_tokens,
                            task: 'Chat',
                            quality: 'good enough is fine',
                            repeatedPrefix: Number(item.repeated_prefix),
                            batchEligible: Number(item.batch_eligible),
                        })
                    )

                    setLines(databaseLines)
                }
            } catch (error) {
                console.error('Database loading error:', error)
            }
        }

        loadWorkloads()
    }, [])

    const updateLine = (
        id: number,
        field: keyof WorkloadLine,
        value: string | number
    ) => {
        setLines(current =>
            current.map(line =>
                line.id === id ? { ...line, [field]: value } : line
            )
        )
    }

    const changeProvider = (id: number, provider: Provider) => {
        const firstModel = getProviderModels(provider)[0]

        setLines(current =>
            current.map(line =>
                line.id === id
                    ? { ...line, provider, model: firstModel?.id ?? '' }
                    : line
            )
        )
    }
    const addLine = () => {
        setLines(current => [...current, createLine(Date.now())])
    }

    const removeLine = async (id: number) => {
        const line = lines.find(item => item.id === id)

        if (!line) return

        try {
            // Delete from PostgreSQL if this workload exists there
            if (line.dbId) {
                const response = await fetch(
                    `${API_BASE_URL}/api/workloads/${line.dbId}`,
                    { method: 'DELETE' }
                )

                if (!response.ok) {
                    throw new Error('Failed to delete workload')
                }
            }

            // Remove from frontend
            setLines(current => current.filter(item => item.id !== id))

        } catch (error) {
            console.error('Delete error:', error)
            alert('Unable to delete workload. Please try again.')
        }
    }
    const calculateResults = async () => {
        setIsSaving(true)
        setSaveError('')

        try {
            // Save all workloads to PostgreSQL
            for (const line of lines) {
                const response = await fetch(`${API_BASE_URL}/api/workloads`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        name: line.name || `Workload ${line.id}`,
                        provider: line.provider,
                        modelId: line.model,
                        requests: line.requests,
                        inputTokens: line.inputTokens,
                        outputTokens: line.outputTokens,
                        repeatedPrefix: line.repeatedPrefix,
                        batchEligible: line.batchEligible,
                    }),
                })

                if (!response.ok) {
                    throw new Error('Unable to save workload.')
                }
            }

            // Existing cost calculation
            const calculatedResults = lines.map(line => {
                const selectedModel = models.find(
                    model => model.id === line.model
                )

                if (!selectedModel) return null

                const current = calculateCost(line, selectedModel, false)

                const recommendations = getModelRecommendations(
                    line,
                    models,
                    selectedModel
                )

                const optimizedModel = recommendations[0] ?? selectedModel

                const optimized = calculateCost(line, optimizedModel, true)

                return {
                    name: line.name || `Workload ${line.id}`,
                    model: `${selectedModel.name} → ${optimizedModel.name}`,
                    currentCost: current.total,
                    optimizedCost: optimized.total,
                    savings: current.total - optimized.total,
                }
            })

            setResults(
                calculatedResults.filter(
                    (item): item is NonNullable<typeof item> => item !== null
                )
            )

            setShowResults(true)

        } catch (error) {
            console.error(error)
            setSaveError('Could not save workloads. Please check that the backend is running.')
        } finally {
            setIsSaving(false)
        }
    }
    return (
        <main className="min-h-screen bg-[#080b18] px-5 py-10 text-white">
            <div className="mx-auto max-w-5xl">
                <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white">
                    <ArrowLeft size={16} /> Back to home
                </Link>

                <div className="mb-10">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-400">
                        Cost optimizer
                    </p>
                    <h1 className="text-4xl font-bold tracking-tight">
                        Describe your AI workload
                    </h1>
                    <p className="mt-3 text-gray-400">
                        Add the workloads your application sends to AI models.
                    </p>
                </div>
                <section className="mb-8 rounded-2xl border border-violet-400/30 bg-violet-500/5 p-6">
                    <h2 className="text-xl font-bold">
                        ✨ AI Workload Generator
                    </h2>

                    <p className="mt-2 text-sm text-gray-400">
                        Describe your AI application in simple English.
                        Gemini AI will automatically fill in the workload details.
                    </p>

                    <textarea
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        placeholder="Example: I need a customer support chatbot handling 10000 requests per month, with 1500 input tokens and 500 output tokens per request."
                        rows={4}
                        className="mt-4 w-full rounded-lg border border-white/10 bg-[#111629] px-4 py-3 text-white placeholder:text-gray-500"
                    />

                    <button
                        onClick={generateWorkload}
                        disabled={isGenerating}
                        className="mt-4 rounded-lg bg-violet-600 px-6 py-3 font-semibold hover:bg-violet-500 disabled:opacity-50"
                    >
                        {isGenerating ? 'Generating...' : '✨ Generate Workload'}
                    </button>

                    {intakeError && (
                        <p className="mt-3 text-sm text-red-400">{intakeError}</p>
                    )}

                    {intakeSuccess && (
                        <p className="mt-3 text-sm text-green-400">{intakeSuccess}</p>
                    )}
                </section>
                <div className="space-y-6">
                    {lines.map((line, index) => (
                        <section key={line.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                            <div className="mb-6 flex items-center justify-between">
                                <h2 className="text-lg font-semibold">Workload {index + 1}</h2>
                                {lines.length > 1 && (
                                    <button onClick={() => removeLine(line.id)} className="flex items-center gap-2 text-sm text-red-400">
                                        <Trash2 size={16} /> Remove
                                    </button>
                                )}
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <label className="text-sm text-gray-300">
                                    Workload name
                                    <input
                                        value={line.name}
                                        onChange={e => updateLine(line.id, 'name', e.target.value)}
                                        placeholder="Customer support chatbot"
                                        className="mt-2 w-full rounded-lg border border-white/10 bg-[#111629] px-4 py-3 text-white"
                                    />
                                </label>

                                <label className="text-sm text-gray-300">
                                    AI provider
                                    <select
                                        value={line.provider}
                                        onChange={e => changeProvider(line.id, e.target.value as Provider)}
                                        className="mt-2 w-full rounded-lg border border-white/10 bg-[#111629] px-4 py-3 text-white"
                                    >{providerNames.map(provider => (
                                        <option key={provider} value={provider}>
                                            {provider}
                                        </option>
                                    ))}
                                    </select>
                                </label>

                                <label className="text-sm text-gray-300 sm:col-span-2">
                                    <span className="flex items-center gap-2">
                                        <Cpu size={16} /> Select model
                                    </span>
                                    <select
                                        value={line.model}
                                        onChange={e => updateLine(line.id, 'model', e.target.value)}
                                        className="mt-2 w-full rounded-lg border border-white/10 bg-[#111629] px-4 py-3 text-white"
                                    >
                                        {getProviderModels(line.provider).map(model => (
                                            <option key={model.id} value={model.id}>
                                                {model.name} — {model.tier}
                                            </option>
                                        ))}
                                    </select>
                                </label>

                                <label className="text-sm text-gray-300">
                                    Requests per month
                                    <input type="number" min="0" value={line.requests}
                                        onChange={e => updateLine(line.id, 'requests', Number(e.target.value))}
                                        className="mt-2 w-full rounded-lg border border-white/10 bg-[#111629] px-4 py-3 text-white" />
                                </label>

                                <label className="text-sm text-gray-300">
                                    Average input tokens per request
                                    <input type="number" min="0" value={line.inputTokens}
                                        onChange={e => updateLine(line.id, 'inputTokens', Number(e.target.value))}
                                        className="mt-2 w-full rounded-lg border border-white/10 bg-[#111629] px-4 py-3 text-white" />
                                </label>

                                <label className="text-sm text-gray-300">
                                    Average output tokens per request
                                    <input type="number" min="0" value={line.outputTokens}
                                        onChange={e => updateLine(line.id, 'outputTokens', Number(e.target.value))}
                                        className="mt-2 w-full rounded-lg border border-white/10 bg-[#111629] px-4 py-3 text-white" />
                                </label>

                                <label className="text-sm text-gray-300">
                                    Task type
                                    <select value={line.task}
                                        onChange={e => updateLine(line.id, 'task', e.target.value)}
                                        className="mt-2 w-full rounded-lg border border-white/10 bg-[#111629] px-4 py-3 text-white">
                                        {['Chat', 'Classification / extraction', 'Summarization', 'Code generation', 'RAG / Q&A', 'Agentic'].map(task => (
                                            <option key={task}>{task}</option>
                                        ))}
                                    </select>
                                </label>

                                <label className="text-sm text-gray-300">
                                    Quality requirement
                                    <select value={line.quality}
                                        onChange={e => updateLine(line.id, 'quality', e.target.value)}
                                        className="mt-2 w-full rounded-lg border border-white/10 bg-[#111629] px-4 py-3 text-white">
                                        {[
                                            'must stay frontier',
                                            'good enough is fine',
                                            'cheapest that works',
                                        ].map(q => (
                                            <option key={q} value={q}>{q}</option>
                                        ))}
                                    </select>
                                </label>

                                <label className="text-sm text-gray-300">
                                    Repeated prompt prefix (%)
                                    <input type="number" min="0" max="100" value={line.repeatedPrefix}
                                        onChange={e => updateLine(line.id, 'repeatedPrefix', Math.min(100, Math.max(0, Number(e.target.value))))}
                                        className="mt-2 w-full rounded-lg border border-white/10 bg-[#111629] px-4 py-3 text-white" />
                                </label>

                                <label className="text-sm text-gray-300">
                                    Batch-eligible requests (%)
                                    <input type="number" min="0" max="100" value={line.batchEligible}
                                        onChange={e => updateLine(line.id, 'batchEligible', Math.min(100, Math.max(0, Number(e.target.value))))}
                                        className="mt-2 w-full rounded-lg border border-white/10 bg-[#111629] px-4 py-3 text-white" />
                                </label>
                            </div>
                        </section>
                    ))}
                </div>

                <button onClick={addLine} className="mt-6 flex items-center gap-2 rounded-lg border border-violet-400/40 px-5 py-3 text-sm font-medium text-violet-300 hover:bg-violet-500/10">
                    <Plus size={17} /> Add another workload
                </button>

                <div className="mt-10 flex justify-end">
                    <button
                        onClick={calculateResults}
                        disabled={isSaving}
                        className="rounded-lg bg-violet-600 px-7 py-3 font-semibold hover:bg-violet-500 disabled:opacity-50"
                    >
                        {isSaving ? 'Saving...' : 'Continue'}
                    </button>
                    {saveError && (
                        <p className="mt-3 text-sm text-red-400">{saveError}</p>
                    )}
                    {showResults && (
                        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                            <h2 className="mb-6 text-2xl font-bold">Your Cost Results</h2>

                            {results.length === 0 ? (
                                <p className="text-gray-400">
                                    No valid model selected. Please check your workload.
                                </p>
                            ) : (
                                <>
                                    <div className="grid gap-4 md:grid-cols-3">
                                        <div className="rounded-xl bg-white/5 p-4">
                                            <p className="text-sm text-gray-400">Current Monthly Cost</p>
                                            <p className="mt-2 text-2xl font-bold">
                                                ${results.reduce((sum, item) => sum + item.currentCost, 0).toFixed(2)}
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-white/5 p-4">
                                            <p className="text-sm text-gray-400">Optimized Monthly Cost</p>
                                            <p className="mt-2 text-2xl font-bold">
                                                ${results.reduce((sum, item) => sum + item.optimizedCost, 0).toFixed(2)}
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-white/5 p-4">
                                            <p className="text-sm text-gray-400">Monthly Savings</p>
                                            <p className="mt-2 text-2xl font-bold text-green-400">
                                                ${results.reduce((sum, item) => sum + item.savings, 0).toFixed(2)}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                                        <h3 className="mb-2 text-lg font-semibold">
                                            Monthly Cost Comparison
                                        </h3>

                                        <p className="mb-6 text-sm text-gray-400">
                                            Compare your current and optimized AI spending.
                                        </p>

                                        <div className="h-72 w-full">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <BarChart
                                                    data={results.map(item => ({
                                                        name: item.name,
                                                        Current: item.currentCost,
                                                        Optimized: item.optimizedCost,
                                                    }))}
                                                >
                                                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                                    <XAxis dataKey="name" stroke="#9CA3AF" />
                                                    <YAxis
                                                        stroke="#9CA3AF"
                                                        tickFormatter={(value) => `$${value}`}
                                                    />
                                                    <Tooltip
                                                        formatter={(value) => `$${Number(value).toFixed(2)}`}
                                                        contentStyle={{
                                                            backgroundColor: '#111827',
                                                            border: '1px solid #374151',
                                                            borderRadius: '12px',
                                                        }}
                                                    />
                                                    <Legend />
                                                    <Bar
                                                        dataKey="Current"
                                                        fill="#818CF8"
                                                        radius={[5, 5, 0, 0]}
                                                    />
                                                    <Bar
                                                        dataKey="Optimized"
                                                        fill="#34D399"
                                                        radius={[5, 5, 0, 0]}
                                                    />
                                                </BarChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                    <div className="mt-8">
                                        <h3 className="mb-2 text-xl font-bold">
                                            Top Model Recommendations
                                        </h3>

                                        <p className="mb-5 text-sm text-gray-400">
                                            Compare available models for your workload.
                                        </p>

                                        {lines.map(line => {
                                            const currentModel = models.find(
                                                model => model.id === line.model
                                            )

                                            if (!currentModel) return null

                                            const recommendations = getModelRecommendations(
                                                line,
                                                models,
                                                currentModel
                                            )

                                            return (
                                                <div key={line.id} className="mb-6">
                                                    <h4 className="mb-3 font-semibold">
                                                        {line.name || `Workload ${line.id}`}
                                                    </h4>

                                                    <div className="grid gap-4 md:grid-cols-3">
                                                        {recommendations.map((model, index) => (
                                                            <div
                                                                key={model.id}
                                                                className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                                                            >
                                                                <p className="text-xs text-gray-400">
                                                                    Option {index + 1}
                                                                </p>

                                                                <h5 className="mt-2 font-bold">
                                                                    {model.name}
                                                                </h5>

                                                                <p className="mt-1 text-sm text-gray-400">
                                                                    {model.provider} · {model.tier}
                                                                </p>

                                                                <p className={`mt-2 text-sm ${model.monthlySavings >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                                                    {model.monthlySavings >= 0 ? 'Potential savings:' : 'Additional cost:'}
                                                                    ${Math.abs(model.monthlySavings).toFixed(2)}/month
                                                                </p>

                                                                <p className="mt-2 text-xs text-gray-400">
                                                                    {model.tradeOff}
                                                                </p>

                                                                <p className="mt-4 text-xl font-bold text-green-400">
                                                                    ${model.estimatedCost.toFixed(2)}
                                                                </p>

                                                                <p className="text-xs text-gray-400">
                                                                    Estimated monthly cost
                                                                </p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                    <h3 className="mb-4 mt-8 text-lg font-semibold">Workload Breakdown</h3>

                                    {results.map((item, index) => (
                                        <div key={index} className="mb-3 rounded-xl border border-white/10 p-4">
                                            <p className="font-semibold">{item.name}</p>
                                            <p className="text-sm text-gray-400">{item.model}</p>

                                            <div className="mt-3 grid gap-2 sm:grid-cols-3">
                                                <p className="text-sm">
                                                    Current: ${item.currentCost.toFixed(2)}
                                                </p>
                                                <p className="text-sm">
                                                    Optimized: ${item.optimizedCost.toFixed(2)}
                                                </p>
                                                <p className={`text-sm ${item.savings >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                                    {item.savings >= 0 ? 'Saved:' : 'Additional cost:'}
                                                    ${Math.abs(item.savings).toFixed(2)}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </main>
    )
}

export default Workload
