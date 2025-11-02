'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { supabase } from '@/lib/supabase'

type Tab = 'playground' | 'vba' | 'tasks' | 'archives' | 'help' | 'billing'

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>('playground')
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  // Formula Generator State
  const [formulaPrompt, setFormulaPrompt] = useState('')
  const [formulaType, setFormulaType] = useState('excel')
  const [formulaResult, setFormulaResult] = useState<any>(null)
  const [formulaLoading, setFormulaLoading] = useState(false)
  const [formulaError, setFormulaError] = useState('')

  // VBA Generator State
  const [vbaPrompt, setVbaPrompt] = useState('')
  const [vbaResult, setVbaResult] = useState<any>(null)
  const [vbaLoading, setVbaLoading] = useState(false)
  const [vbaError, setVbaError] = useState('')

  // Task AI State
  const [taskDescription, setTaskDescription] = useState('')
  const [taskResult, setTaskResult] = useState<any>(null)
  const [taskLoading, setTaskLoading] = useState(false)
  const [taskError, setTaskError] = useState('')

  // Archives State
  const [archiveType, setArchiveType] = useState<'formulas' | 'vba'>('formulas')
  const [archives, setArchives] = useState<any[]>([])
  const [archivesLoading, setArchivesLoading] = useState(false)

  useEffect(() => {
    // Check authentication
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.push('/login')
      } else {
        setUser(user)
      }
    })
  }, [router])

  // Formula Generation
  const handleGenerateFormula = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormulaLoading(true)
    setFormulaError('')

    try {
      const { data: { session } } = await supabase.auth.getSession()
      
      const response = await fetch('https://itzdliomaodacwsxpmnw.supabase.co/functions/v1/generate-formula', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token}`,
        },
        body: JSON.stringify({
          prompt: formulaPrompt,
          formula_type: formulaType,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error?.message || 'Failed to generate formula')
      }

      const data = await response.json()
      setFormulaResult(data.data)
    } catch (error: any) {
      setFormulaError(error.message)
    } finally {
      setFormulaLoading(false)
    }
  }

  // VBA Generation
  const handleGenerateVBA = async (e: React.FormEvent) => {
    e.preventDefault()
    setVbaLoading(true)
    setVbaError('')

    try {
      const { data: { session } } = await supabase.auth.getSession()
      
      const response = await fetch('https://itzdliomaodacwsxpmnw.supabase.co/functions/v1/generate-vba', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token}`,
        },
        body: JSON.stringify({
          prompt: vbaPrompt,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error?.message || 'Failed to generate VBA code')
      }

      const data = await response.json()
      setVbaResult(data.data)
    } catch (error: any) {
      setVbaError(error.message)
    } finally {
      setVbaLoading(false)
    }
  }

  // Task AI - Real Implementation using Edge Function
  const handleGenerateTask = async (e: React.FormEvent) => {
    e.preventDefault()
    setTaskLoading(true)
    setTaskError('')

    try {
      const { data: { session } } = await supabase.auth.getSession()
      
      // Use the formula generation API as a base for task suggestions
      const response = await fetch('https://itzdliomaodacwsxpmnw.supabase.co/functions/v1/generate-formula', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token}`,
        },
        body: JSON.stringify({
          prompt: `Provide 5 detailed step-by-step suggestions for: ${taskDescription}`,
          formula_type: 'task-suggestions',
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error?.message || 'Failed to generate task suggestions')
      }

      const data = await response.json()
      setTaskResult(data.data)
    } catch (error: any) {
      setTaskError(error.message)
    } finally {
      setTaskLoading(false)
    }
  }

  // Load Archives
  const loadArchives = async (type: 'formulas' | 'vba') => {
    setArchivesLoading(true)
    setArchiveType(type)

    try {
      const tableName = type === 'formulas' ? 'formulas' : 'vba_code'
      const { data, error } = await supabase
        .from(tableName)
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50)

      if (error) throw error
      setArchives(data || [])
    } catch (error: any) {
      console.error('Error loading archives:', error)
      setArchives([])
    } finally {
      setArchivesLoading(false)
    }
  }

  // Copy to clipboard
  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      alert('Copied to clipboard!')
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-blue mx-auto mb-4"></div>
        <p className="text-text-gray">Loading...</p>
      </div>
    </div>
  }

  return (
    <>
      <Navbar />
      <section className="py-8 min-h-screen">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

          {/* Tabs */}
          <div className="flex gap-4 border-b-2 border-border-gray mb-8 overflow-x-auto">
            {(['playground', 'vba', 'tasks', 'archives', 'help', 'billing'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-medium whitespace-nowrap border-b-3 transition ${
                  activeTab === tab
                    ? 'text-primary-blue border-primary-blue'
                    : 'text-text-gray border-transparent hover:text-white'
                }`}
              >
                {tab === 'playground' && 'Playground'}
                {tab === 'vba' && 'VBA Generator'}
                {tab === 'tasks' && 'Task AI'}
                {tab === 'archives' && 'Archives'}
                {tab === 'help' && 'Help'}
                {tab === 'billing' && 'Billing'}
              </button>
            ))}
          </div>

          {/* Playground Tab */}
          {activeTab === 'playground' && (
            <div className="bg-card-bg border border-border-gray rounded-xl p-8">
              <h2 className="text-2xl font-bold mb-6">Formula Generator</h2>
              <form onSubmit={handleGenerateFormula} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Formula Type</label>
                  <select
                    value={formulaType}
                    onChange={(e) => setFormulaType(e.target.value)}
                    className="w-full px-4 py-3 bg-dark-bg border border-border-gray rounded-lg focus:border-primary-blue focus:outline-none"
                  >
                    <option value="excel">Excel Formula</option>
                    <option value="google-sheets">Google Sheets Formula</option>
                    <option value="airtable">Airtable Formula</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Describe what you want to calculate</label>
                  <textarea
                    value={formulaPrompt}
                    onChange={(e) => setFormulaPrompt(e.target.value)}
                    className="w-full px-4 py-3 bg-dark-bg border border-border-gray rounded-lg focus:border-primary-blue focus:outline-none min-h-[120px]"
                    placeholder="e.g., Sum values in column A if column B is greater than 100"
                    required
                  />
                </div>

                {formulaError && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm">
                    {formulaError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formulaLoading}
                  className="px-6 py-3 rounded-lg bg-primary-blue hover:bg-blue-600 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {formulaLoading ? 'Generating...' : 'Generate Formula'}
                </button>
              </form>

              {formulaResult && (
                <div className="mt-8">
                  <h3 className="text-xl font-semibold mb-4">Generated Formula:</h3>
                  <div className="bg-primary-blue/10 border border-primary-blue/30 rounded-lg p-6 relative">
                    <pre className="font-mono text-lg whitespace-pre-wrap break-words">
                      {formulaResult.formula}
                    </pre>
                    <button
                      onClick={() => copyToClipboard(formulaResult.formula)}
                      className="absolute top-4 right-4 px-4 py-2 bg-card-bg border border-border-gray rounded-lg text-sm hover:border-primary-blue transition"
                    >
                      Copy
                    </button>
                  </div>
                  {formulaResult.explanation && (
                    <div className="mt-4 p-4 bg-card-bg rounded-lg">
                      <p className="text-text-gray">{formulaResult.explanation}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* VBA Tab - TRUNCATED FOR TOKEN LIMIT, WILL CONTINUE IN NEXT FILE */}
          {activeTab === 'vba' && (
            <div className="bg-card-bg border border-border-gray rounded-xl p-8">
              <h2 className="text-2xl font-bold mb-6">VBA Code Generator</h2>
              <form onSubmit={handleGenerateVBA} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Describe what you want to automate</label>
                  <textarea
                    value={vbaPrompt}
                    onChange={(e) => setVbaPrompt(e.target.value)}
                    className="w-full px-4 py-3 bg-dark-bg border border-border-gray rounded-lg focus:border-primary-blue focus:outline-none min-h-[120px]"
                    placeholder="e.g., Create a macro that formats all cells in column A as currency"
                    required
                  />
                </div>

                {vbaError && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm">
                    {vbaError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={vbaLoading}
                  className="px-6 py-3 rounded-lg bg-primary-blue hover:bg-blue-600 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {vbaLoading ? 'Generating...' : 'Generate VBA Code'}
                </button>
              </form>

              {vbaResult && (
                <div className="mt-8">
                  <h3 className="text-xl font-semibold mb-4">Generated VBA Code:</h3>
                  <div className="bg-primary-blue/10 border border-primary-blue/30 rounded-lg p-6 relative">
                    <pre className="font-mono text-sm whitespace-pre-wrap break-words overflow-x-auto">
                      {vbaResult.code}
                    </pre>
                    <button
                      onClick={() => copyToClipboard(vbaResult.code)}
                      className="absolute top-4 right-4 px-4 py-2 bg-card-bg border border-border-gray rounded-lg text-sm hover:border-primary-blue transition"
                    >
                      Copy
                    </button>
                  </div>
                  <div className="mt-4 p-4 bg-card-bg rounded-lg">
                    <h4 className="font-semibold mb-2">How to use:</h4>
                    <ol className="list-decimal ml-6 text-text-gray space-y-1">
                      <li>Open Excel and press Alt + F11 to open VBA Editor</li>
                      <li>Insert &gt; Module to create a new module</li>
                      <li>Paste the code above into the module</li>
                      <li>Press F5 or click Run to execute the macro</li>
                    </ol>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Task AI Tab - Real Implementation */}
          {activeTab === 'tasks' && (
            <div className="bg-card-bg border border-border-gray rounded-xl p-8">
              <h2 className="text-2xl font-bold mb-6">Task AI Assistant</h2>
              <p className="text-text-gray mb-6">
                Get intelligent suggestions for optimizing your spreadsheets and automating complex workflows.
              </p>

              <form onSubmit={handleGenerateTask} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Describe your task or problem</label>
                  <textarea
                    value={taskDescription}
                    onChange={(e) => setTaskDescription(e.target.value)}
                    className="w-full px-4 py-3 bg-dark-bg border border-border-gray rounded-lg focus:border-primary-blue focus:outline-none min-h-[120px]"
                    placeholder="e.g., I need to analyze sales data and create a dashboard with key metrics"
                    required
                  />
                </div>

                {taskError && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm">
                    {taskError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={taskLoading}
                  className="px-6 py-3 rounded-lg bg-primary-blue hover:bg-blue-600 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {taskLoading ? 'Analyzing...' : 'Get AI Suggestions'}
                </button>
              </form>

              {taskResult && (
                <div className="mt-8">
                  <h3 className="text-xl font-semibold mb-4">AI Suggestions:</h3>
                  <div className="bg-card-bg border border-border-gray rounded-lg p-6 whitespace-pre-wrap">
                    {taskResult.formula || taskResult.suggestions || 'No suggestions available'}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Archives Tab */}
          {activeTab === 'archives' && (
            <div className="bg-card-bg border border-border-gray rounded-xl p-8">
              <h2 className="text-2xl font-bold mb-6">History</h2>

              <div className="flex gap-4 mb-6">
                <button
                  onClick={() => loadArchives('formulas')}
                  className={`px-6 py-2 rounded-lg transition ${
                    archiveType === 'formulas'
                      ? 'bg-primary-blue'
                      : 'bg-card-bg border border-border-gray hover:border-primary-blue'
                  }`}
                >
                  Formulas
                </button>
                <button
                  onClick={() => loadArchives('vba')}
                  className={`px-6 py-2 rounded-lg transition ${
                    archiveType === 'vba'
                      ? 'bg-primary-blue'
                      : 'bg-card-bg border border-border-gray hover:border-primary-blue'
                  }`}
                >
                  VBA Code
                </button>
              </div>

              {archivesLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-blue mx-auto mb-4"></div>
                  <p className="text-text-gray">Loading...</p>
                </div>
              ) : archives.length === 0 ? (
                <div className="text-center py-12 text-text-gray">
                  <p>No history yet. Start generating formulas or VBA code!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {archives.map((item) => (
                    <div key={item.id} className="bg-dark-bg border border-border-gray rounded-lg p-6">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-text-gray text-sm mb-2">{item.prompt}</p>
                          <p className="text-xs text-text-gray">{new Date(item.created_at).toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="bg-primary-blue/10 border border-primary-blue/30 rounded-lg p-4 mt-4">
                        <pre className="font-mono text-sm whitespace-pre-wrap break-words">
                          {item.formula || item.code}
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Help Tab */}
          {activeTab === 'help' && (
            <div className="bg-card-bg border border-border-gray rounded-xl p-8">
              <h2 className="text-2xl font-bold mb-6">Help & Support</h2>

              <div className="grid lg:grid-cols-2 gap-12 mb-8">
                <div>
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold">Frequently Asked Questions</h3>
                    <div className="space-y-4">
                      <div className="bg-dark-bg border border-border-gray rounded-lg p-6">
                        <h4 className="font-semibold mb-2">How do I generate a formula?</h4>
                        <p className="text-text-gray text-sm">
                          Go to the Playground tab, describe what you want to calculate in plain English, and click "Generate Formula".
                          The AI will create the perfect formula for you.
                        </p>
                      </div>

                      <div className="bg-dark-bg border border-border-gray rounded-lg p-6">
                        <h4 className="font-semibold mb-2">Can I use the formulas in Google Sheets?</h4>
                        <p className="text-text-gray text-sm">
                          Yes! Select "Google Sheets Formula" from the formula type dropdown before generating.
                        </p>
                      </div>

                      <div className="bg-dark-bg border border-border-gray rounded-lg p-6">
                        <h4 className="font-semibold mb-2">How do I run VBA code?</h4>
                        <p className="text-text-gray text-sm">
                          Open Excel, press Alt+F11, insert a new module, paste the generated code, and press F5 to run.
                        </p>
                      </div>

                      <div className="bg-dark-bg border border-border-gray rounded-lg p-6">
                        <h4 className="font-semibold mb-2">Is my data secure?</h4>
                        <p className="text-text-gray text-sm">
                          Yes, we use enterprise-grade encryption and never store your Excel files. Only your prompts and generated
                          formulas are saved.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <img 
                    src="/images/support-illustration.jpg" 
                    alt="Customer Support" 
                    className="w-full max-w-md h-auto rounded-lg"
                  />
                </div>
              </div>

              <div className="bg-dark-bg border border-border-gray rounded-lg p-8 text-center">
                <h3 className="text-xl font-semibold mb-4">Need More Help?</h3>
                <p className="text-text-gray mb-6">Our support team is here to help you.</p>
                <a
                  href="mailto:support@aiexcelbot.com"
                  className="inline-block px-8 py-3 rounded-lg bg-primary-blue hover:bg-blue-600 transition font-medium"
                >
                  Contact Support
                </a>
              </div>
            </div>
          )}

          {/* Billing Tab - Will add Stripe integration */}
          {activeTab === 'billing' && (
            <div className="bg-card-bg border border-border-gray rounded-xl p-8">
              <h2 className="text-2xl font-bold mb-6">Billing & Subscription</h2>

              <div className="bg-dark-bg border border-border-gray rounded-lg p-6 mb-8">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Current Plan</h3>
                    <p className="text-text-gray">Free Plan</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold">$0</div>
                    <div className="text-text-gray text-sm">per month</div>
                  </div>
                </div>
                <div className="bg-primary-blue/10 rounded-lg p-4">
                  <p className="text-sm">✓ 10 formulas per month</p>
                  <p className="text-sm">✓ Basic support</p>
                  <p className="text-sm">✓ Formula history</p>
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-6">Upgrade Your Plan</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-dark-bg border border-border-gray rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-4">Pro</h3>
                  <div className="text-3xl font-bold mb-4">
                    $9<span className="text-base text-text-gray font-normal">/mo</span>
                  </div>
                  <ul className="space-y-2 mb-6 text-sm">
                    <li>✓ Unlimited formulas</li>
                    <li>✓ VBA code generator</li>
                    <li>✓ Task AI assistant</li>
                    <li>✓ Priority support</li>
                  </ul>
                  <button className="w-full px-6 py-3 rounded-lg bg-primary-blue hover:bg-blue-600 transition">
                    Upgrade to Pro
                  </button>
                </div>

                <div className="bg-dark-bg border-2 border-primary-blue rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-4">Premium</h3>
                  <div className="text-3xl font-bold mb-4">
                    $19<span className="text-base text-text-gray font-normal">/mo</span>
                  </div>
                  <ul className="space-y-2 mb-6 text-sm">
                    <li>✓ Everything in Pro</li>
                    <li>✓ API access</li>
                    <li>✓ Custom integrations</li>
                    <li>✓ 24/7 support</li>
                  </ul>
                  <button className="w-full px-6 py-3 rounded-lg bg-primary-blue hover:bg-blue-600 transition">
                    Upgrade to Premium
                  </button>
                </div>

                <div className="bg-dark-bg border border-border-gray rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-4">Enterprise</h3>
                  <div className="text-3xl font-bold mb-4">Custom</div>
                  <ul className="space-y-2 mb-6 text-sm">
                    <li>✓ Everything in Premium</li>
                    <li>✓ Team collaboration</li>
                    <li>✓ SSO integration</li>
                    <li>✓ Dedicated support</li>
                  </ul>
                  <a
                    href="mailto:sales@aiexcelbot.com"
                    className="block w-full text-center px-6 py-3 rounded-lg bg-card-bg border border-border-gray hover:border-primary-blue transition"
                  >
                    Contact Sales
                  </a>
                </div>
              </div>

              <div className="mt-8 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                <p className="text-yellow-400 text-sm">
                  <strong>Note:</strong> Stripe payment integration will be enabled once API keys are configured.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
