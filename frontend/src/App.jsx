import { useState } from 'react'
import ContactForm from './ContactForm'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

function App() {
  const [count, setCount] = useState(0)
  const [apiStatus, setApiStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  const checkApi = async () => {
    setLoading(true)
    setApiStatus(null)
    try {
      const res = await fetch(`${API_URL}/api/health`)
      const data = await res.json()
      setApiStatus({ ok: res.ok, data })
    } catch (err) {
      setApiStatus({ ok: false, data: { error: err.message } })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-3xl font-bold">Test App</h1>
      <p className="text-slate-400">React + Tailwind, wired to test the full stack</p>

      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition-colors font-medium"
      >
        Count is {count}
      </button>

      <button
        type="button"
        onClick={checkApi}
        disabled={loading}
        className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 transition-colors font-medium"
      >
        {loading ? 'Checking API...' : 'Ping backend /api/health'}
      </button>

      {apiStatus && (
        <pre
          className={`text-sm rounded-lg p-4 max-w-md w-full overflow-auto ${
            apiStatus.ok ? 'bg-emerald-950 text-emerald-300' : 'bg-red-950 text-red-300'
          }`}
        >
          {JSON.stringify(apiStatus.data, null, 2)}
        </pre>
      )}

      <ContactForm />
    </div>
  )
}

export default App
