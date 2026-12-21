
import { useEffect, useState } from 'react'
import { ArrowLeft, Plus, Trash2, Cpu } from 'lucide-react'
import { Link } from 'react-router-dom'
import { models } from '../data/models'
import { calculateCost, calculateSavings } from '../utils/costEngine'
const providerNames = [...new Set(models.map(model => model.provider))]

type Provider = string

const getProviderModels = (provider: string) =>
    models.filter(model => model.provider === provider)



type WorkloadLine = {
    id: number
    name: string
    provider: Provider
    model: string
    requests: number
    inputTokens: number
    outputTokens: number
    task: string
    quality: string
    repeatedPrefix: number
    batchEligible: number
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
        quality: 'Good enough',
        repeatedPrefix: 0,
        batchEligible: 0,
    }
}

function Workload() {
    const [showResults, setShowResults] = useState(false)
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
            return saved ? JSON.parse(saved) as WorkloadLine[] : [createLine(1)]
        } catch {
            return [createLine(1)]
        }
    })

    useEffect(() => {
        localStorage.setItem('tokenwise-workloads', JSON.stringify(lines))
    }, [lines])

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

    const removeLine = (id: number) => {
        setLines(current => current.filter(line => line.id !== id))
    }
    const calculateResults = () => {
        const calculatedResults = lines.map(line => {
            const selectedModel = models.find(
                model => model.id === line.model
            )

            if (!selectedModel) return null

            const current = calculateCost(line, selectedModel, false)

            const tierRank = {
                flagship: 0,
                mid: 1,
                small: 2,
            }

            const desiredTier =
                line.quality === 'Frontier'
                    ? 0
                    : line.quality === 'Good enough'
                        ? 1
                        : 2

            const selectedRank = tierRank[selectedModel.tier]
            const optimizedRank = Math.max(selectedRank, desiredTier)

            const optimizedModel = models.find(
                model =>
                    model.provider === selectedModel.provider &&
                    tierRank[model.tier] === optimizedRank
            ) ?? selectedModel

            const optimized = calculateCost(line, optimizedModel, true)

            return {
                name: line.name || `Workload ${line.id}`,
                model: `${selectedModel.name} → ${optimizedModel.name}`,
                currentCost: current.total,
                optimizedCost: optimized.total,
                savings: calculateSavings(
                    current.total,
                    optimized.total
                ).monthlySavings,
            }
        })

        setResults(
            calculatedResults.filter(
                (item): item is NonNullable<typeof item> => item !== null
            )
        )

        setShowResults(true)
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
                                        {['Frontier', 'Good enough', 'Cheapest'].map(q => (
                                            <option key={q}>{q}</option>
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
                    <button onClick={calculateResults}
                        className="rounded-lg bg-violet-600 px-7 py-3 font-semibold hover:bg-violet-500">
                        Continue
                    </button>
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
                                                <p className="text-sm text-green-400">
                                                    Saved: ${item.savings.toFixed(2)}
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
